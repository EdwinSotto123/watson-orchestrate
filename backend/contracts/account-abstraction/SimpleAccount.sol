// SPDX-License-Identifier: MIT
pragma solidity ^0.8.20;

import "@openzeppelin/contracts/utils/cryptography/ECDSA.sol";
import "@openzeppelin/contracts/proxy/utils/Initializable.sol";
import "@openzeppelin/contracts/proxy/utils/UUPSUpgradeable.sol";

/**
 * @title SimpleAccount
 * @notice Wallet abstracta para usuarios de AgriPool
 * @dev Implementa ERC-4337 para que usuarios no necesiten gestionar wallets
 * Los usuarios solo depositan dinero fiat, el backend gestiona todo lo demás
 */
contract SimpleAccount is Initializable, UUPSUpgradeable {
    using ECDSA for bytes32;

    address public owner;
    address public entryPoint;
    uint256 public nonce;

    // Guardianes para recuperación de cuenta
    mapping(address => bool) public guardians;
    uint256 public guardianCount;
    uint256 public recoveryThreshold;

    // Eventos
    event AccountInitialized(address indexed owner, address indexed entryPoint);
    event TransactionExecuted(address indexed target, uint256 value, bytes data);
    event GuardianAdded(address indexed guardian);
    event GuardianRemoved(address indexed guardian);
    event OwnershipTransferred(address indexed previousOwner, address indexed newOwner);

    modifier onlyOwner() {
        require(msg.sender == owner, "Not owner");
        _;
    }

    modifier onlyEntryPoint() {
        require(msg.sender == entryPoint, "Not entry point");
        _;
    }

    /**
     * @notice Inicializar cuenta
     * @param _owner Propietario de la cuenta
     * @param _entryPoint Dirección del EntryPoint de ERC-4337
     */
    function initialize(address _owner, address _entryPoint) public initializer {
        require(_owner != address(0), "Invalid owner");
        require(_entryPoint != address(0), "Invalid entry point");
        
        owner = _owner;
        entryPoint = _entryPoint;
        
        emit AccountInitialized(_owner, _entryPoint);
    }

    /**
     * @notice Ejecutar transacción
     * @param target Dirección del contrato objetivo
     * @param value Cantidad de ETH a enviar
     * @param data Datos de la llamada
     */
    function execute(
        address target,
        uint256 value,
        bytes calldata data
    ) external onlyEntryPoint returns (bytes memory) {
        nonce++;
        
        (bool success, bytes memory result) = target.call{value: value}(data);
        require(success, "Execution failed");
        
        emit TransactionExecuted(target, value, data);
        return result;
    }

    /**
     * @notice Ejecutar múltiples transacciones
     * @param targets Array de direcciones objetivo
     * @param values Array de valores ETH
     * @param datas Array de datos de llamada
     */
    function executeBatch(
        address[] calldata targets,
        uint256[] calldata values,
        bytes[] calldata datas
    ) external onlyEntryPoint {
        require(
            targets.length == values.length && values.length == datas.length,
            "Length mismatch"
        );

        for (uint256 i = 0; i < targets.length; i++) {
            (bool success,) = targets[i].call{value: values[i]}(datas[i]);
            require(success, "Batch execution failed");
            emit TransactionExecuted(targets[i], values[i], datas[i]);
        }
        
        nonce++;
    }

    /**
     * @notice Agregar guardián para recuperación
     * @param _guardian Dirección del guardián
     */
    function addGuardian(address _guardian) external onlyOwner {
        require(_guardian != address(0), "Invalid guardian");
        require(!guardians[_guardian], "Already guardian");
        
        guardians[_guardian] = true;
        guardianCount++;
        
        emit GuardianAdded(_guardian);
    }

    /**
     * @notice Remover guardián
     * @param _guardian Dirección del guardián
     */
    function removeGuardian(address _guardian) external onlyOwner {
        require(guardians[_guardian], "Not a guardian");
        
        guardians[_guardian] = false;
        guardianCount--;
        
        emit GuardianRemoved(_guardian);
    }

    /**
     * @notice Recuperar cuenta con guardianes
     * @param _newOwner Nueva dirección del propietario
     * @param _guardianSignatures Firmas de los guardianes
     */
    function recoverAccount(
        address _newOwner,
        bytes[] calldata _guardianSignatures
    ) external {
        require(_newOwner != address(0), "Invalid new owner");
        require(
            _guardianSignatures.length >= recoveryThreshold,
            "Insufficient signatures"
        );

        // Verificar firmas de guardianes
        bytes32 messageHash = keccak256(abi.encodePacked(_newOwner, nonce));
        bytes32 ethSignedMessageHash = messageHash.toEthSignedMessageHash();

        uint256 validSignatures = 0;
        for (uint256 i = 0; i < _guardianSignatures.length; i++) {
            address signer = ethSignedMessageHash.recover(_guardianSignatures[i]);
            if (guardians[signer]) {
                validSignatures++;
            }
        }

        require(validSignatures >= recoveryThreshold, "Invalid signatures");

        // Transferir propiedad
        address previousOwner = owner;
        owner = _newOwner;
        nonce++;

        emit OwnershipTransferred(previousOwner, _newOwner);
    }

    /**
     * @notice Establecer umbral de recuperación
     * @param _threshold Número mínimo de guardianes requeridos
     */
    function setRecoveryThreshold(uint256 _threshold) external onlyOwner {
        require(_threshold > 0 && _threshold <= guardianCount, "Invalid threshold");
        recoveryThreshold = _threshold;
    }

    /**
     * @notice Validar firma de usuario
     * @param userOp Operación del usuario
     * @param userOpHash Hash de la operación
     */
    function validateUserOp(
        UserOperation calldata userOp,
        bytes32 userOpHash,
        uint256 missingAccountFunds
    ) external onlyEntryPoint returns (uint256 validationData) {
        bytes32 hash = userOpHash.toEthSignedMessageHash();
        address signer = hash.recover(userOp.signature);
        
        if (signer != owner) {
            return 1; // Firma inválida
        }

        // Pagar fondos faltantes al EntryPoint
        if (missingAccountFunds > 0) {
            (bool success,) = payable(msg.sender).call{value: missingAccountFunds}("");
            require(success, "Payment failed");
        }

        return 0; // Firma válida
    }

    /**
     * @notice Recibir ETH
     */
    receive() external payable {}

    /**
     * @notice Autorizar upgrade (UUPS)
     */
    function _authorizeUpgrade(address newImplementation) internal override onlyOwner {}

    /**
     * @notice Obtener balance de la cuenta
     */
    function getBalance() external view returns (uint256) {
        return address(this).balance;
    }
}

/**
 * @notice Estructura de operación de usuario (ERC-4337)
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
