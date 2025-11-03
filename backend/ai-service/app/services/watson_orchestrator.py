"""
Watson Orchestrator - Coordina los agentes de Watson Orchestrate
"""

from typing import Dict, List, Optional, Any
import asyncio
from loguru import logger

from app.services.watson_orchestrate_connector import orchestrate_connector


class WatsonOrchestrator:
    """
    Orquestador que coordina los 12 agentes de Watson Orchestrate.
    Los agentes ya tienen sus prompts configurados en la consola.
    """
    
    def __init__(self):
        self.initialized = False
        self.connector = orchestrate_connector
        
    async def initialize(self):
        """Inicializar y verificar conexión"""
        try:
            logger.info("Inicializando Watson Orchestrator...")
            test_result = self.connector.test_connection()
            
            if test_result.get("status") == "success":
                self.initialized = True
                logger.info(f"✅ Inicializado con {test_result.get('agents_available')} agentes")
            else:
                raise Exception(f"Error: {test_result.get('message')}")
        except Exception as e:
            logger.error(f"❌ Error inicializando: {str(e)}")
            raise
    
    async def process_message(
        self,
        message: str,
        farmer_id: str,
        context: Optional[Dict] = None
    ) -> Dict[str, Any]:
        """
        Procesar mensaje usando Watson Orchestrate.
        Los agentes determinan automáticamente qué hacer según sus prompts.
        """
        if not self.initialized:
            raise RuntimeError("Orchestrator no inicializado")
        
        try:
            logger.info(f"📨 Procesando: {message[:50]}...")
            
            # Preparar contexto
            farmer_context = {
                "farmer_id": farmer_id,
                **(context or {})
            }
            
            # Determinar agentes necesarios
            agents_to_invoke = self._determine_agents(message)
            logger.info(f"🤖 Agentes: {agents_to_invoke}")
            
            # Invocar agentes
            agent_responses = await self._invoke_agents(agents_to_invoke, message, farmer_context)
            
            # Coordinar con master
            final_response = await self._coordinate_with_master(message, agent_responses, farmer_context)
            
            logger.info("✅ Procesado exitosamente")
            return final_response
            
        except Exception as e:
            logger.error(f"❌ Error: {str(e)}")
            raise
    
    def _determine_agents(self, message: str) -> List[str]:
        """Determinar agentes necesarios según palabras clave"""
        msg = message.lower()
        agents = []
        
        if any(w in msg for w in ["cultivo", "planta", "siembra", "cosecha"]):
            agents.append("crop-analyzer")
        if any(w in msg for w in ["problema", "plaga", "enfermedad", "amarillo", "manchas"]):
            agents.append("problem-diagnosis")
        if any(w in msg for w in ["producto", "comprar", "insumo", "fertilizante"]):
            agents.append("product-recommendation")
        if any(w in msg for w in ["suelo", "tierra", "ph"]):
            agents.append("soil-analysis")
        if any(w in msg for w in ["riego", "agua"]):
            agents.append("irrigation-optimizer")
        if any(w in msg for w in ["clima", "lluvia", "temperatura"]):
            agents.append("weather-impact")
        if any(w in msg for w in ["rotación", "siguiente cultivo"]):
            agents.append("crop-rotation")
        if any(w in msg for w in ["costo", "precio", "ganancia", "ahorro"]):
            agents.append("financial-analysis")
        if any(w in msg for w in ["proveedor", "tienda", "dónde comprar"]):
            agents.append("supplier-finder")
        if any(w in msg for w in ["cómo", "qué es", "aprender"]):
            agents.append("knowledge-management")
        if any(w in msg for w in ["mercado", "vender", "demanda"]):
            agents.append("market-analysis")
        
        return agents if agents else ["crop-analyzer"]
    
    async def _invoke_agents(
        self,
        agent_names: List[str],
        message: str,
        context: Dict
    ) -> Dict[str, Any]:
        """Invocar agentes"""
        loop = asyncio.get_event_loop()
        return await loop.run_in_executor(
            None,
            self.connector.invoke_multiple_agents,
            agent_names,
            message,
            context
        )
    
    async def _coordinate_with_master(
        self,
        message: str,
        agent_responses: Dict[str, Any],
        context: Dict
    ) -> Dict[str, Any]:
        """Coordinar con Master Coordinator"""
        loop = asyncio.get_event_loop()
        coordinator_response = await loop.run_in_executor(
            None,
            self.connector.invoke_master_coordinator,
            message,
            agent_responses,
            context
        )
        
        return {
            "response": coordinator_response.get("response", ""),
            "agents_invoked": list(agent_responses.keys()),
            "agent_responses": agent_responses
        }
    
    async def get_agent_status(self) -> Dict[str, str]:
        """Estado de agentes"""
        agents = self.connector.get_available_agents()
        return {agent: "active" for agent in agents}
