import { useState, useRef, useEffect } from 'react';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Send, Bot, User, Sparkles, Leaf, Bug, ShoppingCart, Droplets } from 'lucide-react';

interface Message {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  timestamp: Date;
  agentsUsed?: string[];
}

import { useApp } from '@/context/AppContext';

// Función para generar respuestas (se llamará dentro del componente para tener acceso a farmData)
const getAIResponseTemplates = (farmerName: string, location: string) => ({
  // Saludos
  'hola': {
    response: `¡Hola ${farmerName}! 👋 Soy tu asistente agrícola de AgriPool. Veo que tienes cultivos activos en ${location}.\n\n¿En qué puedo ayudarte hoy?`,
    agents: ['crop-analyzer']
  },

  // Consultas sobre cultivos
  'papa': {
    response: `📊 **Análisis de tu cultivo de Papa Yungay**\n\n**Estado actual:**\n- Edad: 45 días desde siembra\n- Etapa: Vegetativa (desarrollo de follaje)\n- Área: 2 hectáreas\n\n**Diagnóstico:**\nDetecté que reportaste hojas amarillas en los bordes. Esto indica:\n- ⚠️ Posible deficiencia de nitrógeno\n- 💧 O exceso de riego\n\n**Recomendaciones:**\n1. Aplicar fertilizante NPK 20-10-10 (50 kg/ha)\n2. Reducir frecuencia de riego a cada 3 días\n3. Monitorear pH del suelo (ideal: 5.5-6.5)\n\n**Productos disponibles:**\n🛒 Fertilizante NPK 20-10-10\n- AgroSur: S/. 85/saco (5km)\n- Campaña grupal: S/. 68/saco (-20%) ✅\n\n¿Te gustaría unirte a la campaña grupal?`,
    agents: ['crop-analyzer', 'problem-diagnosis', 'product-recommendation']
  },

  'maíz': {
    response: `🌽 **Análisis de tu cultivo de Maíz Amarillo**\n\n**Estado actual:**\n- Edad: 60 días desde siembra\n- Etapa: Floración (crítica para rendimiento)\n- Área: 1.5 hectáreas\n\n**⚠️ Alerta: Manchas marrones detectadas**\n\nDiagnóstico: Posible **Roya del Maíz** (Puccinia sorghi)\n\n**Tratamiento urgente:**\n1. Aplicar fungicida Azoxistrobina 25%\n2. Dosis: 300 ml/ha\n3. Aplicar en horas de la mañana\n4. Repetir en 15 días si persiste\n\n**Impacto climático:**\n🌤️ Próximos 7 días: Clima seco, ideal para aplicación\n🌡️ Temperatura: 18-24°C (óptimo)\n\n**Productos recomendados:**\n🛒 Fungicida Azoxistrobina 25%\n- Semillas Perú: S/. 120/litro (12km)\n- AgroNorte: S/. 115/litro (8km) ⭐ Mejor precio\n\n**Riego en floración:**\n💧 Aumentar a 30mm cada 2 días (etapa crítica)`,
    agents: ['crop-analyzer', 'problem-diagnosis', 'weather-impact', 'irrigation-optimizer', 'product-recommendation']
  },

  'quinua': {
    response: `🌾 **Análisis de tu cultivo de Quinua Blanca**\n\n**Estado actual:**\n- Edad: 15 días desde siembra\n- Etapa: Germinación (primeras hojas)\n- Área: 1 hectárea\n\n**Todo va bien! ✅**\n\nTu quinua está en desarrollo normal para esta etapa.\n\n**Cuidados para las próximas 2 semanas:**\n1. 💧 Riego ligero cada 4 días (15mm)\n2. 🌱 Control de malezas manual\n3. 🐛 Monitorear presencia de pulgones\n\n**Próxima etapa (30 días):**\n- Ramificación: Aplicar fertilizante bajo en nitrógeno\n- Aporque: Cubrir base de plantas con tierra\n\n**Proyección financiera:**\n💰 Inversión total estimada: S/. 2,800\n📈 Producción esperada: 1.2 ton/ha\n💵 Ingreso proyectado: S/. 7,200\n✨ Ganancia estimada: S/. 4,400 (157% ROI)`,
    agents: ['crop-analyzer', 'irrigation-optimizer', 'financial-analysis']
  },

  // Consultas sobre problemas
  'problema': {
    response: `🔍 **Diagnóstico de Problemas Activos**\n\nDetecté 2 problemas en tus cultivos:\n\n**1. Papa - Hojas amarillas (Severidad: Media)**\n- Causa probable: Deficiencia de nitrógeno\n- Solución: Fertilizante NPK 20-10-10\n- Urgencia: Aplicar en 3-5 días\n\n**2. Maíz - Manchas marrones (Severidad: Alta)**\n- Causa probable: Roya del maíz\n- Solución: Fungicida Azoxistrobina\n- Urgencia: ⚠️ Aplicar HOY o mañana\n\n**Plan de acción:**\n1. Prioridad 1: Tratar maíz (más urgente)\n2. Prioridad 2: Fertilizar papa\n3. Monitorear quinua (sin problemas)\n\n**Costo total de tratamiento:**\n- Fungicida: S/. 115\n- Fertilizante: S/. 68 (campaña grupal)\n- Total: S/. 183\n\n¿Necesitas ayuda para encontrar estos productos cerca de ti?`,
    agents: ['problem-diagnosis', 'product-recommendation', 'financial-analysis']
  },

  'riego': {
    response: `💧 **Optimización de Riego - ${location}**\n\n**Análisis climático:**\n🌤️ Próximos 7 días: Seco, sin lluvia\n🌡️ Temperatura: 18-24°C\n💨 Evapotranspiración: Media-Alta\n\n**Plan de riego por cultivo:**\n\n**🥔 Papa (Vegetativa):**\n- Frecuencia: Cada 3 días\n- Cantidad: 20mm por riego\n- Próximo riego: Mañana\n- Método: Goteo o surcos\n\n**🌽 Maíz (Floración - CRÍTICO):**\n- Frecuencia: Cada 2 días ⚠️\n- Cantidad: 30mm por riego\n- Próximo riego: HOY\n- Nota: Etapa más sensible al estrés hídrico\n\n**🌾 Quinua (Germinación):**\n- Frecuencia: Cada 4 días\n- Cantidad: 15mm por riego\n- Próximo riego: En 2 días\n- Método: Aspersión suave\n\n**Consumo total semanal:**\n💧 Agua necesaria: ~180 m³/semana\n💰 Costo estimado: S/. 45/semana\n\n**Consejo:** Riega temprano (6-8am) para reducir evaporación.`,
    agents: ['irrigation-optimizer', 'weather-impact', 'crop-analyzer']
  },

  'clima': {
    response: `🌤️ **Pronóstico Climático - Cusco**\n\n**Próximos 7 días:**\n\n📅 Hoy: Soleado, 22°C, 0% lluvia\n📅 Mañana: Parcialmente nublado, 20°C, 10% lluvia\n📅 Miércoles: Soleado, 23°C, 0% lluvia\n📅 Jueves: Nublado, 19°C, 30% lluvia\n📅 Viernes: Lluvia ligera, 17°C, 60% lluvia ☔\n📅 Sábado: Nublado, 18°C, 20% lluvia\n📅 Domingo: Soleado, 21°C, 0% lluvia\n\n**Impacto en tus cultivos:**\n\n✅ **Papa:** Condiciones favorables\n- Temperatura ideal para crecimiento\n- Regar antes del viernes\n\n⚠️ **Maíz:** Atención en floración\n- Lluvia del viernes puede ayudar\n- Pero aplicar fungicida ANTES del viernes\n\n✅ **Quinua:** Excelente para germinación\n- Temperatura y humedad óptimas\n\n**Recomendaciones:**\n1. Aplicar fungicida en maíz HOY (antes de lluvia)\n2. Posponer riego del viernes (habrá lluvia)\n3. Aprovechar días soleados para labores de campo`,
    agents: ['weather-impact', 'crop-analyzer', 'irrigation-optimizer']
  },

  'fertilizante': {
    response: `🌱 **Recomendaciones de Fertilización**\n\n**Para tus cultivos actuales:**\n\n**🥔 Papa (45 días - Vegetativa):**\n- Producto: NPK 20-10-10\n- Dosis: 50 kg/ha = 100 kg total\n- Costo: S/. 136 (campaña grupal)\n- Aplicación: Al voleo + incorporar\n- Frecuencia: Cada 30 días\n\n**🌽 Maíz (60 días - Floración):**\n- Producto: Urea 46%\n- Dosis: 30 kg/ha = 45 kg total\n- Costo: S/. 68\n- Aplicación: Entre surcos\n- Nota: Última aplicación en esta etapa\n\n**🌾 Quinua (15 días - Germinación):**\n- Producto: Fosfato diamónico (DAP)\n- Dosis: 40 kg/ha = 40 kg total\n- Costo: S/. 72\n- Aplicación: Al fondo del surco\n- Próxima: En 15 días más\n\n**Resumen de compra:**\n💰 Total: S/. 276\n🎯 Campaña grupal disponible: -20% = S/. 221\n💵 Ahorro: S/. 55\n\n**Proveedores cercanos:**\n1. AgroSur (5km) - Campaña grupal ⭐\n2. Semillas Perú (12km) - Precio regular\n3. AgroNorte (8km) - Entrega a domicilio\n\n¿Te interesa unirte a la campaña grupal?`,
    agents: ['crop-analyzer', 'product-recommendation', 'financial-analysis', 'supplier-finder']
  },

  'costo': {
    response: `💰 **Análisis Financiero de tus Cultivos**\n\n**Inversión Total Actual:**\n\n**🥔 Papa (2 ha):**\n- Semilla: S/. 1,200\n- Fertilizantes: S/. 800\n- Pesticidas: S/. 400\n- Mano de obra: S/. 1,600\n- Riego: S/. 300\n- **Subtotal: S/. 4,300**\n\n**🌽 Maíz (1.5 ha):**\n- Semilla: S/. 450\n- Fertilizantes: S/. 600\n- Pesticidas: S/. 350\n- Mano de obra: S/. 900\n- Riego: S/. 200\n- **Subtotal: S/. 2,500**\n\n**🌾 Quinua (1 ha):**\n- Semilla: S/. 400\n- Fertilizantes: S/. 500\n- Pesticidas: S/. 200\n- Mano de obra: S/. 800\n- Riego: S/. 150\n- **Subtotal: S/. 2,050**\n\n**INVERSIÓN TOTAL: S/. 8,850**\n\n**Proyección de Ingresos:**\n\n🥔 Papa: 16 ton × S/. 0.85/kg = **S/. 13,600**\n🌽 Maíz: 12 ton × S/. 0.70/kg = **S/. 8,400**\n🌾 Quinua: 1.2 ton × S/. 6.00/kg = **S/. 7,200**\n\n**INGRESO TOTAL: S/. 29,200**\n\n**GANANCIA NETA: S/. 20,350** ✨\n**ROI: 230%** 📈\n\n**Oportunidades de ahorro:**\n- Campañas grupales: -20% en insumos = S/. 460\n- Riego optimizado: -15% en agua = S/. 98\n- **Ahorro potencial: S/. 558**\n\n¿Quieres ver un desglose más detallado de algún cultivo?`,
    agents: ['financial-analysis', 'crop-analyzer', 'product-recommendation']
  },

  'rotación': {
    response: `🔄 **Plan de Rotación de Cultivos**\n\n**Después de Papa (cosecha en ~60 días):**\n\n**Opción 1: Leguminosas (Recomendado) ⭐**\n- Cultivo: Habas o Arvejas\n- Beneficio: Fijan nitrógeno en el suelo\n- Duración: 120 días\n- Rentabilidad: Alta\n- Siguiente: Papa nuevamente\n\n**Opción 2: Cereales**\n- Cultivo: Cebada o Trigo\n- Beneficio: Rompe ciclo de plagas\n- Duración: 150 días\n- Rentabilidad: Media\n\n**Opción 3: Descanso con abono verde**\n- Cultivo: Trébol o Vicia\n- Beneficio: Recupera suelo\n- Duración: 60 días\n- Costo: Bajo\n\n**Después de Maíz (cosecha en ~45 días):**\n\n**Recomendado: Papa o Quinua**\n- El maíz agota nitrógeno\n- Papa tolera suelos con menos N\n- Quinua también es buena opción\n\n**Después de Quinua (cosecha en ~105 días):**\n\n**Recomendado: Maíz o Papa**\n- Quinua deja suelo en buen estado\n- Cualquier cultivo funcionará bien\n\n**Calendario sugerido (próximos 12 meses):**\n📅 Mes 1-2: Cosechar papa → Sembrar habas\n📅 Mes 3-4: Cosechar maíz → Sembrar papa\n📅 Mes 5-6: Cosechar quinua → Sembrar maíz\n📅 Mes 7-8: Cosechar habas → Sembrar papa\n\n**Beneficios de rotar:**\n✅ +30% productividad a largo plazo\n✅ -50% uso de pesticidas\n✅ Suelo más saludable\n✅ Menor riesgo de plagas`,
    agents: ['crop-rotation', 'crop-analyzer', 'soil-analysis']
  },

  'mercado': {
    response: `📈 **Análisis de Mercado - Precios Actuales**\n\n**🥔 Papa:**\n- Precio actual: S/. 0.85/kg\n- Tendencia: ↗️ Subiendo (+8% últimos 30 días)\n- Proyección 60 días: S/. 0.95/kg\n- **Recomendación: Esperar para vender** ⏳\n\n**🌽 Maíz Amarillo:**\n- Precio actual: S/. 0.70/kg\n- Tendencia: → Estable\n- Proyección 45 días: S/. 0.72/kg\n- **Recomendación: Vender al cosechar** ✅\n\n**🌾 Quinua Blanca:**\n- Precio actual: S/. 6.00/kg\n- Tendencia: ↗️ Subiendo (+12% últimos 30 días)\n- Proyección 105 días: S/. 6.80/kg\n- **Recomendación: Excelente momento** 🌟\n\n**Demanda por región:**\n\n**Cusco (local):**\n- Papa: Alta demanda\n- Maíz: Media demanda\n- Quinua: Baja (exportar)\n\n**Lima (mercado mayorista):**\n- Papa: Media demanda\n- Maíz: Alta demanda ⭐\n- Quinua: Alta demanda ⭐\n\n**Exportación:**\n- Quinua: Muy alta demanda (USA, Europa)\n- Precio premium: +40%\n\n**Estrategia recomendada:**\n1. Papa: Vender 70% local, 30% Lima (mejor precio)\n2. Maíz: Vender 100% Lima (S/. 0.75/kg vs S/. 0.70)\n3. Quinua: Contactar exportadores (S/. 8.40/kg)\n\n**Ganancia adicional potencial: S/. 3,200** 💰`,
    agents: ['market-analysis', 'financial-analysis', 'supplier-finder']
  },

  'consejo': {
    response: `📅 **Consejos del Día - ${new Date().toLocaleDateString('es-PE', { weekday: 'long', day: 'numeric', month: 'long' })}**\n\n**🌤️ Análisis Climático:**\n- Temperatura: 18-24°C (Ideal)\n- Humedad: 45% (Baja)\n- Lluvia: 0% hoy, 60% el viernes\n- Viento: Suave\n\n**🚨 ACCIONES URGENTES HOY:**\n\n**1. Maíz - PRIORIDAD ALTA ⚠️**\n- Tu maíz está en floración (etapa crítica)\n- Necesita riego HOY (30mm)\n- Aplicar fungicida ANTES del viernes\n- Manchas marrones detectadas (roya)\n\n**2. Papa - PRIORIDAD MEDIA**\n- Hojas amarillas (deficiencia de nitrógeno)\n- Aplicar fertilizante NPK en 3-5 días\n- Reducir frecuencia de riego\n- Monitorear pH del suelo\n\n**3. Quinua - TODO BIEN ✅**\n- Germinación normal\n- Riego ligero cada 4 días\n- Próximo riego: En 2 días\n\n**💰 OPORTUNIDAD DE AHORRO:**\n- Campaña grupal de fertilizantes activa\n- Descuento: 20% (S/. 68 vs S/. 85)\n- Cierra en 4 días\n- ¡Únete ahora!\n\n**📊 PRECIOS DE MERCADO:**\n- Papa: ↗️ Subiendo (+8%) - Espera para vender\n- Maíz: → Estable - Vende al cosechar\n- Quinua: ↗️ Subiendo (+12%) - Excelente momento\n\n**🔧 MANTENIMIENTO:**\n- Revisar sistema de riego por goteo\n- Limpiar filtros\n- Verificar presión de agua\n\n**📅 PRÓXIMA SEMANA:**\n- Lunes: Inspección de cultivos\n- Miércoles: Aplicar fertilizante en papa\n- Viernes: Lluvia (posponer riego)\n\n¿Necesitas ayuda con alguna de estas tareas?`,
    agents: ['crop-analyzer', 'weather-impact', 'problem-diagnosis', 'irrigation-optimizer', 'market-analysis']
  },

  'recomienda': {
    response: `🌱 **Recomendaciones de Cultivos para ${location}**\n\n**Basado en tu ubicación y recursos:**\n\n**Cultivos Recomendados:**\n\n1. **Papa 🥔** (Alta recomendación)\n   - Clima ideal para Cusco\n   - Rentabilidad: Alta\n   - Ya tienes experiencia\n   - Variedades: Yungay, Canchán, Única\n\n2. **Quinua 🌾** (Muy recomendado)\n   - Demanda internacional alta\n   - Precio premium: S/. 6-8/kg\n   - Resistente a heladas\n   - Bajo uso de agua\n\n3. **Maíz Amiláceo 🌽**\n   - Mercado local fuerte\n   - Rotación ideal con papa\n   - Rentabilidad media-alta\n\n4. **Habas** (Para rotación)\n   - Fija nitrógeno en el suelo\n   - Mejora fertilidad\n   - Buena para después de papa\n\n**Próxima temporada:**\nTe recomiendo rotar papa con habas, luego quinua. Esto maximizará tu productividad y salud del suelo.\n\n¿Quieres más detalles sobre algún cultivo específico?`,
    agents: ['crop-analyzer', 'crop-rotation', 'market-analysis']
  },

  'prevenir': {
    response: `🛡️ **Prevención de Plagas - Guía Completa**\n\n**Estrategias de Prevención:**\n\n**1. Monitoreo Regular 👀**\n- Inspecciona tus cultivos 2-3 veces por semana\n- Revisa el envés de las hojas\n- Busca señales tempranas: manchas, agujeros, insectos\n\n**2. Rotación de Cultivos 🔄**\n- Cambia de familia de cultivos cada temporada\n- Rompe el ciclo de vida de plagas\n- Papa → Habas → Maíz → Papa\n\n**3. Control Biológico 🐞**\n- Mantén plantas aromáticas (albahaca, menta)\n- Atrae insectos benéficos (mariquitas, avispas)\n- Usa trampas amarillas para monitoreo\n\n**4. Manejo Cultural 🌱**\n- Elimina malezas (hospedan plagas)\n- Destruye residuos de cosecha\n- Mantén distancia entre plantas\n- Riega en la mañana (evita humedad nocturna)\n\n**5. Productos Preventivos 💊**\n- Aplicar fungicidas preventivos cada 15 días\n- Usar insecticidas solo cuando sea necesario\n- Alternar productos (evitar resistencia)\n\n**Calendario de Aplicaciones:**\n- Semana 1: Inspección\n- Semana 2: Fungicida preventivo\n- Semana 3: Inspección\n- Semana 4: Insecticida si es necesario\n\n**Productos en tu inventario:**\n✅ Fungicida Azoxistrobina (2L disponible)\n✅ Fertilizante NPK (fortalece plantas)\n\n¿Necesitas ayuda con alguna plaga específica?`,
    agents: ['problem-diagnosis', 'knowledge-management', 'product-recommendation']
  },

  'optimizar': {
    response: `📈 **Plan de Optimización de Producción**\n\n**Análisis de tu Granja San José:**\n\n**Fortalezas Actuales:**\n✅ 4.5 hectáreas bien distribuidas\n✅ Diversificación de cultivos (papa, maíz, quinua)\n✅ Riego tecnificado (sistema por goteo)\n✅ Maquinaria adecuada (tractor, fumigadora)\n✅ Trabajadores capacitados (3 personas)\n\n**Oportunidades de Mejora:**\n\n**1. Optimización de Riego 💧**\n- Ahorro potencial: 15% de agua\n- Implementar sensores de humedad\n- Regar en horarios óptimos (6-8am)\n- **Ahorro: S/. 98/mes**\n\n**2. Compras Grupales 🤝**\n- Unirte a campañas grupales\n- Descuento promedio: 20%\n- **Ahorro: S/. 460 en insumos**\n\n**3. Rotación Estratégica 🔄**\n- Papa → Habas (fija nitrógeno)\n- Reduce uso de fertilizantes en 30%\n- **Ahorro: S/. 240/temporada**\n\n**4. Venta Estratégica 📊**\n- Papa: Esperar 60 días (precio sube 12%)\n- Maíz: Vender en Lima (+7% precio)\n- Quinua: Contactar exportadores (+40%)\n- **Ganancia adicional: S/. 3,200**\n\n**5. Certificación Orgánica 🌿**\n- Ya tienes la certificación\n- Precio premium: +25%\n- Mercado internacional\n\n**Plan de Acción Inmediato:**\n1. ✅ Unirte a campaña grupal de fertilizantes\n2. ✅ Aplicar fungicida en maíz (urgente)\n3. ✅ Planificar rotación para próxima temporada\n4. ✅ Contactar compradores de quinua\n\n**Resultado Proyectado:**\n💰 Inversión actual: S/. 8,850\n📈 Con optimizaciones: S/. 8,392 (-5%)\n💵 Ingresos proyectados: S/. 32,400 (+11%)\n✨ **Ganancia neta: S/. 24,008** (+18%)\n\n¿Quieres profundizar en alguna estrategia?`,
    agents: ['financial-analysis', 'crop-analyzer', 'irrigation-optimizer', 'market-analysis']
  },

  'default': {
    response: `Entiendo tu consulta. Como asistente agrícola, puedo ayudarte con:\n\n🌱 **Análisis de cultivos** - Pregunta sobre papa, maíz o quinua\n🐛 **Diagnóstico de problemas** - Plagas y enfermedades\n💧 **Optimización de riego** - Cuándo y cuánto regar\n🌤️ **Pronóstico climático** - Impacto en tus cultivos\n🌱 **Fertilización** - Qué y cuándo aplicar\n💰 **Análisis financiero** - Costos y ganancias\n🔄 **Rotación de cultivos** - Qué sembrar después\n📈 **Precios de mercado** - Cuándo vender\n\n**Ejemplos de preguntas:**\n- "¿Cómo está mi papa?"\n- "¿Qué hago con las manchas en el maíz?"\n- "¿Cuándo debo regar?"\n- "¿Cuánto voy a ganar?"\n- "¿Qué siembro después de papa?"\n\n¿En qué te puedo ayudar específicamente?`,
    agents: ['master-coordinator']
  }
});

