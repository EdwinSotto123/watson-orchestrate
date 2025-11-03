"""
Script para listar todos los agentes de Watson Orchestrate
y generar automáticamente las variables de entorno
"""

import requests
import sys
from pathlib import Path

# Agregar el directorio raíz al path
sys.path.insert(0, str(Path(__file__).parent))

from app.core.config import settings


def list_all_agents():
    """Listar todos los agentes/assistants de Watson Orchestrate"""
    
    print("\n" + "="*80)
    print("🔍 LISTANDO AGENTES DE WATSON ORCHESTRATE")
    print("="*80)
    
    # Configuración
    base_url = settings.WATSON_ORCHESTRATE_URL
    instance_id = settings.WATSON_ORCHESTRATE_INSTANCE_ID
    api_key = settings.IBM_CLOUD_API_KEY
    
    print(f"\n📍 URL: {base_url}")
    print(f"📍 Instance ID: {instance_id}")
    print(f"📍 API Key: {api_key[:10]}...{api_key[-10:]}")
    
    # Headers
    headers = {
        "Authorization": f"Bearer {api_key}",
        "Content-Type": "application/json",
        "Accept": "application/json"
    }
    
    # URL para listar assistants
    url = f"{base_url}/instances/{instance_id}/v2/assistants"
    
    print(f"\n🌐 Consultando: {url}")
    
    try:
        response = requests.get(url, headers=headers, timeout=30)
        
        print(f"\n📊 Status Code: {response.status_code}")
        
        if response.status_code == 200:
            data = response.json()
            assistants = data.get("assistants", [])
            
            print(f"\n✅ AGENTES ENCONTRADOS: {len(assistants)}")
            print("="*80)
            
            if not assistants:
                print("\n⚠️  No se encontraron agentes en esta instancia")
                print("\n💡 Asegúrate de:")
                print("   1. Haber creado los agentes en Watson Orchestrate")
                print("   2. Que el INSTANCE_ID sea correcto")
                print("   3. Que el API_KEY tenga permisos")
                return
            
            # Mostrar cada agente
            for i, assistant in enumerate(assistants, 1):
                name = assistant.get("name", "Sin nombre")
                assistant_id = assistant.get("assistant_id")
                description = assistant.get("description", "Sin descripción")
                language = assistant.get("language", "N/A")
                created = assistant.get("created", "N/A")
                
                print(f"\n{i}. 🤖 {name}")
                print(f"   ID: {assistant_id}")
                print(f"   Descripción: {description}")
                print(f"   Idioma: {language}")
                print(f"   Creado: {created}")
            
            print("\n" + "="*80)
            
            # Generar variables de entorno
            print("\n📝 VARIABLES DE ENTORNO PARA TU .env:")
            print("="*80)
            print("\n# Copia y pega esto en tu archivo .env:\n")
            
            for assistant in assistants:
                name = assistant.get("name", "")
                assistant_id = assistant.get("assistant_id")
                
                # Convertir nombre a formato de variable
                var_name = name.upper()
                var_name = var_name.replace(' ', '_')
                var_name = var_name.replace('-', '_')
                var_name = var_name.replace('(', '')
                var_name = var_name.replace(')', '')
                
                print(f"AGENT_{var_name}_ID={assistant_id}")
            
            print("\n" + "="*80)
            
            # Mapeo sugerido
            print("\n💡 MAPEO SUGERIDO PARA AGRIPOOL:")
            print("="*80)
            
            suggested_mapping = {
                "crop": "AGENT_CROP_ANALYZER_ID",
                "problem": "AGENT_PROBLEM_DIAGNOSIS_ID",
                "product": "AGENT_PRODUCT_RECOMMENDATION_ID",
                "soil": "AGENT_SOIL_ANALYSIS_ID",
                "irrigation": "AGENT_IRRIGATION_OPTIMIZER_ID",
                "weather": "AGENT_WEATHER_IMPACT_ID",
                "rotation": "AGENT_CROP_ROTATION_ID",
                "financial": "AGENT_FINANCIAL_ANALYSIS_ID",
                "supplier": "AGENT_SUPPLIER_FINDER_ID",
                "knowledge": "AGENT_KNOWLEDGE_MANAGEMENT_ID",
                "market": "AGENT_MARKET_ANALYSIS_ID",
                "coordinator": "AGENT_MASTER_COORDINATOR_ID"
            }
            
            print("\nBusca en tus agentes cuál corresponde a cada función:\n")
            
            for keyword, var_name in suggested_mapping.items():
                matching = [a for a in assistants if keyword.lower() in a.get("name", "").lower()]
                if matching:
                    agent = matching[0]
                    print(f"✅ {var_name}={agent.get('assistant_id')}")
                    print(f"   → Agente: {agent.get('name')}")
                else:
                    print(f"⚠️  {var_name}=<no encontrado>")
                    print(f"   → Busca un agente relacionado con '{keyword}'")
            
            print("\n" + "="*80)
            
        elif response.status_code == 401:
            print("\n❌ ERROR 401: No autorizado")
            print("\n💡 Verifica:")
            print("   1. Que tu IBM_CLOUD_API_KEY sea correcto")
            print("   2. Que el API key tenga permisos para Watson Orchestrate")
            print("   3. Que no haya expirado")
            
        elif response.status_code == 404:
            print("\n❌ ERROR 404: No encontrado")
            print("\n💡 Verifica:")
            print("   1. Que WATSON_ORCHESTRATE_INSTANCE_ID sea correcto")
            print("   2. Que la URL sea correcta")
            print("   3. Que la instancia exista en tu cuenta de IBM Cloud")
            
        else:
            print(f"\n❌ ERROR {response.status_code}")
            print(f"\nRespuesta: {response.text}")
    
    except requests.exceptions.Timeout:
        print("\n❌ ERROR: Timeout - La petición tardó demasiado")
        print("\n💡 Verifica tu conexión a internet")
    
    except requests.exceptions.ConnectionError:
        print("\n❌ ERROR: No se pudo conectar")
        print("\n💡 Verifica:")
        print("   1. Tu conexión a internet")
        print("   2. Que la URL sea correcta")
        print("   3. Que no haya firewall bloqueando")
    
    except Exception as e:
        print(f"\n❌ ERROR INESPERADO: {str(e)}")
        import traceback
        traceback.print_exc()


def main():
    """Función principal"""
    print("\n🚀 WATSON ORCHESTRATE - LISTADOR DE AGENTES")
    
    # Verificar configuración
    if not settings.IBM_CLOUD_API_KEY:
        print("\n❌ ERROR: IBM_CLOUD_API_KEY no configurado")
        print("\n💡 Configura tu archivo .env con:")
        print("   IBM_CLOUD_API_KEY=tu_api_key_aqui")
        return
    
    if not settings.WATSON_ORCHESTRATE_INSTANCE_ID:
        print("\n❌ ERROR: WATSON_ORCHESTRATE_INSTANCE_ID no configurado")
        print("\n💡 Configura tu archivo .env con:")
        print("   WATSON_ORCHESTRATE_INSTANCE_ID=tu_instance_id_aqui")
        return
    
    # Listar agentes
    list_all_agents()
    
    print("\n✅ PROCESO COMPLETADO")
    print("\n📚 Para más información, lee: COMO_OBTENER_AGENT_IDS.md\n")


if __name__ == "__main__":
    main()
