// SPDX-License-Identifier: MIT
pragma solidity ^0.8.20;

import "./GroupPurchase.sol";
import "@openzeppelin/contracts/access/Ownable.sol";
import "@openzeppelin/contracts/security/ReentrancyGuard.sol";

/**
 * @title GroupPurchaseFactory
 * @notice Factory para crear y gestionar campañas de compra grupal
 * @dev Crea instancias de GroupPurchase y mantiene registro
 */
contract GroupPurchaseFactory is Ownable, ReentrancyGuard {
    // Eventos
    event CampaignCreated(
        address indexed campaignAddress,
        address indexed creator,
        string productId,
        uint256 targetPrice,
        uint256 minParticipants,
        uint256 deadline
    );
    
    event CampaignStatusChanged(
        address indexed campaignAddress,
        GroupPurchase.CampaignStatus status
    );

    // Estado
    address[] public campaigns;
    mapping(address => bool) public isCampaign;
    mapping(address => address[]) public userCampaigns;
    
    // Configuración
    address public usdcToken;
    address public daoContract;
    address public treasuryAddress;
    uint256 public platformFeePercent = 200; // 2% (base 10000)
    
    // Límites
    uint256 public constant MAX_DEADLINE_DAYS = 90;
    uint256 public constant MIN_PARTICIPANTS = 5;
    uint256 public constant MAX_PARTICIPANTS = 1000;

    constructor(
        address _usdcToken,
        address _daoContract,
        address _treasuryAddress
    ) {
        require(_usdcToken != address(0), "Invalid USDC address");
        require(_daoContract != address(0), "Invalid DAO address");
        require(_treasuryAddress != address(0), "Invalid treasury address");
        
        usdcToken = _usdcToken;
        daoContract = _daoContract;
        treasuryAddress = _treasuryAddress;
    }

    /**
     * @notice Crea una nueva campaña de compra grupal
     * @param _productId ID del producto del catálogo
     * @param _productName Nombre del producto
     * @param _targetPrice Precio objetivo por unidad (en USDC, 6 decimales)
     * @param _retailPrice Precio retail por unidad
     * @param _minParticipants Número mínimo de participantes
     * @param _deadline Timestamp de fecha límite
     * @param _deliveryLocation Coordenadas de ubicación de entrega
     * @return Dirección del contrato de campaña creado
     */
    function createCampaign(
        string memory _productId,
        string memory _productName,
        uint256 _targetPrice,
        uint256 _retailPrice,
        uint256 _minParticipants,
        uint256 _deadline,
        string memory _deliveryLocation
    ) external nonReentrant returns (address) {
        // Validaciones
        require(_targetPrice > 0, "Target price must be > 0");
        require(_targetPrice < _retailPrice, "Target must be < retail");
        require(
            _minParticipants >= MIN_PARTICIPANTS && 
            _minParticipants <= MAX_PARTICIPANTS,
            "Invalid min participants"
        );
        require(
            _deadline > block.timestamp &&
            _deadline <= block.timestamp + (MAX_DEADLINE_DAYS * 1 days),
            "Invalid deadline"
        );

        // Crear nueva campaña
        GroupPurchase newCampaign = new GroupPurchase(
            msg.sender,
            _productId,
            _productName,
            _targetPrice,
            _retailPrice,
            _minParticipants,
            _deadline,
            _deliveryLocation,
            usdcToken,
            daoContract,
            treasuryAddress,
            platformFeePercent
        );

        address campaignAddress = address(newCampaign);
        
        // Registrar campaña
        campaigns.push(campaignAddress);
        isCampaign[campaignAddress] = true;
        userCampaigns[msg.sender].push(campaignAddress);

        emit CampaignCreated(
            campaignAddress,
            msg.sender,
            _productId,
            _targetPrice,
            _minParticipants,
            _deadline
        );

        return campaignAddress;
    }

    /**
     * @notice Obtiene todas las campañas
     */
    function getAllCampaigns() external view returns (address[] memory) {
        return campaigns;
    }

    /**
     * @notice Obtiene campañas de un usuario
     */
    function getUserCampaigns(address user) external view returns (address[] memory) {
        return userCampaigns[user];
    }

    /**
     * @notice Obtiene campañas activas
     */
    function getActiveCampaigns() external view returns (address[] memory) {
        uint256 activeCount = 0;
        
        // Contar campañas activas
        for (uint256 i = 0; i < campaigns.length; i++) {
            GroupPurchase campaign = GroupPurchase(campaigns[i]);
            if (campaign.status() == GroupPurchase.CampaignStatus.Active) {
                activeCount++;
            }
        }

        // Crear array de campañas activas
        address[] memory activeCampaigns = new address[](activeCount);
        uint256 index = 0;
        
        for (uint256 i = 0; i < campaigns.length; i++) {
            GroupPurchase campaign = GroupPurchase(campaigns[i]);
            if (campaign.status() == GroupPurchase.CampaignStatus.Active) {
                activeCampaigns[index] = campaigns[i];
                index++;
            }
        }

        return activeCampaigns;
    }

    /**
     * @notice Actualiza el fee de la plataforma
     * @dev Solo owner
     */
    function updatePlatformFee(uint256 _newFeePercent) external onlyOwner {
        require(_newFeePercent <= 500, "Fee too high"); // Max 5%
        platformFeePercent = _newFeePercent;
    }

    /**
     * @notice Actualiza la dirección del treasury
     * @dev Solo owner
     */
    function updateTreasury(address _newTreasury) external onlyOwner {
        require(_newTreasury != address(0), "Invalid address");
        treasuryAddress = _newTreasury;
    }

    /**
     * @notice Obtiene el número total de campañas
     */
    function getCampaignCount() external view returns (uint256) {
        return campaigns.length;
    }

    /**
     * @notice Verifica si una dirección es una campaña válida
     */
    function isValidCampaign(address _campaign) external view returns (bool) {
        return isCampaign[_campaign];
    }
}
