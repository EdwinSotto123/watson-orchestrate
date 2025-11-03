# 🌾 AgriPool - Plataforma Cooperativa Agrícola

> Conectando pequeños agricultores peruanos mediante tecnología blockchain e inteligencia artificial

---

## 📋 Tabla de Contenidos

1. [¿Qué es AgriPool?](#qué-es-agripool)
2. [Tecnologías Utilizadas](#tecnologías-utilizadas)
3. [Arquitectura del Sistema](#arquitectura-del-sistema)
4. [Los 12 Agentes de IA](#los-12-agentes-de-ia)
5. [Smart Contracts (Blockchain)](#smart-contracts-blockchain)
6. [Flujos de Usuario](#flujos-de-usuario)
7. [Instalación y Configuración](#instalación-y-configuración)

---

## 🎯 ¿Qué es AgriPool?

AgriPool es una plataforma que permite a pequeños agricultores:

- 🤝 **Comprar en grupo** para obtener descuentos en insumos agrícolas
- 🤖 **Consultar con IA** sobre problemas de cultivos, plagas, riego, etc.
- 🔗 **Transacciones transparentes** mediante blockchain (Polygon)
- 🗳️ **Votar democráticamente** en decisiones de compras grupales
- 📊 **Analizar finanzas** y optimizar inversiones

---

## 🛠️ Tecnologías Utilizadas

### Frontend
```
React 18 + TypeScript
├── Vite (Build tool)
├── Tailwind CSS (Estilos)
├── shadcn/ui (Componentes)
├── React Router (Navegación)
├── Zustand (Estado global)
└── Leaflet (Mapas)
```

### Backend
```
Node.js + Express (API Core)
├── PostgreSQL (Base de datos)
├── Redis (Caché)
└── JWT (Autenticación)

Python + FastAPI (AI Service)
├── Watson Orchestrate (IA)
└── Loguru (Logs)
```

### Blockchain
```
Solidity + Hardhat
├── Polygon Network (Layer 2)
├── ERC-4337 (Account Abstraction)
└── OpenZeppelin (Contratos seguros)
```

### Inteligencia Artificial
```
IBM Watson Orchestrate
├── 12 Agentes Especializados
├── Master Coordinator
└── Watson Discovery (Conocimiento)
```

---

## 🏗️ Arquitectura del Sistema

```
┌─────────────────────────────────────────────────────────────────┐
│                         FRONTEND (React)                        │
│  Dashboard | Mi Chacra (Chat IA) | Compras | Explorar          │
└─────────────────────────────────────────────────────────────────┘
                              ↓ HTTPS
┌─────────────────────────────────────────────────────────────────┐
│                      BACKEND (Node.js)                          │
│  Auth | Farmers | Crops | Campaigns | Products                 │
└─────────────────────────────────────────────────────────────────┘
         ↓                    ↓                    ↓
┌──────────────┐    ┌──────────────┐    ┌──────────────┐
│  PostgreSQL  │    │  AI Service  │    │  Blockchain  │
│  (Datos)     │    │  (Python)    │    │  (Polygon)   │
└──────────────┘    └──────────────┘    └──────────────┘
                            ↓
                  ┌──────────────────┐
                  │ Watson Orchestrate│
                  │   (12 Agentes)   │
                  └──────────────────┘
```

---

## 🤖 Los 12 Agentes de IA

Cada agente está configurado en **Watson Orchestrate** con su propio prompt y especialización.

### 1. 🌱 Crop Analyzer Agent
**¿Qué hace?**
- Analiza el estado de los cultivos
- Identifica etapas de crecimiento
- Recomienda acciones según la etapa

**¿Cuándo se usa?**
- Usuario pregunta: "¿Cómo está mi cultivo de maíz?"
- En la página **Mi Granja** al ver detalles de un cultivo
- Dashboard muestra alertas automáticas

**Tecnología:**
- Watson Orchestrate API
- Contexto: tipo de cultivo, fecha de siembra, ubicación

**Ejemplo:**
```
Usuario: "¿Cómo está mi papa?"
Agente: "Tu cultivo de papa está en etapa vegetativa (45 días). 
         Requiere riego constante y fertilización con nitrógeno."
```

---

### 2. 🐛 Problem Diagnosis Agent
**¿Qué hace?**
- Diagnostica plagas y enfermedades
- Analiza síntomas (hojas amarillas, manchas, etc.)
- Sugiere tratamientos

**¿Cuándo se usa?**
- Usuario reporta problema en **Mi Granja**
- Chat IA: "Mi cultivo tiene hojas amarillas"
- Análisis de imágenes (drag & drop)

**Tecnología:**
- Watson Orchestrate + Watson Visual Recognition
- Procesamiento de imágenes
- Base de conocimiento de plagas peruanas

**Ejemplo:**
```
Usuario: "Mi maíz tiene manchas marrones"
Agente: "Detecté posible roya del maíz. Recomiendo aplicar 
         fungicida a base de azoxistrobina."
```

---

### 3. 🛒 Product Recommendation Agent
**¿Qué hace?**
- Recomienda productos específicos
- Compara precios entre proveedores
- Identifica campañas grupales disponibles

**¿Cuándo se usa?**
- Después de diagnóstico de problema
- Usuario busca en **Explorar**
- Chat IA: "¿Qué fertilizante necesito?"

**Tecnología:**
- Watson Orchestrate
- Integración con base de datos de productos
- Algoritmo de matching

**Ejemplo:**
```
Usuario: "Necesito fertilizante para papa"
Agente: "Recomiendo NPK 20-10-10. Disponible en:
         - AgroSur: S/. 85 (5km)
         - Campaña grupal: S/. 68 (-20%) ✅"
```

---

### 4. 🌍 Soil Analysis Agent
**¿Qué hace?**
- Analiza composición del suelo
- Recomienda mejoras (pH, nutrientes)
- Sugiere cultivos adecuados

**¿Cuándo se usa?**
- Usuario registra análisis de suelo
- Antes de plantar nuevo cultivo
- Chat IA: "¿Qué puedo sembrar en mi terreno?"

**Tecnología:**
- Watson Orchestrate
- Base de datos de tipos de suelo peruanos
- Algoritmos de compatibilidad

**Ejemplo:**
```
Usuario: "Mi suelo tiene pH 5.5"
Agente: "Suelo ácido. Ideal para papa, café, arándanos. 
         Recomiendo aplicar cal agrícola para neutralizar."
```

---

### 5. 💧 Irrigation Optimizer Agent
**¿Qué hace?**
- Calcula necesidades de riego
- Optimiza uso de agua
- Considera clima y etapa del cultivo

**¿Cuándo se usa?**
- Usuario pregunta sobre riego
- Alertas automáticas en Dashboard
- Integración con sensores (futuro)

**Tecnología:**
- Watson Orchestrate
- API de clima (OpenWeather)
- Cálculos de evapotranspiración

**Ejemplo:**
```
Usuario: "¿Cuánto debo regar mi maíz?"
Agente: "En etapa de floración, riega 25mm cada 3 días. 
         Próxima lluvia: mañana (15mm). Espera hasta el jueves."
```

---

### 6. 🌤️ Weather Impact Agent
**¿Qué hace?**
- Analiza impacto del clima en cultivos
- Alerta sobre heladas, sequías, lluvias
- Recomienda acciones preventivas

**¿Cuándo se usa?**
- Dashboard muestra alertas climáticas
- Chat IA: "¿Cómo afecta la lluvia a mi cultivo?"
- Notificaciones push (futuro)

**Tecnología:**
- Watson Orchestrate
- OpenWeather API
- SENAMHI (Servicio Nacional de Meteorología Perú)

**Ejemplo:**
```
Usuario: "¿Viene helada?"
Agente: "⚠️ Alerta: Helada prevista para mañana (-2°C). 
         Cubre tus cultivos con plástico o riega antes del amanecer."
```

---

### 7. 🔄 Crop Rotation Agent
**¿Qué hace?**
- Sugiere rotación de cultivos
- Previene agotamiento del suelo
- Maximiza productividad

**¿Cuándo se usa?**
- Después de cosechar
- Planificación de próxima temporada
- Chat IA: "¿Qué siembro después de papa?"

**Tecnología:**
- Watson Orchestrate
- Base de conocimiento agronómico
- Historial de cultivos del usuario

**Ejemplo:**
```
Usuario: "Acabo de cosechar papa, ¿qué sigue?"
Agente: "Recomiendo sembrar leguminosas (habas o arvejas) 
         para fijar nitrógeno. Después puedes volver a papa."
```

---

### 8. 💰 Financial Analysis Agent
**¿Qué hace?**
- Calcula costos de producción
- Proyecta ganancias
- Analiza ROI de inversiones

**¿Cuándo se usa?**
- Antes de iniciar cultivo
- Dashboard muestra métricas financieras
- Chat IA: "¿Cuánto ganaré con mi maíz?"

**Tecnología:**
- Watson Orchestrate
- Datos de precios de mercado
- Cálculos de costos estándar

**Ejemplo:**
```
Usuario: "¿Cuánto cuesta cultivar 1 hectárea de maíz?"
Agente: "Inversión: S/. 3,500 (semilla, fertilizante, mano de obra)
         Producción estimada: 8 toneladas
         Ingreso: S/. 6,400
         Ganancia: S/. 2,900 (83% ROI)"
```

---

### 9. 🏪 Supplier Finder Agent
**¿Qué hace?**
- Encuentra proveedores cercanos
- Compara precios y calidad
- Verifica disponibilidad de stock

**¿Cuándo se usa?**
- Usuario busca producto específico
- Página **Explorar**
- Chat IA: "¿Dónde compro fertilizante cerca?"

**Tecnología:**
- Watson Orchestrate
- Geolocalización (Leaflet)
- Base de datos de proveedores

**Ejemplo:**
```
Usuario: "¿Dónde compro semilla de papa cerca de Cusco?"
Agente: "Encontré 3 proveedores:
         1. AgroSur (5km) - S/. 120/saco ⭐4.5
         2. Semillas Perú (12km) - S/. 115/saco ⭐4.8
         3. Campaña grupal - S/. 95/saco (-21%) ✅"
```

---

### 10. 📚 Knowledge Management Agent
**¿Qué hace?**
- Responde preguntas educativas
- Proporciona tutoriales
- Comparte mejores prácticas

**¿Cuándo se usa?**
- Usuario pregunta "¿Cómo...?" o "¿Qué es...?"
- Sección de aprendizaje (futuro)
- Chat IA: "¿Cómo se prepara el suelo?"

**Tecnología:**
- Watson Orchestrate
- Watson Discovery (búsqueda de conocimiento)
- Base de datos de artículos agronómicos

**Ejemplo:**
```
Usuario: "¿Cómo se hace compost?"
Agente: "El compost se hace en 4 pasos:
         1. Mezcla residuos verdes (césped) y marrones (hojas secas)
         2. Mantén húmedo pero no empapado
         3. Voltea cada semana
         4. Listo en 2-3 meses"
```

---

### 11. 📈 Market Analysis Agent
**¿Qué hace?**
- Analiza tendencias de mercado
- Predice precios futuros
- Sugiere mejores momentos para vender

**¿Cuándo se usa?**
- Antes de cosechar
- Dashboard muestra tendencias
- Chat IA: "¿Cuándo vendo mi papa?"

**Tecnología:**
- Watson Orchestrate
- APIs de precios de mercado
- Análisis de series temporales

**Ejemplo:**
```
Usuario: "¿Cuándo vendo mi papa?"
Agente: "Precio actual: S/. 0.80/kg
         Tendencia: ↗️ Subiendo
         Recomendación: Espera 2 semanas. Precio proyectado: S/. 0.95/kg"
```

---

### 12. 🎯 Master Coordinator Agent
**¿Qué hace?**
- Coordina respuestas de todos los agentes
- Integra información en respuesta coherente
- Prioriza lo más relevante

**¿Cuándo se usa?**
- **SIEMPRE** - Es el orquestador principal
- Recibe respuestas de otros agentes
- Genera respuesta final al usuario

**Tecnología:**
- Watson Orchestrate
- Lógica de integración
- Priorización inteligente

**Ejemplo:**
```
Usuario: "Mi papa tiene hojas amarillas y necesito productos"

Agentes invocados:
- Crop Analyzer: "Etapa vegetativa, requiere nitrógeno"
- Problem Diagnosis: "Deficiencia de nitrógeno"
- Product Recommendation: "NPK 20-10-10, campaña grupal"

Master Coordinator integra:
"Tu cultivo de papa está en etapa vegetativa y presenta 
deficiencia de nitrógeno (hojas amarillas). Te recomiendo:

1. Aplicar fertilizante NPK 20-10-10
2. Disponible en campaña grupal con 20% descuento (S/. 68)
3. Aplicar 50kg por hectárea
4. Regar después de aplicar

¿Te gustaría unirte a la campaña grupal?"
```

---

## 🔗 Smart Contracts (Blockchain)

AgriPool usa **Solidity** para contratos inteligentes en **Polygon Network**.

### Tecnologías Blockchain

```
Solidity 0.8.20
├── Hardhat (Framework)
├── OpenZeppelin (Contratos seguros)
├── Polygon Mumbai (Testnet)
└── Polygon Mainnet (Producción)
```

### Contratos Principales

#### 1. 🏭 GroupPurchaseFactory.sol
**¿Qué hace?**
- Crea nuevas campañas de compra grupal
- Gestiona registro de campañas
- Emite eventos de creación

**¿Cuándo se usa?**
- Usuario crea campaña en **Compras Grupales**
- Botón "Crear Nueva Campaña"

**Código clave:**
```solidity
function createGroupPurchase(
    string memory productName,
    uint256 targetAmount,
    uint256 pricePerUnit,
    uint256 deadline
) external returns (address) {
    GroupPurchase newCampaign = new GroupPurchase(
        msg.sender,
        productName,
        targetAmount,
        pricePerUnit,
        deadline
    );
    
    campaigns.push(address(newCampaign));
    emit CampaignCreated(address(newCampaign), msg.sender);
    
    return address(newCampaign);
}
```

---

#### 2. 🛒 GroupPurchase.sol
**¿Qué hace?**
- Gestiona una campaña específica
- Recibe participaciones de agricultores
- Ejecuta compra cuando se alcanza meta
- Reembolsa si no se alcanza meta

**¿Cuándo se usa?**
- Usuario se une a campaña
- Votación de proveedores
- Finalización de campaña

**Estados del contrato:**
```solidity
enum CampaignState {
    Active,      // Recibiendo participaciones
    Voting,      // Votando proveedor
    Funded,      // Meta alcanzada
    Completed,   // Compra ejecutada
    Cancelled    // Cancelada (reembolso)
}
```

**Funciones principales:**
```solidity
// Unirse a campaña
function join(uint256 quantity) external payable {
    require(state == CampaignState.Active);
    require(msg.value == quantity * pricePerUnit);
    
    participants[msg.sender] += quantity;
    currentAmount += quantity;
    
    if (currentAmount >= targetAmount) {
        state = CampaignState.Voting;
    }
}

// Votar por proveedor
function vote(address supplier) external {
    require(state == CampaignState.Voting);
    require(participants[msg.sender] > 0);
    
    votes[supplier] += participants[msg.sender];
}

// Ejecutar compra
function executePurchase() external {
    require(state == CampaignState.Voting);
    
    address winningSupplier = getWinningSupplier();
    payable(winningSupplier).transfer(address(this).balance);
    
    state = CampaignState.Completed;
}
```

---

#### 3. 🗳️ AgriPoolDAO.sol
**¿Qué hace?**
- Gestiona gobernanza de la plataforma
- Permite propuestas y votaciones
- Ejecuta decisiones aprobadas

**¿Cuándo se usa?**
- Cambios en la plataforma
- Nuevas funcionalidades
- Ajustes de parámetros

**Ejemplo de propuesta:**
```solidity
struct Proposal {
    string description;
    uint256 votesFor;
    uint256 votesAgainst;
    uint256 deadline;
    bool executed;
    mapping(address => bool) hasVoted;
}

function createProposal(string memory description) external {
    proposals.push(Proposal({
        description: description,
        votesFor: 0,
        votesAgainst: 0,
        deadline: block.timestamp + 7 days,
        executed: false
    }));
}

function vote(uint256 proposalId, bool support) external {
    Proposal storage proposal = proposals[proposalId];
    require(!proposal.hasVoted[msg.sender]);
    
    if (support) {
        proposal.votesFor++;
    } else {
        proposal.votesAgainst++;
    }
    
    proposal.hasVoted[msg.sender] = true;
}
```

---

#### 4. 💳 PaymentGateway.sol
**¿Qué hace?**
- Convierte fiat (PEN) a crypto (USDC)
- Integra con Culqi, Yape, Plin
- Gestiona depósitos y retiros

**¿Cuándo se usa?**
- Usuario deposita dinero
- Pago de campañas
- Retiro de fondos

**Flujo de pago:**
```solidity
function deposit() external payable {
    // 1. Usuario paga en PEN (Culqi/Yape)
    // 2. Backend convierte a USDC
    // 3. USDC depositado en contrato
    
    balances[msg.sender] += msg.value;
    emit Deposit(msg.sender, msg.value);
}

function withdraw(uint256 amount) external {
    require(balances[msg.sender] >= amount);
    
    balances[msg.sender] -= amount;
    payable(msg.sender).transfer(amount);
    
    emit Withdrawal(msg.sender, amount);
}
```

---

#### 5. 👤 SimpleAccount.sol (ERC-4337)
**¿Qué hace?**
- Account Abstraction (billetera inteligente)
- Permite transacciones sin gas
- Recuperación de cuenta

**¿Cuándo se usa?**
- Primer uso de la plataforma
- Usuario no tiene crypto
- Recuperación de contraseña

**Ventajas:**
```solidity
// Usuario no necesita ETH para gas
// Paymaster paga el gas
function execute(
    address dest,
    uint256 value,
    bytes calldata func
) external {
    require(msg.sender == owner || msg.sender == entryPoint);
    
    (bool success,) = dest.call{value: value}(func);
    require(success);
}

// Recuperación social
function recover(address newOwner) external {
    require(guardians[msg.sender]);
    
    recoveryVotes[newOwner]++;
    
    if (recoveryVotes[newOwner] >= requiredGuardians) {
        owner = newOwner;
    }
}
```

---

#### 6. ⛽ Paymaster.sol
**¿Qué hace?**
- Paga gas por los usuarios
- Subsidia transacciones
- Mejora UX (sin crypto)

**¿Cuándo se usa?**
- Todas las transacciones de usuarios nuevos
- Primeras 10 transacciones gratis
- Usuarios sin MATIC

**Lógica:**
```solidity
function validatePaymasterUserOp(
    UserOperation calldata userOp
) external returns (bytes memory context) {
    // Verificar si usuario califica para gas gratis
    if (freeTransactions[userOp.sender] < 10) {
        freeTransactions[userOp.sender]++;
        return abi.encode(userOp.sender);
    }
    
    revert("User must pay gas");
}
```

---

## 🔄 Flujos de Usuario

### Flujo 1: Consulta con IA

```
1. Usuario abre "Mi Chacra" (Chat IA)
   ↓
2. Escribe: "Mi papa tiene hojas amarillas"
   ↓
3. Frontend envía a Backend (FastAPI)
   ↓
4. WatsonOrchestrator determina agentes:
   - Crop Analyzer
   - Problem Diagnosis
   - Product Recommendation
   ↓
5. Invoca agentes en Watson Orchestrate
   ↓
6. Cada agente responde según su especialización
   ↓
7. Master Coordinator integra respuestas
   ↓
8. Usuario recibe respuesta completa con:
   - Diagnóstico
   - Recomendación de producto
   - Campaña grupal disponible
```

---

### Flujo 2: Crear Campaña Grupal

```
1. Usuario va a "Compras Grupales"
   ↓
2. Clic en "Crear Nueva Campaña"
   ↓
3. Llena formulario:
   - Producto: Fertilizante NPK
   - Cantidad: 100 sacos
   - Precio: S/. 85/saco
   - Fecha límite: 15 días
   ↓
4. Frontend envía a Backend
   ↓
5. Backend llama a Blockchain Service
   ↓
6. Blockchain Service invoca GroupPurchaseFactory.sol
   ↓
7. Smart contract crea nueva campaña
   ↓
8. Evento emitido: CampaignCreated
   ↓
9. Backend guarda en PostgreSQL
   ↓
10. Usuario ve campaña publicada
```

---

### Flujo 3: Unirse a Campaña

```
1. Usuario ve campaña en "Compras Grupales"
   ↓
2. Clic en "Unirme"
   ↓
3. Selecciona cantidad: 5 sacos
   ↓
4. Paga con Yape/Culqi (S/. 425)
   ↓
5. PaymentGateway convierte a USDC
   ↓
6. Blockchain Service invoca GroupPurchase.join()
   ↓
7. Smart contract registra participación
   ↓
8. Si se alcanza meta → Estado: Voting
   ↓
9. Notificación a todos los participantes
   ↓
10. Votación de proveedor
```

---

### Flujo 4: Votación y Compra

```
1. Campaña alcanza meta
   ↓
2. Estado cambia a "Voting"
   ↓
3. Participantes votan por proveedor:
   - AgroSur: 60 votos
   - Semillas Perú: 40 votos
   ↓
4. Después de 48 horas, se cierra votación
   ↓
5. Smart contract calcula ganador: AgroSur
   ↓
6. Ejecuta compra: GroupPurchase.executePurchase()
   ↓
7. Fondos transferidos a AgroSur
   ↓
8. Estado: Completed
   ↓
9. Proveedor entrega productos
   ↓
10. Participantes confirman recepción
```

---

## 📦 Instalación y Configuración

### Requisitos Previos

```bash
Node.js >= 18
Python >= 3.10
PostgreSQL >= 14
Redis >= 7
```

### 1. Clonar Repositorio

```bash
git clone https://github.com/tu-usuario/agripool.git
cd agripool
```

### 2. Configurar Frontend

```bash
cd frontend
npm install
cp .env.example .env
# Editar .env con tus variables
npm run dev
```

### 3. Configurar Backend (Node.js)

```bash
cd backend
npm install
cp .env.example .env
# Editar .env con credenciales
npm run dev
```

### 4. Configurar AI Service (Python)

```bash
cd backend/ai-service
pip install -r requirements.txt
cp .env.example .env

# Obtener IDs de agentes
python list_agents.py

# Editar .env con los IDs
# Probar conexión
python test_orchestrate_connection.py

# Ejecutar servidor
python main.py
```

### 5. Configurar Blockchain

```bash
cd backend
npm install

# Compilar contratos
npx hardhat compile

# Desplegar en testnet
npx hardhat run scripts/deploy.js --network mumbai

# Copiar direcciones de contratos a .env
```

### 6. Inicializar Base de Datos

```bash
cd backend
npm run db:migrate
npm run db:seed
```

---

## 🔑 Variables de Entorno

### Frontend (.env)
```bash
VITE_API_URL=http://localhost:3000
VITE_AI_SERVICE_URL=http://localhost:8000
VITE_BLOCKCHAIN_RPC=https://rpc-mumbai.maticvigil.com
```

### Backend (.env)
```bash
DATABASE_URL=postgresql://user:pass@localhost:5432/agripool
REDIS_URL=redis://localhost:6379
JWT_SECRET=tu_secret_key
POLYGON_RPC_URL=https://rpc-mumbai.maticvigil.com
PRIVATE_KEY=tu_private_key
```

### AI Service (.env)
```bash
IBM_CLOUD_API_KEY=tu_api_key
WATSON_ORCHESTRATE_INSTANCE_ID=tu_instance_id
AGENT_CROP_ANALYZER_ID=...
AGENT_PROBLEM_DIAGNOSIS_ID=...
# ... (12 agentes)
```

---

## 📚 Documentación Adicional

- **Frontend**: `src/README.md`
- **Backend**: `backend/README.md`
- **AI Service**: `backend/ai-service/README_SIMPLE.md`
- **Smart Contracts**: `backend/contracts/README.md`
- **Guía Watson Orchestrate**: `backend/ai-service/GUIA_RAPIDA_WATSON_ORCHESTRATE.md`

---

## 🎬 Funcionalidad de Demo (MVP)

Para facilitar las demostraciones, hemos implementado análisis de IA hardcodeados que se activan automáticamente al subir imágenes.

### ⚡ Experiencia Realista

Cuando subes una foto, verás una animación de "IA Analizando" con:
- 🤖 Indicador visual de progreso (0-100%)
- 📊 Mensajes dinámicos según la etapa de análisis
- ⏱️ Duración realista de 2-3 segundos
- ✨ Animaciones fluidas y profesionales

### 🐛 Análisis de Plagas (Mariquita)

**¿Cómo funciona?**
Cuando reportas un problema de tipo "Plagas" y subes una foto, la IA automáticamente detecta:

**Resultado Hardcodeado:**
```
🤖 Diagnóstico: Pulgones (Aphidoidea)
📊 Confianza: 92%
⏰ Tiempo para actuar: 48-72 horas

Síntomas Identificados:
• Hojas enrolladas o deformadas
• Presencia de melaza pegajosa
• Hormigas cerca de las plantas
• Crecimiento lento de la planta

Tratamientos Recomendados:
1. Orgánico: Jabón potásico (85% efectivo)
2. Biológico: Mariquitas depredadoras (90% efectivo)
3. Químico: Imidacloprid (95% efectivo)

Productos Disponibles:
• Jabón Potásico Ecológico 1L - S/. 25.00
• Mariquitas Vivas (100 unidades) - S/. 45.00
• Imidacloprid 35% SC - 250ml - S/. 38.00
```

**Cómo probarlo:**
1. Ve a **Mi Chacra** → **Mis Problemas**
2. Clic en "Reportar Problema"
3. Selecciona tipo: **🐛 Plagas**
4. Sube cualquier foto
5. Completa el formulario
6. ¡Verás el análisis completo de IA!

---

### 🗺️ Análisis de Suelo (Arenoso)

**¿Cómo funciona?**
Cuando registras un terreno y subes una foto del suelo, la IA automáticamente analiza:

**Resultado Hardcodeado:**
```
🤖 Análisis: Suelo Arenoso
📊 Confianza: 94%

Características:
• Textura: Gruesa, granos visibles
• Drenaje: Excelente - drena muy rápido
• Retención: Baja retención de agua y nutrientes
• Trabajabilidad: Fácil de trabajar

Ventajas:
✅ Fácil de labrar y trabajar
✅ Buen drenaje, no se encharca
✅ Se calienta rápido en primavera
✅ Buena aireación para raíces

Desventajas:
⚠️ Baja retención de agua
⚠️ Baja retención de nutrientes
⚠️ Requiere riego frecuente
⚠️ Necesita más fertilización

Cultivos Recomendados:
🥕 Zanahoria - Excelente
🥔 Papa - Buena
🌿 Espárrago - Excelente
🍉 Sandía - Buena
🧅 Cebolla - Buena

Mejoras Recomendadas:
1. Incorporar materia orgánica (3-5 ton/ha)
2. Mulching o acolchado
3. Riego por goteo
4. Fertilización frecuente

Productos Disponibles:
• Compost Premium - Saco 50kg - S/. 30.00
• Kit Riego por Goteo 1 hectárea - S/. 850.00
• Fertilizante NPK 20-20-20 - 25kg - S/. 75.00
```

**Cómo probarlo:**
1. Ve a **Mi Chacra** → **Mis Terrenos**
2. Clic en "+ Agregar"
3. Llena el formulario básico
4. En "Tipo de Suelo", clic en "❓ ¿No sabes qué tipo es?"
5. Clic en "📝 Prefiero describir mi suelo"
6. Sube una foto del suelo
7. ¡Verás el análisis completo de IA!

---

### 🦠 Análisis de Enfermedades

**Resultado Hardcodeado:**
```
🤖 Diagnóstico: Tizón Tardío (Phytophthora infestans)
📊 Confianza: 88%
⏰ Tiempo para actuar: Inmediato - 24 horas máximo

Síntomas:
• Manchas oscuras en hojas y tallos
• Moho blanco en el envés de las hojas
• Pudrición de tubérculos
• Olor desagradable

Tratamientos:
1. Mancozeb 80% WP (80% efectivo)
2. Metalaxil + Mancozeb (85% efectivo)
3. Eliminación de plantas infectadas (70% efectivo)

💰 Daño estimado: 50-100% si no se controla
```

**Cómo probarlo:**
1. Reporta problema tipo **🦠 Enfermedades**
2. Sube foto
3. ¡Análisis automático!

---

### 🌿 Análisis de Deficiencias Nutricionales

**Resultado Hardcodeado:**
```
🤖 Diagnóstico: Deficiencia de Nitrógeno
📊 Confianza: 90%

Síntomas:
• Hojas viejas amarillentas
• Crecimiento lento y raquítico
• Tallos delgados y débiles
• Menor producción de frutos

Tratamientos:
1. Urea 46% (95% efectivo)
2. Compost o Humus (75% efectivo)
3. Fertilizante foliar nitrogenado (80% efectivo)

Productos:
• Urea 46% - Saco 50kg - S/. 95.00
• Humus de Lombriz - Saco 50kg - S/. 35.00
• Nitrofoska Foliar - 1L - S/. 28.00
```

**Cómo probarlo:**
1. Reporta problema tipo **🌿 Falta de Nutrientes**
2. Sube foto
3. ¡Análisis automático!

---

### 📝 Notas Técnicas

**Implementación:**
- Los análisis están hardcodeados en `src/components/AddProblemForm.tsx`
- El análisis de suelo está en `src/components/FarmResourceForms.tsx`
- La visualización está en `src/pages/MyFarm.tsx`

**Para producción:**
- Estos análisis serán reemplazados por llamadas reales a Watson Visual Recognition
- Se integrará con la base de datos de plagas y enfermedades
- Se conectará con el sistema de recomendación de productos real

**Ventajas del hardcodeo para demo:**
- ✅ Respuesta instantánea (sin latencia de API)
- ✅ Resultados consistentes y predecibles
- ✅ No requiere configuración de Watson
- ✅ Perfecto para presentaciones y demos

---

## 🤝 Contribuir

1. Fork el proyecto
2. Crea tu rama (`git checkout -b feature/AmazingFeature`)
3. Commit tus cambios (`git commit -m 'Add AmazingFeature'`)
4. Push a la rama (`git push origin feature/AmazingFeature`)
5. Abre un Pull Request

---

## 📄 Licencia

Este proyecto está bajo la Licencia MIT - ver el archivo [LICENSE](LICENSE) para más detalles.

---

## 👥 Equipo

- **Desarrollo**: Equipo AgriPool
- **IA**: IBM Watson Orchestrate
- **Blockchain**: Polygon Network
- **Soporte**: [support@agripool.pe](mailto:support@agripool.pe)

---

## 🌟 Agradecimientos

- IBM Watson por la plataforma de IA
- Polygon por la infraestructura blockchain
- OpenZeppelin por contratos seguros
- Comunidad de agricultores peruanos

---

**Hecho con ❤️ para los agricultores del Perú** 🇵🇪
