// SPDX-License-Identifier: MIT
pragma solidity ^0.8.20;

import "@openzeppelin/contracts/token/ERC20/IERC20.sol";
import "@openzeppelin/contracts/security/ReentrancyGuard.sol";
import "@openzeppelin/contracts/utils/math/SafeMath.sol";

/**
 * @title GroupPurchase
 * @notice Contrato individual para una campaña de compra grupal
 * @dev Gestiona participantes, fondos, votaciones y distribución
 */
contract GroupPurchase is ReentrancyGuard {
    using SafeMath for uint256;

    // Estados de la campaña
    enum CampaignStatus {
        Active,           // Aceptando participantes
        VotingLocation,   // Votando ubicación de entrega
        VotingProvider,   // Votando proveedor
        Funded,           // Fondos listos para proveedor
        Completed,        // Entrega completada
        Cancelled,        // Cancelada (no alcanzó mínimo)
        Refunded          // Fondos devueltos
    }

    // Información de la campaña
    struct CampaignInfo {
        address creator;
        string productId;
        string productName;
        uint256 targetPrice;
        uint256 retailPrice;
        uint256 minParticipants;
        uint256 deadline;
        string deliveryLocation;
        uint256 createdAt;
    }

    // Participante
    struct Participant {
        uint256 contribution;
        uint256 quantity;
        bool hasVoted;
        bool hasReceived;
        uint256 joinedAt;
    }

    // Propuesta de votación
    struct Proposal {
        string description;
        uint256 votesFor;
        uint256 votesAgainst;
        bool executed;
        uint256 deadline;
    }

    // Estado
    CampaignInfo public campaignInfo;
    CampaignStatus public status;
    
    // Tokens y contratos
    IERC20 public usdcToken;
    address public daoContract;
    address public treasuryAddress;
    uint256 public platformFeePercent;

    // Participantes
    address[] public participants;
    mapping(address => Participant) public participantInfo;
    uint256 public totalContributions;
    uint256 public totalQuantity;

    // Votaciones
    Proposal[] public proposals;
    mapping(uint256 => mapping(address => bool)) public hasVotedOnProposal;

    // Proveedor seleccionado
    address public selectedProvider;
    bool public providerPaid;

    // Eventos
    event ParticipantJoined(address indexed participant, uint256 amount, uint256 quantity);
    event ParticipantLeft(address indexed participant, uint256 refundAmount);
    event StatusChanged(CampaignStatus newStatus);
    event ProposalCreated(uint256 indexed proposalId, string description);
    event VoteCast(uint256 indexed proposalId, address indexed voter, bool support);
    event ProposalExecuted(uint256 indexed proposalId);
    event ProviderPaid(address indexed provider, uint256 amount);
    event ProductDelivered(address indexed participant);
    event CampaignCompleted();
    event CampaignCancelled();
    event RefundIssued(address indexed participant, uint256 amount);

    // Modificadores
    modifier onlyCreator() {
        require(msg.sender == campaignInfo.creator, "Only creator");
        _;
    }

    modifier onlyParticipant() {
        require(participantInfo[msg.sender].contribution > 0, "Not a participant");
        _;
    }

    modifier inStatus(CampaignStatus _status) {
        require(status == _status, "Invalid status");
        _;
    }

    constructor(
        address _creator,
        string memory _productId,
        string memory _productName,
        uint256 _targetPrice,
        uint256 _retailPrice,
        uint256 _minParticipants,
        uint256 _deadline,
        string memory _deliveryLocation,
        address _usdcToken,
        address _daoContract,
        address _treasuryAddress,
        uint256 _platformFeePercent
    ) {
        campaignInfo = CampaignInfo({
            creator: _creator,
            productId: _productId,
            productName: _productName,
            targetPrice: _targetPrice,
            retailPrice: _retailPrice,
            minParticipants: _minParticipants,
            deadline: _deadline,
            deliveryLocation: _deliveryLocation,
            createdAt: block.timestamp
        });

        status = CampaignStatus.Active;
        usdcToken = IERC20(_usdcToken);
        daoContract = _daoContract;
        treasuryAddress = _treasuryAddress;
        platformFeePercent = _platformFeePercent;
    }

    /**
     * @notice Unirse a la campaña
     * @param _quantity Cantidad de unidades a comprar
     */
    function joinCampaign(uint256 _quantity) external nonReentrant inStatus(CampaignStatus.Active) {
        require(block.timestamp < campaignInfo.deadline, "Campaign expired");
        require(_quantity > 0, "Quantity must be > 0");
        require(participantInfo[msg.sender].contribution == 0, "Already joined");

        uint256 amount = _quantity.mul(campaignInfo.targetPrice);
        
        // Transferir USDC al contrato
        require(
            usdcToken.transferFrom(msg.sender, address(this), amount),
            "Transfer failed"
        );

        // Registrar participante
        if (participantInfo[msg.sender].contribution == 0) {
            participants.push(msg.sender);
        }

        participantInfo[msg.sender] = Participant({
            contribution: amount,
            quantity: _quantity,
            hasVoted: false,
            hasReceived: false,
            joinedAt: block.timestamp
        });

        totalContributions = totalContributions.add(amount);
        totalQuantity = totalQuantity.add(_quantity);

        emit ParticipantJoined(msg.sender, amount, _quantity);

        // Si alcanzamos el mínimo, cambiar a votación
        if (participants.length >= campaignInfo.minParticipants) {
            _changeStatus(CampaignStatus.VotingLocation);
        }
    }

    /**
     * @notice Salir de la campaña (antes de alcanzar mínimo)
     */
    function leaveCampaign() external nonReentrant onlyParticipant inStatus(CampaignStatus.Active) {
        uint256 refundAmount = participantInfo[msg.sender].contribution;
        uint256 quantity = participantInfo[msg.sender].quantity;

        // Resetear participante
        delete participantInfo[msg.sender];
        totalContributions = totalContributions.sub(refundAmount);
        totalQuantity = totalQuantity.sub(quantity);

        // Remover de array (simplificado)
        for (uint256 i = 0; i < participants.length; i++) {
            if (participants[i] == msg.sender) {
                participants[i] = participants[participants.length - 1];
                participants.pop();
                break;
            }
        }

        // Reembolsar
        require(usdcToken.transfer(msg.sender, refundAmount), "Refund failed");

        emit ParticipantLeft(msg.sender, refundAmount);
    }

    /**
     * @notice Crear propuesta de votación
     * @param _description Descripción de la propuesta
     * @param _votingDuration Duración de la votación en segundos
     */
    function createProposal(
        string memory _description,
        uint256 _votingDuration
    ) external onlyCreator returns (uint256) {
        require(
            status == CampaignStatus.VotingLocation || 
            status == CampaignStatus.VotingProvider,
            "Not in voting phase"
        );

        uint256 proposalId = proposals.length;
        proposals.push(Proposal({
            description: _description,
            votesFor: 0,
            votesAgainst: 0,
            executed: false,
            deadline: block.timestamp + _votingDuration
        }));

        emit ProposalCreated(proposalId, _description);
        return proposalId;
    }

    /**
     * @notice Votar en una propuesta
     * @param _proposalId ID de la propuesta
     * @param _support true para votar a favor, false en contra
     */
    function vote(uint256 _proposalId, bool _support) external onlyParticipant {
        require(_proposalId < proposals.length, "Invalid proposal");
        require(!hasVotedOnProposal[_proposalId][msg.sender], "Already voted");
        require(block.timestamp < proposals[_proposalId].deadline, "Voting ended");

        hasVotedOnProposal[_proposalId][msg.sender] = true;

        if (_support) {
            proposals[_proposalId].votesFor++;
        } else {
            proposals[_proposalId].votesAgainst++;
        }

        emit VoteCast(_proposalId, msg.sender, _support);
    }

    /**
     * @notice Ejecutar propuesta aprobada
     * @param _proposalId ID de la propuesta
     */
    function executeProposal(uint256 _proposalId) external onlyCreator {
        require(_proposalId < proposals.length, "Invalid proposal");
        Proposal storage proposal = proposals[_proposalId];
        
        require(!proposal.executed, "Already executed");
        require(block.timestamp >= proposal.deadline, "Voting not ended");
        require(proposal.votesFor > proposal.votesAgainst, "Proposal rejected");

        proposal.executed = true;

        // Avanzar al siguiente estado
        if (status == CampaignStatus.VotingLocation) {
            _changeStatus(CampaignStatus.VotingProvider);
        } else if (status == CampaignStatus.VotingProvider) {
            _changeStatus(CampaignStatus.Funded);
        }

        emit ProposalExecuted(_proposalId);
    }

    /**
     * @notice Pagar al proveedor
     * @param _provider Dirección del proveedor
     */
    function payProvider(address _provider) external onlyCreator inStatus(CampaignStatus.Funded) {
        require(!providerPaid, "Already paid");
        require(_provider != address(0), "Invalid provider");

        selectedProvider = _provider;
        providerPaid = true;

        // Calcular fee de plataforma
        uint256 platformFee = totalContributions.mul(platformFeePercent).div(10000);
        uint256 providerAmount = totalContributions.sub(platformFee);

        // Transferir a proveedor
        require(usdcToken.transfer(_provider, providerAmount), "Provider payment failed");
        
        // Transferir fee a treasury
        require(usdcToken.transfer(treasuryAddress, platformFee), "Fee transfer failed");

        emit ProviderPaid(_provider, providerAmount);
    }

    /**
     * @notice Marcar producto como entregado a participante
     * @param _participant Dirección del participante
     */
    function markDelivered(address _participant) external onlyCreator {
        require(providerPaid, "Provider not paid yet");
        require(participantInfo[_participant].contribution > 0, "Not a participant");
        require(!participantInfo[_participant].hasReceived, "Already received");

        participantInfo[_participant].hasReceived = true;

        emit ProductDelivered(_participant);

        // Verificar si todos recibieron
        bool allDelivered = true;
        for (uint256 i = 0; i < participants.length; i++) {
            if (!participantInfo[participants[i]].hasReceived) {
                allDelivered = false;
                break;
            }
        }

        if (allDelivered) {
            _changeStatus(CampaignStatus.Completed);
            emit CampaignCompleted();
        }
    }

    /**
     * @notice Cancelar campaña (si no alcanza mínimo antes del deadline)
     */
    function cancelCampaign() external {
        require(
            block.timestamp >= campaignInfo.deadline &&
            participants.length < campaignInfo.minParticipants,
            "Cannot cancel"
        );
        require(status == CampaignStatus.Active, "Already processed");

        _changeStatus(CampaignStatus.Cancelled);
        emit CampaignCancelled();

        // Reembolsar a todos
        _refundAll();
    }

    /**
     * @notice Reembolsar a todos los participantes
     */
    function _refundAll() internal {
        for (uint256 i = 0; i < participants.length; i++) {
            address participant = participants[i];
            uint256 refundAmount = participantInfo[participant].contribution;
            
            if (refundAmount > 0) {
                participantInfo[participant].contribution = 0;
                require(usdcToken.transfer(participant, refundAmount), "Refund failed");
                emit RefundIssued(participant, refundAmount);
            }
        }
        
        _changeStatus(CampaignStatus.Refunded);
    }

    /**
     * @notice Cambiar estado de la campaña
     */
    function _changeStatus(CampaignStatus _newStatus) internal {
        status = _newStatus;
        emit StatusChanged(_newStatus);
    }

    /**
     * @notice Obtener información de participante
     */
    function getParticipantInfo(address _participant) external view returns (
        uint256 contribution,
        uint256 quantity,
        bool hasVoted,
        bool hasReceived,
        uint256 joinedAt
    ) {
        Participant memory p = participantInfo[_participant];
        return (p.contribution, p.quantity, p.hasVoted, p.hasReceived, p.joinedAt);
    }

    /**
     * @notice Obtener número de participantes
     */
    function getParticipantCount() external view returns (uint256) {
        return participants.length;
    }

    /**
     * @notice Obtener todos los participantes
     */
    function getAllParticipants() external view returns (address[] memory) {
        return participants;
    }

    /**
     * @notice Calcular ahorro por participante
     */
    function calculateSavings(address _participant) external view returns (uint256) {
        uint256 quantity = participantInfo[_participant].quantity;
        uint256 retailCost = quantity.mul(campaignInfo.retailPrice);
        uint256 groupCost = quantity.mul(campaignInfo.targetPrice);
        return retailCost.sub(groupCost);
    }
}