// Función para obtener respuesta del "IA"
function getAIResponse(userMessage: string, farmerName: string, location: string): { response: string; agents: string[] } {
  const AI_RESPONSES = getAIResponseTemplates(farmerName, location);
  const msg = userMessage.toLowerCase();

  // Buscar palabras clave
  if (msg.includes('hola') || msg.includes('buenos') || msg.includes('buenas')) {
    return AI_RESPONSES['hola'];
  }
  if (msg.includes('consejo') || msg.includes('recomendaciones') || msg.includes('del día') || msg.includes('hoy')) {
    return AI_RESPONSES['consejo'];
  }
  if (msg.includes('recomienda') || msg.includes('recomendación') || msg.includes('qué cultivo')) {
    return AI_RESPONSES['recomienda'];
  }
  if (msg.includes('prevenir') || msg.includes('prevención') || msg.includes('cómo prevenir')) {
    return AI_RESPONSES['prevenir'];
  }
  if (msg.includes('optimizar') || msg.includes('optimización') || msg.includes('mejorar producción')) {
    return AI_RESPONSES['optimizar'];
  }
  if (msg.includes('papa')) {
    return AI_RESPONSES['papa'];
  }
  if (msg.includes('maíz') || msg.includes('maiz')) {
    return AI_RESPONSES['maíz'];
  }
  if (msg.includes('quinua')) {
    return AI_RESPONSES['quinua'];
  }
  if (msg.includes('problema') || msg.includes('plaga') || msg.includes('enfermedad')) {
    return AI_RESPONSES['problema'];
  }
  if (msg.includes('riego') || msg.includes('agua') || msg.includes('regar')) {
    return AI_RESPONSES['riego'];
  }
  if (msg.includes('clima') || msg.includes('lluvia') || msg.includes('temperatura')) {
    return AI_RESPONSES['clima'];
  }
  if (msg.includes('fertilizante') || msg.includes('fertilizar') || msg.includes('abono')) {
    return AI_RESPONSES['fertilizante'];
  }
  if (msg.includes('costo') || msg.includes('precio') || msg.includes('ganancia') || msg.includes('cuánto')) {
    return AI_RESPONSES['costo'];
  }
  if (msg.includes('rotación') || msg.includes('rotar') || msg.includes('después') || msg.includes('siguiente')) {
    return AI_RESPONSES['rotación'];
  }
  if (msg.includes('mercado') || msg.includes('vender') || msg.includes('demanda')) {
    return AI_RESPONSES['mercado'];
  }

  return AI_RESPONSES['default'];
}

