"""
Script de prueba para Watson Orchestrate
Ejecutar: python test_orchestrate_connection.py
"""

import asyncio
import sys
from pathlib import Path

# Agregar el directorio raíz al path
sys.path.insert(0, str(Path(__file__).parent))

from app.services.watson_orchestrate_connector import orchestrate_connector
from loguru import logger


async def test_single_agent():
    """Probar un agente individual"""
    print("\n" + "="*60)
    print("🧪 TEST 1: Invocar agente individual (crop-analyzer)")
    print("="*60)
    
    result = orchestrate_connector.invoke_agent(
        agent_name="crop-analyzer",
        message="Tengo un cultivo de papa con hojas amarillas, ¿qué puede ser?",
        context={
            "crop_type": "papa",
            "location": "Cusco, Perú",
            "symptoms": ["hojas amarillas"]
        }
    )
    
    print("\n📊 RESULTADO:")
    print(f"Agente: {result.get('agent')}")
    print(f"Respuesta: {result.get('response')}")
    print(f"Intención: {result.get('intent')}")
    print(f"Confianza: {result.get('confidence')}")
    
    if "error" in result:
        print(f"❌ Error: {result.get('error')}")
        return False
    
    print("✅ Test exitoso!")
    return True


async def test_multiple_agents():
    """Probar múltiples agentes en paralelo"""
    print("\n" + "="*60)
    print("🧪 TEST 2: Invocar múltiples agentes")
    print("="*60)
    
    agents_to_test = [
        "crop-analyzer",
        "problem-diagnosis",
        "product-recommendation"
    ]
    
    message = "Mi cultivo de maíz tiene plagas y necesito productos para controlarlas"
    
    results = orchestrate_connector.invoke_multiple_agents(
        agents_to_invoke=agents_to_test,
        message=message,
        context={
            "crop_type": "maíz",
            "problem": "plagas"
        }
    )
    
    print(f"\n📊 RESULTADOS ({len(results)} agentes):")
    
    for agent_name, result in results.items():
        print(f"\n--- {agent_name.upper()} ---")
        if "error" in result:
            print(f"❌ Error: {result.get('error')}")
        else:
            print(f"✅ Respuesta: {result.get('response', '')[:200]}...")
    
    return True


async def test_master_coordinator():
    """Probar el master coordinator con respuestas de múltiples agentes"""
    print("\n" + "="*60)
    print("🧪 TEST 3: Master Coordinator (integración de respuestas)")
    print("="*60)
    
    # Simular respuestas de agentes
    agent_responses = {
        "crop-analyzer": {
            "response": "El maíz está en etapa de floración. Requiere riego constante.",
            "confidence": 0.95
        },
        "problem-diagnosis": {
            "response": "Detecté presencia de gusano cogollero. Es una plaga común en maíz.",
            "confidence": 0.88
        },
        "product-recommendation": {
            "response": "Recomiendo usar Cipermetrina 25% EC. Disponible en campaña grupal con 20% descuento.",
            "confidence": 0.92
        }
    }
    
    result = orchestrate_connector.invoke_master_coordinator(
        message="¿Cómo está mi cultivo de maíz y qué necesito hacer?",
        agent_responses=agent_responses,
        context={
            "farmer_id": "test_123",
            "crop_type": "maíz",
            "location": "Lima, Perú"
        }
    )
    
    print("\n📊 RESPUESTA INTEGRADA:")
    print(result.get('response', ''))
    
    if "error" in result:
        print(f"❌ Error: {result.get('error')}")
        return False
    
    print("\n✅ Test exitoso!")
    return True


async def test_connection():
    """Probar conexión básica"""
    print("\n" + "="*60)
    print("🧪 TEST 0: Verificar conexión con Watson Orchestrate")
    print("="*60)
    
    result = orchestrate_connector.test_connection()
    
    print(f"\n📊 ESTADO: {result.get('status')}")
    print(f"Mensaje: {result.get('message')}")
    
    if result.get('status') == 'success':
        print(f"✅ Agentes disponibles: {result.get('agents_available')}")
        return True
    else:
        print(f"❌ Error: {result.get('details')}")
        return False


async def list_agents():
    """Listar agentes disponibles"""
    print("\n" + "="*60)
    print("📋 AGENTES DISPONIBLES")
    print("="*60)
    
    agents = orchestrate_connector.get_available_agents()
    
    for i, agent in enumerate(agents, 1):
        print(f"{i}. {agent}")
    
    print(f"\nTotal: {len(agents)} agentes")


async def main():
    """Ejecutar todos los tests"""
    print("\n" + "="*60)
    print("🚀 WATSON ORCHESTRATE - SUITE DE PRUEBAS")
    print("="*60)
    
    # Listar agentes
    await list_agents()
    
    # Test 0: Conexión
    connection_ok = await test_connection()
    
    if not connection_ok:
        print("\n❌ No se pudo conectar con Watson Orchestrate")
        print("\n💡 VERIFICA:")
        print("1. Que tu archivo .env tenga las credenciales correctas")
        print("2. Que IBM_CLOUD_API_KEY sea válido")
        print("3. Que WATSON_ORCHESTRATE_INSTANCE_ID sea correcto")
        print("4. Que los IDs de los agentes sean correctos")
        return
    
    # Test 1: Agente individual
    await test_single_agent()
    
    # Test 2: Múltiples agentes
    await test_multiple_agents()
    
    # Test 3: Master coordinator
    await test_master_coordinator()
    
    print("\n" + "="*60)
    print("✅ TODOS LOS TESTS COMPLETADOS")
    print("="*60)


if __name__ == "__main__":
    asyncio.run(main())
