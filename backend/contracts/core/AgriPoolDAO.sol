// SPDX-License-Identifier: MIT
pragma solidity ^0.8.20;

import "@openzeppelin/contracts/access/AccessControl.sol";
import "@openzeppelin/contracts/security/ReentrancyGuard.sol";

/**
 * @title AgriPoolDAO
 * @notice Sistema de gobernanza descentralizada para AgriPool
 * @dev Gestiona votaciones de ubicación, proveedores y parámetros del sistema
 */
contract AgriPoolDAO is AccessControl, ReentrancyGuard {
    bytes32 public constant VOTER_ROLE = keccak256("VOTER_ROLE");
    bytes32 public constant PROPOSER_ROLE = keccak256("PROPOSER_ROLE");

    enum ProposalType {
        LocationVote,      // Votación de ubicación de entrega
        ProviderVote,      // Votación de proveedor
        ParameterChange,   // Cambio de parámetros del sistema
        Emergency          // Propuesta de emergencia
    }

    enum ProposalStatus {
        Pending,
        Active,
        Succeeded,
        Defeated,
        Executed,
        Cancelled
    }

    struct Proposal {
        uint256 id;
        address proposer;
        ProposalType proposalType;
        string title;
        string description;
        bytes data; // Datos adicionales (ubicación, dirección proveedor, etc.)
        uint256 votesFor;
        uint256 votesAgainst;
        uint256 startTime;
        uint256 endTime;
        ProposalStatus status;
        bool executed;
        address campaignAddress; // Campaña asociada
    }

    struct Vote {
        bool hasVoted;
        bool support;
        uint256 weight;
        uint256 timestamp;
    }

    // Estado
    uint256 public proposalCount;
    mapping(uint256 => Proposal) public proposals;
    mapping(uint256 => mapping(address => Vote)) public votes;
    
    // Configuración
    uint256 public votingPeriod = 3 days;
    uint256 public quorumPercentage = 51; // 51% para aprobar
    uint256 public proposalThreshold = 1; // Mínimo de votos para proponer

    // Eventos
    event ProposalCreated(
        uint256 indexed proposalId,
        address indexed proposer,
        ProposalType proposalType,
        string title,
        address indexed campaignAddress
    );
    
    event VoteCast(
        uint256 indexed proposalId,
        address indexed voter,
        bool support,
        uint256 weight
    );
    
    event ProposalExecuted(uint256 indexed proposalId);
    event ProposalCancelled(uint256 indexed proposalId);
    event VotingPeriodUpdated(uint256 newPeriod);
    event QuorumUpdated(uint256 newQuorum);

    constructor() {
        _grantRole(DEFAULT_ADMIN_ROLE, msg.sender);
        _grantRole(PROPOSER_ROLE, msg.sender);
    }

    /**
     * @notice Crear una nueva propuesta
     * @param _proposalType Tipo de propuesta
     * @param _title Título de la propuesta
     * @param _description Descripción detallada
     * @param _data Datos adicionales codificados
     * @param _campaignAddress Dirección de la campaña asociada
     */
    function createProposal(
        ProposalType _proposalType,
        string memory _title,
        string memory _description,
        bytes memory _data,
        address _campaignAddress
    ) external returns (uint256) {
        require(hasRole(PROPOSER_ROLE, msg.sender), "Not authorized to propose");
        
        uint256 proposalId = proposalCount++;
        
        proposals[proposalId] = Proposal({
            id: proposalId,
            proposer: msg.sender,
            proposalType: _proposalType,
            title: _title,
            description: _description,
            data: _data,
            votesFor: 0,
            votesAgainst: 0,
            startTime: block.timestamp,
            endTime: block.timestamp + votingPeriod,
            status: ProposalStatus.Active,
            executed: false,
            campaignAddress: _campaignAddress
        });

        emit ProposalCreated(
            proposalId,
            msg.sender,
            _proposalType,
            _title,
            _campaignAddress
        );

        return proposalId;
    }

    /**
     * @notice Votar en una propuesta
     * @param _proposalId ID de la propuesta
     * @param _support true para votar a favor, false en contra
     */
    function castVote(uint256 _proposalId, bool _support) external nonReentrant {
        require(_proposalId < proposalCount, "Invalid proposal");
        Proposal storage proposal = proposals[_proposalId];
        
        require(proposal.status == ProposalStatus.Active, "Proposal not active");
        require(block.timestamp < proposal.endTime, "Voting ended");
        require(!votes[_proposalId][msg.sender].hasVoted, "Already voted");

        // Peso del voto (por ahora 1 voto = 1 peso)
        uint256 weight = 1;

        votes[_proposalId][msg.sender] = Vote({
            hasVoted: true,
            support: _support,
            weight: weight,
            timestamp: block.timestamp
        });

        if (_support) {
            proposal.votesFor += weight;
        } else {
            proposal.votesAgainst += weight;
        }

        emit VoteCast(_proposalId, msg.sender, _support, weight);

        // Actualizar estado si es necesario
        _updateProposalStatus(_proposalId);
    }

    /**
     * @notice Ejecutar una propuesta aprobada
     * @param _proposalId ID de la propuesta
     */
    function executeProposal(uint256 _proposalId) external nonReentrant {
        require(_proposalId < proposalCount, "Invalid proposal");
        Proposal storage proposal = proposals[_proposalId];
        
        require(proposal.status == ProposalStatus.Succeeded, "Proposal not succeeded");
        require(!proposal.executed, "Already executed");
        require(block.timestamp >= proposal.endTime, "Voting not ended");

        proposal.executed = true;
        proposal.status = ProposalStatus.Executed;

        // Ejecutar acción según tipo de propuesta
        _executeProposalAction(proposal);

        emit ProposalExecuted(_proposalId);
    }

    /**
     * @notice Cancelar una propuesta
     * @param _proposalId ID de la propuesta
     */
    function cancelProposal(uint256 _proposalId) external {
        require(_proposalId < proposalCount, "Invalid proposal");
        Proposal storage proposal = proposals[_proposalId];
        
        require(
            msg.sender == proposal.proposer || hasRole(DEFAULT_ADMIN_ROLE, msg.sender),
            "Not authorized"
        );
        require(proposal.status == ProposalStatus.Active, "Cannot cancel");

        proposal.status = ProposalStatus.Cancelled;

        emit ProposalCancelled(_proposalId);
    }

    /**
     * @notice Actualizar estado de propuesta
     */
    function _updateProposalStatus(uint256 _proposalId) internal {
        Proposal storage proposal = proposals[_proposalId];
        
        if (block.timestamp >= proposal.endTime && proposal.status == ProposalStatus.Active) {
            uint256 totalVotes = proposal.votesFor + proposal.votesAgainst;
            
            if (totalVotes == 0) {
                proposal.status = ProposalStatus.Defeated;
            } else {
                uint256 forPercentage = (proposal.votesFor * 100) / totalVotes;
                
                if (forPercentage >= quorumPercentage) {
                    proposal.status = ProposalStatus.Succeeded;
                } else {
                    proposal.status = ProposalStatus.Defeated;
                }
            }
        }
    }

    /**
     * @notice Ejecutar acción de propuesta
     */
    function _executeProposalAction(Proposal memory proposal) internal {
        // Implementar lógica según tipo de propuesta
        if (proposal.proposalType == ProposalType.LocationVote) {
            // Actualizar ubicación en campaña
            // (Llamar a función en contrato de campaña)
        } else if (proposal.proposalType == ProposalType.ProviderVote) {
            // Seleccionar proveedor
            // (Llamar a función en contrato de campaña)
        } else if (proposal.proposalType == ProposalType.ParameterChange) {
            // Cambiar parámetros del sistema
            // (Decodificar data y aplicar cambios)
        }
    }

    /**
     * @notice Obtener información de propuesta
     */
    function getProposal(uint256 _proposalId) external view returns (
        address proposer,
        ProposalType proposalType,
        string memory title,
        string memory description,
        uint256 votesFor,
        uint256 votesAgainst,
        uint256 startTime,
        uint256 endTime,
        ProposalStatus status,
        bool executed
    ) {
        Proposal memory proposal = proposals[_proposalId];
        return (
            proposal.proposer,
            proposal.proposalType,
            proposal.title,
            proposal.description,
            proposal.votesFor,
            proposal.votesAgainst,
            proposal.startTime,
            proposal.endTime,
            proposal.status,
            proposal.executed
        );
    }

    /**
     * @notice Verificar si un usuario ha votado
     */
    function hasVoted(uint256 _proposalId, address _voter) external view returns (bool) {
        return votes[_proposalId][_voter].hasVoted;
    }

    /**
     * @notice Obtener voto de un usuario
     */
    function getVote(uint256 _proposalId, address _voter) external view returns (
        bool hasVoted,
        bool support,
        uint256 weight,
        uint256 timestamp
    ) {
        Vote memory vote = votes[_proposalId][_voter];
        return (vote.hasVoted, vote.support, vote.weight, vote.timestamp);
    }

    /**
     * @notice Actualizar período de votación
     */
    function updateVotingPeriod(uint256 _newPeriod) external onlyRole(DEFAULT_ADMIN_ROLE) {
        require(_newPeriod >= 1 days && _newPeriod <= 30 days, "Invalid period");
        votingPeriod = _newPeriod;
        emit VotingPeriodUpdated(_newPeriod);
    }

    /**
     * @notice Actualizar quorum requerido
     */
    function updateQuorum(uint256 _newQuorum) external onlyRole(DEFAULT_ADMIN_ROLE) {
        require(_newQuorum > 0 && _newQuorum <= 100, "Invalid quorum");
        quorumPercentage = _newQuorum;
        emit QuorumUpdated(_newQuorum);
    }

    /**
     * @notice Otorgar rol de votante
     */
    function grantVoterRole(address _voter) external onlyRole(DEFAULT_ADMIN_ROLE) {
        grantRole(VOTER_ROLE, _voter);
    }

    /**
     * @notice Otorgar rol de proponente
     */
    function grantProposerRole(address _proposer) external onlyRole(DEFAULT_ADMIN_ROLE) {
        grantRole(PROPOSER_ROLE, _proposer);
    }
}
