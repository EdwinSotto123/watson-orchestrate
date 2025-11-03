// SPDX-License-Identifier: MIT
pragma solidity ^0.8.20;

import "@openzeppelin/contracts/token/ERC20/IERC20.sol";
import "@openzeppelin/contracts/access/Ownable.sol";
import "@openzeppelin/contracts/security/ReentrancyGuard.sol";
import "@openzeppelin/contracts/security/Pausable.sol";

/**
 * @title PaymentGateway
 * @notice Gateway para convertir pagos fiat (Yape, Plin, Culqi) a USDC
 * @dev Backend procesa pagos fiat y llama a este contrato para acreditar USDC
 */
contract PaymentGateway is Ownable, ReentrancyGuard, Pausable {
    IERC20 public usdcToken;
    
    // Operadores autorizados (backend servers)
    mapping(address => bool) public operators;
    
    // Tracking de depósitos
    struct Deposit {
        address user;
        uint256 amount;
        string paymentMethod; // "yape", "plin", "culqi", "cash"
        string externalTxId; // ID de transacción externa
        uint256 timestamp;
        bool processed;
    }
    
    mapping(bytes32 => Deposit) public deposits;
    mapping(address => uint256) public userTotalDeposits;
    
    // Configuración
    uint256 public conversionFeePercent = 100; // 1% (base 10000)
    uint256 public minDepositAmount = 10 * 10**6; // 10 USDC mínimo
    uint256 public maxDepositAmount = 50000 * 10**6; // 50,000 USDC máximo
    
    // Estadísticas
    uint256 public totalDeposits;
    uint256 public totalWithdrawals;
    uint256 public totalFeesCollected;
    
    // Eventos
    event DepositInitiated(
        bytes32 indexed depositId,
        address indexed user,
        uint256 amount,
        string paymentMethod,
        string externalTxId
    );
    
    event DepositProcessed(
        bytes32 indexed depositId,
        address indexed user,
        uint256 amount,
        uint256 fee
    );
    
    event WithdrawalRequested(
        address indexed user,
        uint256 amount,
        string paymentMethod
    );
    
    event OperatorAdded(address indexed operator);
    event OperatorRemoved(address indexed operator);
    event FeeUpdated(uint256 newFeePercent);

    modifier onlyOperator() {
        require(operators[msg.sender], "Not an operator");
        _;
    }

    constructor(address _usdcToken) {
        require(_usdcToken != address(0), "Invalid USDC address");
        usdcToken = IERC20(_usdcToken);
        operators[msg.sender] = true;
    }

    /**
     * @notice Iniciar depósito (llamado por backend después de recibir pago fiat)
     * @param user Dirección del usuario
     * @param amount Cantidad en USDC (6 decimales)
     * @param paymentMethod Método de pago usado
     * @param externalTxId ID de transacción externa
     */
    function initiateDeposit(
        address user,
        uint256 amount,
        string memory paymentMethod,
        string memory externalTxId
    ) external onlyOperator whenNotPaused nonReentrant returns (bytes32) {
        require(user != address(0), "Invalid user");
        require(amount >= minDepositAmount, "Amount too low");
        require(amount <= maxDepositAmount, "Amount too high");
        
        // Generar ID único
        bytes32 depositId = keccak256(
            abi.encodePacked(user, amount, paymentMethod, externalTxId, block.timestamp)
        );
        
        require(!deposits[depositId].processed, "Deposit already exists");
        
        // Registrar depósito
        deposits[depositId] = Deposit({
            user: user,
            amount: amount,
            paymentMethod: paymentMethod,
            externalTxId: externalTxId,
            timestamp: block.timestamp,
            processed: false
        });
        
        emit DepositInitiated(depositId, user, amount, paymentMethod, externalTxId);
        
        return depositId;
    }

    /**
     * @notice Procesar depósito y acreditar USDC al usuario
     * @param depositId ID del depósito
     */
    function processDeposit(bytes32 depositId) external onlyOperator nonReentrant {
        Deposit storage deposit = deposits[depositId];
        
        require(deposit.user != address(0), "Deposit not found");
        require(!deposit.processed, "Already processed");
        
        // Calcular fee
        uint256 fee = (deposit.amount * conversionFeePercent) / 10000;
        uint256 amountAfterFee = deposit.amount - fee;
        
        // Marcar como procesado
        deposit.processed = true;
        
        // Actualizar estadísticas
        userTotalDeposits[deposit.user] += amountAfterFee;
        totalDeposits += amountAfterFee;
        totalFeesCollected += fee;
        
        // Transferir USDC al usuario
        require(
            usdcToken.transfer(deposit.user, amountAfterFee),
            "USDC transfer failed"
        );
        
        emit DepositProcessed(depositId, deposit.user, amountAfterFee, fee);
    }

    /**
     * @notice Solicitar retiro a fiat
     * @param amount Cantidad en USDC a retirar
     * @param paymentMethod Método de pago para recibir (yape, plin, bank)
     */
    function requestWithdrawal(
        uint256 amount,
        string memory paymentMethod
    ) external whenNotPaused nonReentrant {
        require(amount > 0, "Amount must be > 0");
        
        // Transferir USDC del usuario al contrato
        require(
            usdcToken.transferFrom(msg.sender, address(this), amount),
            "USDC transfer failed"
        );
        
        totalWithdrawals += amount;
        
        emit WithdrawalRequested(msg.sender, amount, paymentMethod);
        
        // Backend procesa el retiro y envía fiat al usuario
    }

    /**
     * @notice Agregar operador autorizado
     * @param operator Dirección del operador
     */
    function addOperator(address operator) external onlyOwner {
        require(operator != address(0), "Invalid operator");
        operators[operator] = true;
        emit OperatorAdded(operator);
    }

    /**
     * @notice Remover operador
     * @param operator Dirección del operador
     */
    function removeOperator(address operator) external onlyOwner {
        operators[operator] = false;
        emit OperatorRemoved(operator);
    }

    /**
     * @notice Actualizar fee de conversión
     * @param newFeePercent Nuevo porcentaje de fee
     */
    function updateConversionFee(uint256 newFeePercent) external onlyOwner {
        require(newFeePercent <= 500, "Fee too high"); // Max 5%
        conversionFeePercent = newFeePercent;
        emit FeeUpdated(newFeePercent);
    }

    /**
     * @notice Actualizar límites de depósito
     * @param minAmount Mínimo
     * @param maxAmount Máximo
     */
    function updateDepositLimits(uint256 minAmount, uint256 maxAmount) external onlyOwner {
        require(minAmount < maxAmount, "Invalid limits");
        minDepositAmount = minAmount;
        maxDepositAmount = maxAmount;
    }

    /**
     * @notice Pausar contrato en emergencia
     */
    function pause() external onlyOwner {
        _pause();
    }

    /**
     * @notice Reanudar contrato
     */
    function unpause() external onlyOwner {
        _unpause();
    }

    /**
     * @notice Retirar fees acumulados
     * @param amount Cantidad a retirar
     */
    function withdrawFees(uint256 amount) external onlyOwner {
        require(amount <= totalFeesCollected, "Insufficient fees");
        totalFeesCollected -= amount;
        require(usdcToken.transfer(owner(), amount), "Transfer failed");
    }

    /**
     * @notice Obtener información de depósito
     */
    function getDeposit(bytes32 depositId) external view returns (
        address user,
        uint256 amount,
        string memory paymentMethod,
        string memory externalTxId,
        uint256 timestamp,
        bool processed
    ) {
        Deposit memory deposit = deposits[depositId];
        return (
            deposit.user,
            deposit.amount,
            deposit.paymentMethod,
            deposit.externalTxId,
            deposit.timestamp,
            deposit.processed
        );
    }

    /**
     * @notice Obtener balance de USDC del contrato
     */
    function getBalance() external view returns (uint256) {
        return usdcToken.balanceOf(address(this));
    }

    /**
     * @notice Calcular fee para un monto
     */
    function calculateFee(uint256 amount) external view returns (uint256) {
        return (amount * conversionFeePercent) / 10000;
    }
}
