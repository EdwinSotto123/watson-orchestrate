"""
Watson Orchestrate Connector - Conexión directa con agentes de Watson Orchestrate
"""

import requests
from typing import Dict, List, Optional, Any
from loguru import logger
from app.core.config import settings


class WatsonOrchestrateConnector:
    """
    Conector simple para invocar agentes de Watson Orchestrate.
    Los agentes ya tienen sus prompts configurados en la consola de Watson Orchestrate.
    """
    
    def __init__(self):
        self.base_url = settings.WATSON_ORCHESTRATE_URL
        self.instance_id = settings.WATSON_ORCHESTRATE_INSTANCE_ID
        self.api_key = settings.IBM_CLOUD_API_KEY
        
        self.headers = {
            "Authorization": f"Bearer {self.api_key}",
            "Content-Type": "application/json"
        }
        
        # Mapeo de agentes
        self.agents = {
            "crop-analyzer": settings.AGENT_CROP_ANALYZER_ID,
            "problem-diagnosis": settings.AGENT_PROBLEM_DIAGNOSIS_ID,
            "product-recommendation": settings.AGENT_PRODUCT_RECOMMENDATION_ID,
            "soil-analysis": settings.AGENT_SOIL_ANALYSIS_ID,
            "irrigation-optimizer": settings.AGENT_IRRIGATION_OPTIMIZER_ID,
            "weather-impact": settings.AGENT_WEATHER_IMPACT_ID,
            "crop-rotation": settings.AGENT_CROP_ROTATION_ID,
            "financial-analysis": settings.AGENT_FINANCIAL_ANALYSIS_ID,
            "supplier-finder": settings.AGENT_SUPPLIER_FINDER_ID,
            "knowledge-management": settings.AGENT_KNOWLEDGE_MANAGEMENT_ID,
            "market-analysis": settings.AGENT_MARKET_ANALYSIS_ID,
            "master-coordinator": settings.AGENT_MASTER_COORDINATOR_ID
        }
        
        logger.info(f"✅ Conector inicializado con {len(self.agents)} agentes")
    
    def invoke_agent(
        self,
        agent_name: str,
        message: str,
        context: Optional[Dict] = None
    ) -> Dict[str, Any]:
        """
        Invocar un agente de Watson Orchestrate.
        El agente ya tiene su prompt configurado en la consola.
        
        Args:
            agent_name: Nombre del agente
            message: Mensaje del usuario
            context: Contexto adicional (opcional)
        
        Returns:
            Respuesta del agente
        """
        if agent_name not in self.agents:
            raise ValueError(f"Agente '{agent_name}' no encontrado")
        
        agent_id = self.agents[agent_name]
        
        try:
            # Crear sesión
            session_id = self._create_session(agent_id)
            
            # Enviar mensaje
            message_url = f"{self.base_url}/instances/{self.instance_id}/v2/assistants/{agent_id}/sessions/{session_id}/message"
            
            payload = {
                "input": {
                    "message_type": "text",
                    "text": message
                },
                "context": {
                    "skills": {
                        "main skill": {
                            "user_defined": context or {}
                        }
                    }
                }
            }
            
            response = requests.post(message_url, json=payload, headers=self.headers, timeout=30)
            
            if response.status_code == 200:
                return self._parse_response(agent_name, response.json())
            else:
                logger.error(f"Error {response.status_code}: {response.text}")
                return {"error": f"Error {response.status_code}", "agent": agent_name}
        
        except Exception as e:
            logger.error(f"Error invocando '{agent_name}': {str(e)}")
            return {"error": str(e), "agent": agent_name}
    
    def _create_session(self, agent_id: str) -> str:
        """Crear sesión con un agente"""
        url = f"{self.base_url}/instances/{self.instance_id}/v2/assistants/{agent_id}/sessions"
        response = requests.post(url, headers=self.headers, timeout=10)
        
        if response.status_code == 201:
            return response.json().get("session_id")
        else:
            raise Exception(f"Error creando sesión: {response.text}")
    
    def _parse_response(self, agent_name: str, raw_response: Dict) -> Dict[str, Any]:
        """Parsear respuesta del agente"""
        output = raw_response.get("output", {})
        generic = output.get("generic", [])
        
        # Extraer texto de respuesta
        response_text = ""
        for item in generic:
            if item.get("response_type") == "text":
                response_text += item.get("text", "") + "\n"
        
        return {
            "agent": agent_name,
            "response": response_text.strip(),
            "raw": raw_response
        }
    
    def invoke_multiple_agents(
        self,
        agents_to_invoke: List[str],
        message: str,
        context: Optional[Dict] = None
    ) -> Dict[str, Any]:
        """Invocar múltiples agentes"""
        results = {}
        for agent_name in agents_to_invoke:
            try:
                results[agent_name] = self.invoke_agent(agent_name, message, context)
            except Exception as e:
                results[agent_name] = {"error": str(e), "agent": agent_name}
        return results
    
    def invoke_master_coordinator(
        self,
        message: str,
        agent_responses: Dict[str, Any],
        context: Optional[Dict] = None
    ) -> Dict[str, Any]:
        """
        Invocar Master Coordinator para integrar respuestas.
        El coordinator ya tiene su prompt en Watson Orchestrate.
        """
        # Pasar las respuestas como contexto
        enriched_context = {
            "original_message": message,
            "agent_responses": agent_responses,
            "farmer_context": context or {}
        }
        
        # El master coordinator integrará las respuestas según su prompt configurado
        return self.invoke_agent("master-coordinator", message, enriched_context)
    
    def get_available_agents(self) -> List[str]:
        """Obtener lista de agentes disponibles"""
        return list(self.agents.keys())
    
    def test_connection(self) -> Dict[str, Any]:
        """Probar conexión con Watson Orchestrate"""
        try:
            result = self.invoke_agent("master-coordinator", "test")
            if "error" not in result:
                return {
                    "status": "success",
                    "message": "Conexión exitosa",
                    "agents_available": len(self.agents)
                }
            else:
                return {"status": "error", "message": result.get("error")}
        except Exception as e:
            return {"status": "error", "message": str(e)}


# Instancia global
orchestrate_connector = WatsonOrchestrateConnector()
