# AgriPool AI Service

Servicio de IA con 11 agentes especializados usando **IBM Watson Orchestrate** para asistir a agricultores peruanos.

## 🤖 Agentes Especializados

### 1. Master Coordinator Agent
**Conectado al chat de "Mi Chacra"**
- Clasifica intenciones del usuario
- Determina qué agentes invocar
- Coordina respuestas de múltiples agentes
- Retorna respuesta integrada

### 2-11. Agentes Especializados
1. **Crop Analyzer** - Análisis de cultivos y recomendaciones
2. **Problem Diagnosis** - Diagnóstico de plagas y enfermedades
3. **Product Recommendation** - Recomendación de productos
4. **Soil Analysis** - Análisis de suelo
5. **Irrigation Optimizer** - Optimización de riego
6. **Weather Impact** - Análisis climático
7. **Crop Rotation** - Rotación de cultivos
8. **Financial Analysis** - Análisis financiero
9. **Supplier Finder** - Búsqueda de proveedores
10. **Knowledge Management** - Gestión de conocimiento

## 🚀 Instalación

### Requisitos
- Python 3.10+
- PostgreSQL 15+
- Redis 7+
- Cuenta IBM Cloud con **Watson Orchestrate**
- Watson Assistant, Watson Discovery, Watson Visual Recognition

### Paso 1: Instalar dependencias

```bash
cd backend/ai-service
python -m venv venv
source venv/bin/activate  # En Windows: venv\Scripts\activate
pip install -r requirements.txt
```

### Paso 2: Configurar variables de entorno

```bash
cp .env.example .env
# Editar .env con tus credenciales de IBM Watson
```

### Paso 3: Iniciar el servicio

```bash
# Desarrollo
python main.py

# Producción
uvicorn main:app --host 0.0.0.0 --port 8000 --workers 4
```

## 📡 API Endpoints

### Chat (Master Coordinator)

#### POST /api/chat/message
Enviar mensaje al chat de IA

```bash
curl -X POST http://localhost:8000/api/chat/message \
  -H "Content-Type: application/json" \
  -d '{
    "message": "Mi papa tiene manchas marrones en las hojas",
    "farmer_id": "farmer_123",
    "context": {
      "crops": [
        {
          "name": "Papa",
          "variety": "Canchán",
          "stage": "Floración",
          "area": 2.5
        }
      ],
      "location": {
        "lat": -12.0464,
        "lng": -77.0428
      }
    }
  }'
```

**Respuesta:**
```json
{
  "response": "Basándome en los síntomas que describes, tu cultivo de papa podría estar afectado por tizón tardío (Phytophthora infestans)...",
  "intent": "crop_problem",
  "agents_invoked": ["problem-diagnosis", "product-recommendation"],
  "recommendations": [...],
  "products": [...],
  "urgent": true,
  "session_id": "session_farmer_123_1234567890"
}
```

#### GET /api/chat/history/{farmer_id}
Obtener historial de chat

#### GET /api/chat/suggestions/{farmer_id}
Obtener sugerencias proactivas

#### POST /api/chat/feedback
Enviar feedback sobre respuesta

### Agentes

#### GET /api/agents/status
Ver estado de todos los agentes

#### POST /api/agents/{agent_name}/invoke
Invocar un agente específico directamente

### Análisis

#### POST /api/analysis/image
Analizar imagen de cultivo

#### POST /api/analysis/crop
Análisis completo de cultivo

## 🔧 Configuración de IBM Watson

### 1. Crear servicios en IBM Cloud

```bash
# Watson Orchestrate
ibmcloud resource service-instance-create agripool-orchestrate \
  watson-orchestrate standard us-south

# Watson Assistant
ibmcloud resource service-instance-create agripool-assistant \
  conversation standard us-south

# Watson Discovery
ibmcloud resource service-instance-create agripool-discovery \
  discovery plus us-south

# Watson Visual Recognition
ibmcloud resource service-instance-create agripool-vision \
  watson-vision-combined standard us-south
```

### 2. Obtener credenciales

```bash
# API Keys
ibmcloud resource service-key-create agripool-assistant-key \
  Manager --instance-name agripool-assistant

# Copiar API key y URL al .env
```

### 3. Subir documentos a Watson Discovery

```bash
# Usar el script de carga
python scripts/upload_knowledge_base.py
```

## 🏗️ Arquitectura

