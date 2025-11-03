"""
Chat API - Endpoint principal para el chat de IA
Conecta con el master-coordinator-agent
"""

from fastapi import APIRouter, HTTPException, Depends, Request
from pydantic import BaseModel, Field
from typing import Optional, Dict, List
from loguru import logger

from app.services.watson_orchestrator import WatsonOrchestrator


router = APIRouter()


class ChatMessage(BaseModel):
    """Modelo de mensaje de chat"""
    message: str = Field(..., min_length=1, max_length=2000, description="Mensaje del usuario")
    farmer_id: str = Field(..., description="ID del agricultor")
    context: Optional[Dict] = Field(default=None, description="Contexto adicional")
    session_id: Optional[str] = Field(default=None, description="ID de sesión")


class ChatResponse(BaseModel):
    """Modelo de respuesta de chat"""
    response: str
    intent: str
    agents_invoked: List[str]
    recommendations: Optional[List[Dict]] = None
    products: Optional[List[Dict]] = None
    urgent: bool = False
    session_id: str


def get_orchestrator(request: Request) -> WatsonOrchestrator:
    """Dependency para obtener el orchestrator"""
    return request.app.state.orchestrator


@router.post("/message", response_model=ChatResponse)
async def send_message(
    chat_message: ChatMessage,
    orchestrator: WatsonOrchestrator = Depends(get_orchestrator)
):
    """
    Enviar mensaje al chat de IA
    
    Este endpoint conecta con el master-coordinator-agent que:
    1. Clasifica la intención del mensaje
    2. Determina qué agentes especializados invocar
    3. Coordina las respuestas de múltiples agentes
    4. Retorna una respuesta integrada y útil
    
    Ejemplo de uso:
    ```json
    {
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
                "lng": -77.0428,
                "region": "Lima"
            }
        }
    }
    ```
    """
    try:
        logger.info(f"📨 Nuevo mensaje de chat de farmer {chat_message.farmer_id}")
        
        # Procesar mensaje con el master-coordinator-agent
        result = await orchestrator.process_message(
            message=chat_message.message,
            farmer_id=chat_message.farmer_id,
            context=chat_message.context
        )
        
        # Extraer información relevante
        response_text = result.get('response', '')
        intent = result.get('intent', 'general_inquiry')
        agents_invoked = result.get('agents_invoked', [])
        agent_responses = result.get('agent_responses', {})
        
        # Extraer recomendaciones y productos
        recommendations = []
        products = []
        urgent = False
        
        for agent_name, agent_response in agent_responses.items():
            if isinstance(agent_response, dict):
                # Extraer productos recomendados
                if 'recommended_products' in agent_response:
                    products.extend(agent_response['recommended_products'])
                
                # Verificar si es urgente
                if agent_response.get('urgent'):
                    urgent = True
                
                # Extraer recomendaciones
                if 'recommendations' in agent_response:
                    recommendations.extend(agent_response['recommendations'])
        
        # Generar o usar session_id
        session_id = chat_message.session_id or f"session_{chat_message.farmer_id}_{int(__import__('time').time())}"
        
        return ChatResponse(
            response=response_text,
            intent=intent,
            agents_invoked=agents_invoked,
            recommendations=recommendations if recommendations else None,
            products=products if products else None,
            urgent=urgent,
            session_id=session_id
        )
        
    except Exception as e:
        logger.error(f"❌ Error procesando mensaje: {str(e)}")
        raise HTTPException(status_code=500, detail=str(e))


@router.get("/history/{farmer_id}")
async def get_chat_history(
    farmer_id: str,
    limit: int = 50
):
    """
    Obtener historial de chat del agricultor
    
    Args:
        farmer_id: ID del agricultor
        limit: Número máximo de mensajes a retornar
    """
    try:
        # TODO: Implementar consulta a base de datos
        # Por ahora retornar lista vacía
        return {
            "farmer_id": farmer_id,
            "messages": [],
            "total": 0
        }
        
    except Exception as e:
        logger.error(f"Error obteniendo historial: {str(e)}")
        raise HTTPException(status_code=500, detail=str(e))


@router.delete("/history/{farmer_id}")
async def clear_chat_history(farmer_id: str):
    """Limpiar historial de chat del agricultor"""
    try:
        # TODO: Implementar eliminación en base de datos
        return {
            "message": "Historial eliminado exitosamente",
            "farmer_id": farmer_id
        }
        
    except Exception as e:
        logger.error(f"Error eliminando historial: {str(e)}")
        raise HTTPException(status_code=500, detail=str(e))


@router.post("/feedback")
async def submit_feedback(
    session_id: str,
    rating: int = Field(..., ge=1, le=5),
    comment: Optional[str] = None
):
    """
    Enviar feedback sobre una respuesta del chat
    
    Args:
        session_id: ID de la sesión
        rating: Calificación de 1 a 5
        comment: Comentario opcional
    """
    try:
        # TODO: Guardar feedback en base de datos
        logger.info(f"Feedback recibido para sesión {session_id}: {rating}/5")
        
        return {
            "message": "Gracias por tu feedback",
            "session_id": session_id,
            "rating": rating
        }
        
    except Exception as e:
        logger.error(f"Error guardando feedback: {str(e)}")
        raise HTTPException(status_code=500, detail=str(e))


@router.get("/suggestions/{farmer_id}")
async def get_suggestions(
    farmer_id: str,
    orchestrator: WatsonOrchestrator = Depends(get_orchestrator)
):
    """
    Obtener sugerencias proactivas para el agricultor
    basadas en sus cultivos, clima y problemas activos
    """
    try:
        # TODO: Implementar lógica de sugerencias proactivas
        # Por ahora retornar sugerencias de ejemplo
        
        return {
            "suggestions": [
                {
                    "type": "weather_alert",
                    "message": "⚠️ Se esperan lluvias intensas esta semana. Considera aplicar fungicida preventivo.",
                    "priority": "high"
                },
                {
                    "type": "crop_stage",
                    "message": "Tu cultivo de papa está entrando en floración. Es momento de aplicar fertilizante potásico.",
                    "priority": "medium"
                },
                {
                    "type": "group_campaign",
                    "message": "Hay una compra grupal activa de fertilizante NPK con 20% de descuento. ¡Únete ahora!",
                    "priority": "low"
                }
            ]
        }
        
    except Exception as e:
        logger.error(f"Error obteniendo sugerencias: {str(e)}")
        raise HTTPException(status_code=500, detail=str(e))
