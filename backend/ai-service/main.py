"""
AgriPool AI Service - FastAPI Application
Servicio de IA con 11 agentes especializados usando IBM watsonx.ai
"""

from fastapi import FastAPI, HTTPException, Depends, BackgroundTasks
from fastapi.middleware.cors import CORSMiddleware
from fastapi.responses import JSONResponse
from contextlib import asynccontextmanager
import os
from dotenv import load_dotenv
from loguru import logger

from app.api.routes import chat, agents, analysis
from app.core.config import settings
from app.core.database import init_db, close_db
from app.services.watson_orchestrator import WatsonOrchestrator

# Cargar variables de entorno
load_dotenv()

# Configurar logger
logger.add(
    "logs/agripool_ai_{time}.log",
    rotation="500 MB",
    retention="10 days",
    level=settings.LOG_LEVEL
)


@asynccontextmanager
async def lifespan(app: FastAPI):
    """Lifecycle events"""
    # Startup
    logger.info("🚀 Iniciando AgriPool AI Service...")
    await init_db()
    
    # Inicializar Watson Orchestrator
    app.state.orchestrator = WatsonOrchestrator()
    await app.state.orchestrator.initialize()
    logger.info("✅ Watson Orchestrator inicializado")
    
    yield
    
    # Shutdown
    logger.info("🛑 Cerrando AgriPool AI Service...")
    await close_db()


# Crear aplicación FastAPI
app = FastAPI(
    title="AgriPool AI Service",
    description="Servicio de IA con 11 agentes especializados para agricultores",
    version="1.0.0",
    lifespan=lifespan
)

# Configurar CORS
app.add_middleware(
    CORSMiddleware,
    allow_origins=settings.ALLOWED_ORIGINS,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


# Health check
@app.get("/health")
async def health_check():
    """Health check endpoint"""
    return {
        "status": "healthy",
        "service": "AgriPool AI Service",
        "version": "1.0.0"
    }


# Incluir routers
app.include_router(chat.router, prefix="/api/chat", tags=["Chat"])
app.include_router(agents.router, prefix="/api/agents", tags=["Agents"])
app.include_router(analysis.router, prefix="/api/analysis", tags=["Analysis"])


# Error handlers
@app.exception_handler(HTTPException)
async def http_exception_handler(request, exc):
    logger.error(f"HTTP error: {exc.detail}")
    return JSONResponse(
        status_code=exc.status_code,
        content={"error": exc.detail}
    )


@app.exception_handler(Exception)
async def general_exception_handler(request, exc):
    logger.error(f"Unexpected error: {str(exc)}")
    return JSONResponse(
        status_code=500,
        content={"error": "Internal server error"}
    )


if __name__ == "__main__":
    import uvicorn
    uvicorn.run(
        "main:app",
        host=settings.API_HOST,
        port=settings.API_PORT,
        reload=settings.DEBUG,
        workers=settings.API_WORKERS if not settings.DEBUG else 1
    )