```
┌─────────────────────────────────────────────┐
│         Frontend (React)                    │
│         Página "Mi Chacra" - Chat           │
└─────────────────────────────────────────────┘
                    ↓ HTTP/WebSocket
┌─────────────────────────────────────────────┐
│         FastAPI Server                      │
│         /api/chat/message                   │
└─────────────────────────────────────────────┘
                    ↓
┌─────────────────────────────────────────────┐
│      Master Coordinator Agent               │
│      (Watson Orchestrator)                  │
│                                             │
│  1. Clasifica intención                    │
│  2. Determina agentes a invocar            │
│  3. Coordina respuestas                    │
└─────────────────────────────────────────────┘
                    ↓
    ┌───────────────┴───────────────┐
    ↓               ↓               ↓
┌─────────┐   ┌─────────┐   ┌─────────┐
│ Crop    │   │ Problem │   │ Product │
│Analyzer │   │Diagnosis│   │  Recom  │
└─────────┘   └─────────┘   └─────────┘
    ↓               ↓               ↓
┌─────────────────────────────────────────────┐
│         IBM watsonx.ai                      │
│         - Granite Model                     │
│         - Watson Discovery                  │
│         - Watson Assistant                  │
└─────────────────────────────────────────────┘
```

## 📊 Flujo de Procesamiento

1. **Usuario envía mensaje** en el chat de "Mi Chacra"
2. **Frontend** llama a `/api/chat/message`
3. **Master Coordinator** recibe el mensaje
4. **Watson Assistant** clasifica la intención
5. **Orchestrator** determina qué agentes invocar
6. **Agentes especializados** procesan en paralelo:
   - Consultan Watson Discovery (knowledge base)
   - Llaman APIs externas (clima, precios)
   - Generan respuestas con watsonx.ai
7. **Master Coordinator** integra todas las respuestas
8. **Respuesta final** se envía al usuario

## 🧪 Testing

```bash
# Tests unitarios
pytest tests/unit/

# Tests de integración
pytest tests/integration/

# Test de un agente específico
pytest tests/unit/test_crop_analyzer.py -v

# Test del orchestrator
pytest tests/integration/test_orchestrator.py -v
```

## 📈 Monitoreo

### Métricas disponibles

- Tiempo de respuesta por agente
- Tasa de éxito/error
- Intenciones más comunes
- Agentes más invocados
- Satisfacción del usuario (feedback)

### Logs

```bash
# Ver logs en tiempo real
tail -f logs/agripool_ai_*.log

# Buscar errores
grep "ERROR" logs/agripool_ai_*.log
```

## 🔐 Seguridad

- API Key requerida para todos los endpoints
- Rate limiting: 60 req/min por usuario
- Validación de inputs con Pydantic
- Sanitización de respuestas
- Logs de auditoría

## 🚀 Deployment

### Docker

```bash
# Build
docker build -t agripool-ai-service .

# Run
docker run -p 8000:8000 \
  --env-file .env \
  agripool-ai-service
```

### Kubernetes

```bash
kubectl apply -f k8s/deployment.yaml
kubectl apply -f k8s/service.yaml
```

## 📝 Ejemplos de Uso

### Ejemplo 1: Diagnóstico de problema

```python
import requests

response = requests.post(
    "http://localhost:8000/api/chat/message",
    json={
        "message": "Mis plantas de papa tienen hojas amarillas",
        "farmer_id": "farmer_123",
        "context": {
            "crops": [{"name": "Papa", "stage": "Vegetativo"}]
        }
    }
)

print(response.json()["response"])
```

### Ejemplo 2: Recomendación de productos

```python
response = requests.post(
    "http://localhost:8000/api/chat/message",
    json={
        "message": "Necesito fertilizante para mi maíz",
        "farmer_id": "farmer_123",
        "context": {
            "crops": [{"name": "Maíz", "area": 3.0}]
        }
    }
)

products = response.json()["products"]
for product in products:
    print(f"{product['name']}: S/ {product['price']}")
```

## 🤝 Contribuir

1. Fork el repositorio
2. Crear branch (`git checkout -b feature/nueva-funcionalidad`)
3. Commit cambios (`git commit -am 'Agregar nueva funcionalidad'`)
4. Push al branch (`git push origin feature/nueva-funcionalidad`)
5. Crear Pull Request

## 📄 Licencia

MIT License - Ver LICENSE file

## 📞 Soporte

- Email: dev@agripool.com
- Discord: https://discord.gg/agripool
- Documentación: https://docs.agripool.com/ai-service

---

**Última actualización**: Noviembre 2024
**Versión**: 1.0.0
