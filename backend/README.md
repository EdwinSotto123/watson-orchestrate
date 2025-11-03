# AgriPool Backend - Sistema de Compras Grupales con Blockchain

## 🎯 Arquitectura General

### Stack Tecnológico:
- **Blockchain**: Polygon (Ethereum L2) - Bajas fees, rápido
- **Smart Contracts**: Solidity 0.8.20
- **Account Abstraction**: ERC-4337 (usuarios sin wallets visibles)
- **Backend**: Node.js + Express + TypeScript
- **Base de Datos**: PostgreSQL + Redis
- **Pagos**: Integración con Yape, Plin, Culqi (Perú)
- **Oráculos**: Chainlink para precios

### Componentes Principales:

1. **GroupPurchaseFactory.sol** - Crea y gestiona campañas de compra grupal
2. **GroupPurchase.sol** - Contrato individual por campaña
3. **AgriPoolDAO.sol** - Sistema de votaciones descentralizado
4. **AccountAbstraction.sol** - Wallets abstractas para usuarios
5. **PaymentGateway.sol** - Gestión de pagos fiat → crypto
6. **PriceOracle.sol** - Precios de productos verificados

### Flujo de Usuario:

```
Usuario deposita dinero (Yape/Plin/Efectivo)
         ↓
Backend crea wallet abstracta automáticamente
         ↓
Fondos se convierten a USDC en Polygon
         ↓
Usuario se une a campaña grupal
         ↓
Cuando se alcanza el mínimo → DAO vota ubicación/proveedor
         ↓
Fondos se liberan al proveedor
         ↓
Productos se entregan
```

## 📁 Estructura del Proyecto

```
backend/
├── contracts/              # Smart Contracts Solidity
│   ├── core/
│   │   ├── GroupPurchaseFactory.sol
│   │   ├── GroupPurchase.sol
│   │   └── AgriPoolDAO.sol
│   ├── account-abstraction/
│   │   ├── AccountFactory.sol
│   │   ├── SimpleAccount.sol
│   │   └── Paymaster.sol
│   ├── payments/
│   │   ├── PaymentGateway.sol
│   │   └── FiatToUSDC.sol
│   ├── oracles/
│   │   └── PriceOracle.sol
│   └── interfaces/
│       └── IGroupPurchase.sol
│
├── src/
│   ├── api/                # REST API
│   │   ├── routes/
│   │   ├── controllers/
│   │   └── middleware/
│   ├── services/           # Lógica de negocio
│   │   ├── blockchain/
│   │   ├── payments/
│   │   ├── account-abstraction/
│   │   └── dao/
│   ├── database/           # PostgreSQL
│   │   ├── models/
│   │   └── migrations/
│   └── utils/
│
├── scripts/                # Deploy y testing
│   ├── deploy.ts
│   └── test-flow.ts
│
├── test/                   # Tests
│   ├── unit/
│   └── integration/
│
└── config/
    ├── networks.ts
    └── contracts.ts
```

## 🚀 Características Principales

### 1. Account Abstraction (ERC-4337)
- Usuarios no necesitan instalar MetaMask
- No necesitan comprar ETH para gas
- Backend paga el gas (Paymaster)
- Recuperación de cuenta con email/teléfono

### 2. Compras Grupales
- Creación de campañas con mínimo de participantes
- Fondos bloqueados en smart contract
- Liberación automática al alcanzar objetivo
- Reembolso automático si no se alcanza

### 3. DAO de Votaciones
- Votación de ubicación de entrega
- Votación de proveedor
- 1 voto por participante
- Mayoría simple para aprobar

### 4. Pagos Fiat
- Integración con Yape, Plin, Culqi
- Conversión automática a USDC
- Sin volatilidad (stablecoin)

### 5. Seguridad
- Contratos auditables
- Fondos en escrow
- Timelock para cambios críticos
- Multisig para admin

## 💰 Economía del Sistema

### Fees:
- **Plataforma**: 2% por transacción
- **Gas**: Pagado por Paymaster (incluido en fee)
- **Conversión fiat**: 1% (Culqi/Yape)

### Ejemplo:
```
Compra grupal de S/ 10,000
- Fee plataforma: S/ 200 (2%)
- Fee conversión: S/ 100 (1%)
- Total fees: S/ 300
- Ahorro agricultor: S/ 2,000 (20% descuento grupal)
- Ahorro neto: S/ 1,700
```

## 🔐 Seguridad y Compliance

- KYC ligero (solo para montos > S/ 5,000)
- AML básico
- Cumplimiento con regulaciones peruanas
- Datos encriptados
- Backups automáticos

## 📊 Métricas y Monitoreo

- Transacciones por segundo
- Gas usado
- Tasa de éxito de campañas
- Tiempo promedio de votación
- Satisfacción de usuarios
