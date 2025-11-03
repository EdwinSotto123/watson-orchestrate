"""
Agents API - Endpoints para gestionar agentes
"""

from fastapi import APIRouter, HTTPException, Depends, Request
from pydantic import BaseModel
from typing import Dict, Any
from loguru import logger

from app.services.watson_orchestrator import WatsonOrchestrator


router = APIRouter()


def get_orchestrator(request: Request) -> WatsonOrchestrator:
    """Dependency para obtener el orchestrator"""
    return request.app.state.orchestrator


@router.get("/status")
async def get_agents_status(
    orchestrator: WatsonOrchestrator = Depends(get_orchestrator)
):
    """
    Obtener estado de todos los agentes
    
    Retorna el estado de cada uno de los 11 agentes especializados
    """
    try:
        status = await orchestrator.get_agent_status()
        
        return {
            "total_agents": len(status),
            "agents": status,
            "orchestrator_initialized": orchestrator.initialized
        }
        
    except Exception as e:
        logger.error(f"Error obteniendo estado de agentes: {str(e)}")
        raise HTTPException(status_code=500, detail=str(e))


@router.get("/list")
async def list_agents():
    """
    Listar todos los agentes disponibles con sus descripciones
    """
    agents = {
        "crop-analyzer": {
            "name": "Crop Analyzer Agent",
            "description": "Analiza cultivos y proporciona recomendaciones de fertilización",
            "capabilities": ["fertilization", "yield_prediction", "growth_stage_alerts"]
        },
        "problem-diagnosis": {
            "name": "Problem Diagnosis Agent",
            "description": "Diagnostica plagas, enfermedades y problemas de nutrientes",
            "capabilities": ["pest_detection", "disease_diagnosis", "image_analysis"]
        },
        "product-recommendation": {
            "name": "Product Recommendation Agent",
            "description": "Recomienda productos del marketplace",
            "capabilities": ["product_search", "price_comparison", "group_campaigns"]
        },
        "soil-analysis": {
            "name": "Soil Analysis Agent",
            "description": "Analiza tipo de suelo y recomienda cultivos",
            "capabilities": ["soil_classification", "crop_recommendation", "soil_improvement"]
        },
        "irrigation-optimizer": {
            "name": "Irrigation Optimizer Agent",
            "description": "Optimiza el uso de agua y calendario de riego",
            "capabilities": ["irrigation_schedule", "water_savings", "stress_alerts"]
        },
        "weather-impact": {
            "name": "Weather Impact Agent",
            "description": "Analiza impacto del clima en cultivos",
            "capabilities": ["weather_forecast", "risk_alerts", "optimal_windows"]
        },
        "crop-rotation": {
            "name": "Crop Rotation Agent",
            "description": "Recomienda rotación de cultivos",
            "capabilities": ["rotation_plan", "soil_improvement", "pest_control"]
        },
        "financial-analysis": {
            "name": "Financial Analysis Agent",
            "description": "Analiza rentabilidad y optimiza costos",
            "capabilities": ["profitability_analysis", "roi_calculation", "cost_optimization"]
        },
        "supplier-finder": {
            "name": "Supplier Finder Agent",
            "description": "Busca y compara proveedores",
            "capabilities": ["supplier_search", "price_comparison", "delivery_time"]
        },
        "knowledge-management": {
            "name": "Knowledge Management Agent",
            "description": "Gestiona y recomienda conocimientos",
            "capabilities": ["training_recommendation", "expert_connection", "learning_path"]
        }
    }
    
    return {
        "total_agents": len(agents),
        "agents": agents
    }


class AgentInvokeRequest(BaseModel):
    """Request para invocar un agente específico"""
    message: str
    context: Dict[str, Any]


@router.post("/{agent_name}/invoke")
async def invoke_agent(
    agent_name: str,
    request: AgentInvokeRequest,
    orchestrator: WatsonOrchestrator = Depends(get_orchestrator)
):
    """
    Invocar un agente específico directamente
    
    Útil para testing o cuando se necesita la respuesta de un solo agente
    """
    try:
        if agent_name not in orchestrator.agents:
            raise HTTPException(
                status_code=404,
                detail=f"Agente '{agent_name}' no encontrado"
            )
        
        agent = orchestrator.agents[agent_name]
        result = await agent.process(request.message, request.context)
        
        return {
            "agent": agent_name,
            "result": result
        }
        
    except HTTPException:
        raise
    except Exception as e:
        logger.error(f"Error invocando agente {agent_name}: {str(e)}")
        raise HTTPException(status_code=500, detail=str(e))
