"""
Configuración de la aplicación
"""

from pydantic_settings import BaseSettings
from typing import List


class Settings(BaseSettings):
    # IBM Watson Orchestrate
    IBM_CLOUD_API_KEY: str
    WATSON_ORCHESTRATE_URL: str = "https://api.us-south.assistant.watson.cloud.ibm.com"
    WATSON_ORCHESTRATE_INSTANCE_ID: str
    
    # Watson Orchestrate - IDs de los 12 agentes
    AGENT_CROP_ANALYZER_ID: str
    AGENT_PROBLEM_DIAGNOSIS_ID: str
    AGENT_PRODUCT_RECOMMENDATION_ID: str
    AGENT_SOIL_ANALYSIS_ID: str
    AGENT_IRRIGATION_OPTIMIZER_ID: str
    AGENT_WEATHER_IMPACT_ID: str
    AGENT_CROP_ROTATION_ID: str
    AGENT_FINANCIAL_ANALYSIS_ID: str
    AGENT_SUPPLIER_FINDER_ID: str
    AGENT_KNOWLEDGE_MANAGEMENT_ID: str
    AGENT_MARKET_ANALYSIS_ID: str
    AGENT_MASTER_COORDINATOR_ID: str
    
    # Watson Assistant & Discovery (opcional, para funciones adicionales)
    WATSON_ASSISTANT_API_KEY: str = ""
    WATSON_ASSISTANT_URL: str = ""
    WATSON_ASSISTANT_ID: str = ""
    WATSON_DISCOVERY_API_KEY: str = ""
    WATSON_DISCOVERY_URL: str = ""
    WATSON_DISCOVERY_PROJECT_ID: str = ""
    WATSON_VISUAL_RECOGNITION_API_KEY: str = ""
    
    # Database
    DATABASE_URL: str
    REDIS_URL: str
    
    # API
    API_HOST: str = "0.0.0.0"
    API_PORT: int = 8000
    API_WORKERS: int = 4
    DEBUG: bool = False
    LOG_LEVEL: str = "INFO"
    
    # Security
    SECRET_KEY: str
    ALGORITHM: str = "HS256"
    ACCESS_TOKEN_EXPIRE_MINUTES: int = 30
    
    # CORS
    ALLOWED_ORIGINS: List[str] = ["http://localhost:5173", "http://localhost:3000"]
    
    # External APIs
    OPENWEATHER_API_KEY: str = ""
    SENAMHI_API_URL: str = "https://www.senamhi.gob.pe/mapas/mapa-estaciones-2"
    
    # Rate Limiting
    RATE_LIMIT_PER_MINUTE: int = 60
    RATE_LIMIT_PER_HOUR: int = 1000
    
    # Monitoring
    SENTRY_DSN: str = ""
    ENVIRONMENT: str = "development"
    
    # Watson Orchestrate Settings
    ORCHESTRATE_TEMPERATURE: float = 0.7
    ORCHESTRATE_MAX_TOKENS: int = 2000
    ORCHESTRATE_TIMEOUT: int = 30000
    
    class Config:
        env_file = ".env"
        case_sensitive = True


settings = Settings()
