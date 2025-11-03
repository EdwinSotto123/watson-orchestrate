// SPDX-License-Identifier: MIT
pragma solidity ^0.8.20;

import "@openzeppelin/contracts/access/Ownable.sol";

/**
 * @title Paymaster
 * @notice Paga el gas por los usuarios de AgriPool
 * @dev Los usuarios no necesitan ETH para gas, el Paymaster lo cubre
 * Esto permite que usuarios solo depositen dinero fiat sin preocuparse por gas
 */
contract Paymaster is Ownable {
    address public entryPoint;
    
    // Límites de gas por usuario
    mapping(address => uint256) public gasAllowance;
    mapping(address => uint256) public gasUsed;
    
    // Configuración
    uint256 public defaultGasAllowance = 1 ether; // 1 ETH de gas por usuario
    uint256 public maxGasPerTransaction = 0.01 ether;
    
    // Whitelist de contratos permitidos
    mapping(address => bool) public allowedTargets;
    
    // Eventos
    event GasPaid(address indexed user, uint256 amount);
    event GasAllowanceSet(address indexed user, uint256 amount);
    event TargetWhitelisted(address indexed target);
    event TargetRemoved(address indexed target);
    event Deposited(address indexed sender, uint256 amount);
    event Withdrawn(address indexed recipient, uint256 amount);

    constructor(address _entryPoint) {
        require(_entryPoint != address(0), "Invalid entry point");
        entryPoint = _entryPoint;
    }

    modifier onlyEntryPoint() {
        require(msg.sender == entryPoint, "Not entry point");
        _;
    }

    /**
     * @notice Validar y pagar por operación de usuario
     * @param userOp Operación del usuario
     * @param userOpHash Hash de la operación
     * @param maxCost Costo máximo de la operación
     */
    function validatePaymasterUserOp(
        UserOperation calldata userOp,
        bytes32 userOpHash,
        uint256 maxCost
    ) external onlyEntryPoint returns (bytes memory context, uint256 validationData) {
        // Verificar que el usuario tiene allowance suficiente
        address user = userOp.sender;
        uint256 allowance = gasAllowance[user] > 0 ? gasAllowance[user] : defaultGasAllowance;
        uint256 used = gasUsed[user];
        
        require(used + maxCost <= allowance, "Gas allowance exceeded");
        require(maxCost <= maxGasPerTransaction, "Gas limit too high");

        // Verificar que el target está en whitelist
        address target = _extractTarget(userOp.callData);
        require(allowedTargets[target], "Target not allowed");

        // Actualizar gas usado
        gasUsed[user] += maxCost;

        // Retornar contexto para postOp
        context = abi.encode(user, maxCost);
        validationData = 0; // Válido
    }

    /**
     * @notice Post-operación: ajustar gas usado real
     * @param mode Modo de ejecución
     * @param context Contexto de validatePaymasterUserOp
     * @param actualGasCost Costo real de gas
     */
    function postOp(
        PostOpMode mode,
        bytes calldata context,
        uint256 actualGasCost
    ) external onlyEntryPoint {
        (address user, uint256 maxCost) = abi.decode(context, (address, uint256));
        
        // Ajustar gas usado al costo real
        if (actualGasCost < maxCost) {
            gasUsed[user] -= (maxCost - actualGasCost);
        }

        emit GasPaid(user, actualGasCost);
    }

    /**
     * @notice Establecer allowance de gas para usuario
     * @param user Dirección del usuario
     * @param amount Cantidad de gas permitida
     */
    function setGasAllowance(address user, uint256 amount) external onlyOwner {
        gasAllowance[user] = amount;
        emit GasAllowanceSet(user, amount);
    }

    /**
     * @notice Agregar contrato a whitelist
     * @param target Dirección del contrato
     */
    function whitelistTarget(address target) external onlyOwner {
        require(target != address(0), "Invalid target");
        allowedTargets[target] = true;
        emit TargetWhitelisted(target);
    }

    /**
     * @notice Remover contrato de whitelist
     * @param target Dirección del contrato
     */
    function removeTarget(address target) external onlyOwner {
        allowedTargets[target] = false;
        emit TargetRemoved(target);
    }

    /**
     * @notice Actualizar allowance por defecto
     * @param amount Nueva cantidad por defecto
     */
    function setDefaultGasAllowance(uint256 amount) external onlyOwner {
        defaultGasAllowance = amount;
    }

    /**
     * @notice Actualizar gas máximo por transacción
     * @param amount Nuevo máximo
     */
    function setMaxGasPerTransaction(uint256 amount) external onlyOwner {
        maxGasPerTransaction = amount;
    }

    /**
     * @notice Depositar ETH para pagar gas
     */
    function deposit() external payable {
        require(msg.value > 0, "Must send ETH");
        emit Deposited(msg.sender, msg.value);
    }

    /**
     * @notice Retirar ETH
     * @param amount Cantidad a retirar
     */
    function withdraw(uint256 amount) external onlyOwner {
        require(amount <= address(this).balance, "Insufficient balance");
        (bool success,) = payable(owner()).call{value: amount}("");
        require(success, "Withdrawal failed");
        emit Withdrawn(owner(), amount);
    }

    /**
     * @notice Obtener balance del Paymaster
     */
    function getBalance() external view returns (uint256) {
        return address(this).balance;
    }

    /**
     * @notice Obtener gas disponible para usuario
     */
    function getAvailableGas(address user) external view returns (uint256) {
        uint256 allowance = gasAllowance[user] > 0 ? gasAllowance[user] : defaultGasAllowance;
        uint256 used = gasUsed[user];
        return allowance > used ? allowance - used : 0;
    }

    /**
     * @notice Extraer dirección target de callData
     */
    function _extractTarget(bytes calldata callData) internal pure returns (address) {
        // Asumiendo que el target está en los primeros 20 bytes después del selector
        if (callData.length < 24) return address(0);
        return address(bytes20(callData[4:24]));
    }

    /**
     * @notice Recibir ETH
     */
    receive() external payable {
        emit Deposited(msg.sender, msg.value);
    }
}

/**
 * @notice Modos de post-operación
 */
enum PostOpMode {
    opSucceeded,
    opReverted,
    postOpReverted
}

/**
 * @notice Estructura de operación de usuario
 */
struct UserOperation {
    address sender;
    uint256 nonce;
    bytes initCode;
    bytes callData;
    uint256 callGasLimit;
    uint256 verificationGasLimit;
    uint256 preVerificationGas;
    uint256 maxFeePerGas;
    uint256 maxPriorityFeePerGas;
    bytes paymasterAndData;
    bytes signature;
}