// Mapeo de agentes a iconos y colores
const AGENT_INFO: Record<string, { icon: any; color: string; name: string }> = {
  'crop-analyzer': { icon: Leaf, color: 'text-green-600', name: 'Análisis de Cultivos' },
  'problem-diagnosis': { icon: Bug, color: 'text-red-600', name: 'Diagnóstico' },
  'product-recommendation': { icon: ShoppingCart, color: 'text-blue-600', name: 'Productos' },
  'irrigation-optimizer': { icon: Droplets, color: 'text-cyan-600', name: 'Riego' },
  'weather-impact': { icon: Sparkles, color: 'text-yellow-600', name: 'Clima' },
  'financial-analysis': { icon: Sparkles, color: 'text-purple-600', name: 'Finanzas' },
  'crop-rotation': { icon: Leaf, color: 'text-emerald-600', name: 'Rotación' },
  'market-analysis': { icon: Sparkles, color: 'text-orange-600', name: 'Mercado' },
  'soil-analysis': { icon: Leaf, color: 'text-amber-600', name: 'Suelo' },
  'supplier-finder': { icon: ShoppingCart, color: 'text-indigo-600', name: 'Proveedores' },
  'master-coordinator': { icon: Bot, color: 'text-gray-600', name: 'Coordinador' }
};

export default function AIChat() {
  const { farmData } = useApp();

  const [messages, setMessages] = useState<Message[]>([
    {
      id: '1',
      role: 'assistant',
      content: `¡Hola! 👋 Soy tu asistente agrícola de AgriPool.\n\nHe analizado tu granja **${farmData.name || 'San José'}** en ${farmData.location} y tengo información importante para ti.\n\n**📊 Estado de tus cultivos:**\n${farmData.crops?.map(c => `${c.name === 'Papa' ? '🥔' : c.name === 'Maíz' ? '🌽' : '🌾'} ${c.name} ${c.variety} (${c.area} ha) - ${c.stage === 'growing' ? 'Creciendo' : c.stage === 'flowering' ? 'En floración' : 'Plantado'}`).join('\n')}\n\n${farmData.problems && farmData.problems.length > 0 ? `**⚠️ Alertas Importantes:**\n${farmData.problems.map(p => `• ${p.affectedCrop}: ${p.description} (${p.severity === 'high' ? 'Urgente' : 'Media prioridad'})`).join('\n')}\n\n` : ''}**🌤️ Consejo del Día:**\nEl clima está seco esta semana. Te recomiendo:\n• Regar tu maíz HOY (está en floración, etapa crítica)\n• Aplicar fungicida antes del viernes (viene lluvia)\n• Revisar sistema de riego por goteo\n\n**💡 ¿En qué puedo ayudarte?**\nPuedo darte consejos sobre cultivos, riego, plagas, fertilización, análisis financiero y más.\n\n¿Quieres que te dé recomendaciones específicas para hoy?`,
      timestamp: new Date(),
      agentsUsed: ['crop-analyzer', 'weather-impact', 'problem-diagnosis']
    }
  ]);
  const [inputMessage, setInputMessage] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleSendMessage = async () => {
    if (!inputMessage.trim()) return;

    // Agregar mensaje del usuario
    const userMessage: Message = {
      id: Date.now().toString(),
      role: 'user',
      content: inputMessage,
      timestamp: new Date()
    };

    setMessages(prev => [...prev, userMessage]);
    setInputMessage('');
    setIsTyping(true);

    // Simular delay de procesamiento
    setTimeout(() => {
      const aiResponse = getAIResponse(inputMessage, farmData.name || "Agricultor", farmData.location || "Perú");

      const assistantMessage: Message = {
        id: (Date.now() + 1).toString(),
        role: 'assistant',
        content: aiResponse.response,
        timestamp: new Date(),
        agentsUsed: aiResponse.agents
      };

      setMessages(prev => [...prev, assistantMessage]);
      setIsTyping(false);
    }, 1500);
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSendMessage();
    }
  };

  // Sugerencias rápidas
  const quickSuggestions = [
    { text: "Consejos del día", icon: Sparkles },
    { text: "¿Qué cultivo me recomiendas?", icon: Leaf },
    { text: "¿Cuándo debo regar?", icon: Droplets },
    { text: "¿Cómo prevenir plagas?", icon: Bug },
    { text: "Optimizar mi producción", icon: Sparkles },
    { text: "¿Qué problemas tengo?", icon: Bug }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 via-white to-blue-50 p-6">
      <div className="max-w-5xl mx-auto">
        {/* Header */}
        <div className="mb-6">
          <div className="flex items-center gap-3 mb-2">
            <div className="p-3 bg-gradient-to-br from-green-500 to-emerald-600 rounded-xl">
              <Bot className="w-8 h-8 text-white" />
            </div>
            <div>
              <h1 className="text-3xl font-bold text-gray-900">Mi Chacra IA</h1>
              <p className="text-gray-600">Asistente agrícola inteligente</p>
            </div>
          </div>

          {/* Info del agricultor */}
          <Card className="p-4 bg-gradient-to-r from-green-50 to-emerald-50 border-green-200">
            <div className="flex items-center justify-between flex-wrap gap-4">
              <div>
                <p className="text-sm text-gray-600">Granja</p>
                <p className="font-semibold text-gray-900">{farmData.name || "Mi Granja"}</p>
              </div>
              <div>
                <p className="text-sm text-gray-600">Ubicación</p>
                <p className="font-semibold text-gray-900">{farmData.location || "Perú"}</p>
              </div>
              <div>
                <p className="text-sm text-gray-600">Cultivos</p>
                <p className="font-semibold text-gray-900">{farmData.crops?.length || 0}</p>
              </div>
              <div>
                <p className="text-sm text-gray-600">Problemas</p>
                <p className="font-semibold text-gray-900">{farmData.problems?.length || 0}</p>
              </div>
              <div>
                <p className="text-sm text-gray-600">Recursos</p>
                <p className="font-semibold text-gray-900">
                  {(farmData.tools?.length || 0) + (farmData.animals?.length || 0) + (farmData.waterSources?.length || 0)}
                </p>
              </div>
            </div>
          </Card>
        </div>

        {/* Chat Container */}
        <Card className="shadow-xl">
          {/* Messages Area */}
          <div className="h-[600px] overflow-y-auto p-6 space-y-6">
            {messages.map((message) => (
              <div
                key={message.id}
                className={`flex gap-3 ${message.role === 'user' ? 'flex-row-reverse' : 'flex-row'}`}
              >
                {/* Avatar */}
                <div className={`flex-shrink-0 w-10 h-10 rounded-full flex items-center justify-center ${message.role === 'user'
                  ? 'bg-blue-500'
                  : 'bg-gradient-to-br from-green-500 to-emerald-600'
                  }`}>
                  {message.role === 'user' ? (
                    <User className="w-5 h-5 text-white" />
                  ) : (
                    <Bot className="w-5 h-5 text-white" />
                  )}
                </div>

                {/* Message Content */}
                <div className={`flex-1 ${message.role === 'user' ? 'text-right' : 'text-left'}`}>
                  <div className={`inline-block max-w-[80%] rounded-2xl px-4 py-3 ${message.role === 'user'
                    ? 'bg-blue-500 text-white'
                    : 'bg-gray-100 text-gray-900'
                    }`}>
                    <p className="whitespace-pre-wrap">{message.content}</p>
                  </div>

                  {/* Agents Used */}
                  {message.agentsUsed && message.agentsUsed.length > 0 && (
                    <div className="mt-2 flex flex-wrap gap-2">
                      {message.agentsUsed.map((agent) => {
                        const info = AGENT_INFO[agent];
                        if (!info) return null;
                        const Icon = info.icon;
                        return (
                          <div
                            key={agent}
                            className="inline-flex items-center gap-1 px-2 py-1 bg-white rounded-full text-xs border border-gray-200"
                          >
                            <Icon className={`w-3 h-3 ${info.color}`} />
                            <span className="text-gray-600">{info.name}</span>
                          </div>
                        );
                      })}
                    </div>
                  )}

                  <p className="text-xs text-gray-500 mt-1">
                    {message.timestamp.toLocaleTimeString('es-PE', {
                      hour: '2-digit',
                      minute: '2-digit'
                    })}
                  </p>
                </div>
              </div>
            ))}

            {/* Typing Indicator */}
            {isTyping && (
              <div className="flex gap-3">
                <div className="w-10 h-10 rounded-full bg-gradient-to-br from-green-500 to-emerald-600 flex items-center justify-center">
                  <Bot className="w-5 h-5 text-white" />
                </div>
                <div className="bg-gray-100 rounded-2xl px-4 py-3">
                  <div className="flex gap-1">
                    <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '0ms' }}></div>
                    <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '150ms' }}></div>
                    <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '300ms' }}></div>
                  </div>
                </div>
              </div>
            )}

            <div ref={messagesEndRef} />
          </div>

          {/* Quick Suggestions - Always visible */}
          <div className="px-6 pb-4 border-t border-gray-100 pt-4">
            <p className="text-sm text-gray-600 mb-2">💡 Sugerencias:</p>
            <div className="flex flex-wrap gap-2">
              {quickSuggestions.map((suggestion, index) => {
                const Icon = suggestion.icon;
                return (
                  <button
                    key={index}
                    onClick={() => {
                      setInputMessage(suggestion.text);
                      // Simular envío automático
                      setTimeout(() => {
                        const userMessage = {
                          id: Date.now().toString(),
                          role: 'user' as const,
                          content: suggestion.text,
                          timestamp: new Date()
                        };
                        setMessages(prev => [...prev, userMessage]);
                        setInputMessage('');
                        setIsTyping(true);

                        setTimeout(() => {
                          const aiResponse = getAIResponse(suggestion.text, farmData.name || "Agricultor", farmData.location || "Perú");
                          const assistantMessage = {
                            id: (Date.now() + 1).toString(),
                            role: 'assistant' as const,
                            content: aiResponse.response,
                            timestamp: new Date(),
                            agentsUsed: aiResponse.agents
                          };
                          setMessages(prev => [...prev, assistantMessage]);
                          setIsTyping(false);
                        }, 1500);
                      }, 100);
                    }}
                    className="flex items-center gap-2 px-3 py-2 bg-white border border-gray-200 rounded-lg hover:bg-gray-50 hover:border-green-300 transition-colors text-sm"
                  >
                    <Icon className="w-4 h-4 text-green-600" />
                    <span>{suggestion.text}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Input Area */}
          <div className="border-t border-gray-200 p-4">
            <div className="flex gap-2">
              <Input
                value={inputMessage}
                onChange={(e) => setInputMessage(e.target.value)}
                onKeyPress={handleKeyPress}
                placeholder="Pregunta sobre tus cultivos, riego, problemas..."
                className="flex-1"
                disabled={isTyping}
              />
              <Button
                onClick={handleSendMessage}
                disabled={!inputMessage.trim() || isTyping}
                className="bg-gradient-to-r from-green-500 to-emerald-600 hover:from-green-600 hover:to-emerald-700"
              >
                <Send className="w-5 h-5" />
              </Button>
            </div>
            <p className="text-xs text-gray-500 mt-2">
              💡 Presiona Enter para enviar, Shift+Enter para nueva línea
            </p>
          </div>
        </Card>

        {/* Info Footer */}
        <div className="mt-6 text-center">
          <p className="text-sm text-gray-600">
            🤖 Demo con datos hardcodeados • Powered by Watson Orchestrate
          </p>
          <p className="text-xs text-gray-500 mt-1">
            Los 12 agentes especializados analizan tu consulta y proporcionan respuestas integradas
          </p>
        </div>
      </div>
    </div>
  );
}
