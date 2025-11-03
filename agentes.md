# Agentes de IA para AgriPool
## Watson Orchestrate - Arquitectura de Agentes

---

## 🎯 Visión General

AgriPool requiere múltiples agentes especializados que trabajen en conjunto para proporcionar recomendaciones inteligentes, análisis de cultivos, detección de problemas y optimización de compras para agricultores.

---

## 📋 Lista de Agentes Necesarios

### 1. **Agente de Análisis de Cultivos** 🌾
**Nombre:** `crop-analyzer-agent`

**Propósito:** Analizar cultivos registrados y proporcionar recomendaciones personalizadas

**Inputs:**
- Datos del cultivo (nombre, variedad, área, etapa)
- Ubicación geográfica
- Tipo de suelo
- Clima actual
- Historial de cultivos

**Outputs:**
- Recomendaciones de fertilizantes específicos
- Calendario de aplicación
- Predicción de rendimiento
- Alertas de etapa de crecimiento
- Mejores prácticas según la etapa

**Tools Utilizadas:**
1. `get-farmer-context` - Obtiene perfil y cultivos del agricultor
2. `get-weather-forecast` - Obtiene clima actual y pronóstico
3. `search-agricultural-knowledge` - Busca información específica del cultivo
4. `search-agricultural-products` - Busca fertilizantes recomendados

**Base de Conocimiento Consultada:**
- `crops-database.json` - Información completa de cultivos peruanos
- `fertilizers-nutrition.json` - Programas de fertilización
- `calendar-peru.json` - Calendarios agrícolas por región
- **PDFs:**
  - "Manual del Cultivo de Papa - INIA"
  - "Guía Técnica del Cultivo de Maíz - INIA"
  - "Manejo Agronómico de Quinua - INIA"
  - "Guía de Fertilización de Cultivos - INIA"

**Tablas de Base de Datos:**
- `crops` - Cultivos registrados del agricultor
- `farmers` - Perfil y ubicación
- `weather_data` - Datos climáticos históricos
- `products` - Catálogo de fertilizantes

**Configuración Watson Orchestrate:**
```yaml
skill_id: "crop-analyzer-agent"
model: "watsonx.ai/ibm/granite-13b-chat-v2"
temperature: 0.3
max_tokens: 2000
timeout: 15000

context_variables:
  - farmer_profile
  - crop_data
  - weather_current
  - soil_type
  - growth_stage

tools_sequence:
  1. get-farmer-context
  2. get-weather-forecast
  3. search-agricultural-knowledge
  4. search-agricultural-products
```

**Prompt Base:**
```
Eres un agrónomo experto especializado en cultivos peruanos. Analiza el siguiente cultivo:
- Cultivo: {crop_name}
- Variedad: {variety}
- Área: {area} hectáreas
- Etapa: {stage}
- Ubicación: {location}
- Tipo de suelo: {soil_type}
- Clima: {weather_data}

Contexto adicional de la base de conocimiento:
{knowledge_base_results}

Proporciona:
1. Recomendaciones de fertilización específicas para la etapa actual
2. Calendario de aplicación (fechas exactas)
3. Predicción de rendimiento basada en condiciones actuales
4. Alertas importantes según clima y etapa
5. Mejores prácticas específicas para {crop_name} en {location}
6. Productos recomendados disponibles en el marketplace
```

---

### 2. **Agente de Diagnóstico de Problemas** 🔍
**Nombre:** `problem-diagnosis-agent`

**Propósito:** Diagnosticar plagas, enfermedades y problemas de nutrientes mediante análisis de imágenes y descripciones

**Inputs:**
- Fotos del problema (múltiples ángulos)
- Descripción textual del agricultor
- Tipo de cultivo afectado
- Síntomas observados
- Ubicación y clima

**Outputs:**
- Diagnóstico específico (nombre de plaga/enfermedad)
- Nivel de gravedad
- Tratamientos recomendados
- Productos específicos disponibles
- Medidas preventivas
- Tiempo estimado de recuperación

**Tools Utilizadas:**
1. `analyze-crop-image` - Analiza imágenes con Watson Visual Recognition
2. `search-agricultural-knowledge` - Busca información de plagas/enfermedades
3. `get-weather-forecast` - Verifica condiciones climáticas favorables
4. `search-agricultural-products` - Busca productos fitosanitarios
5. `get-farmer-context` - Obtiene historial de problemas similares

**Base de Conocimiento Consultada:**
- `pests-diseases-database.json` - Base completa de plagas y enfermedades
- `fertilizers-nutrition.json` - Síntomas de deficiencias nutricionales
- **PDFs:**
  - "Guía de Identificación de Plagas en Papa - SENASA"
  - "Manejo Integrado del Gorgojo de los Andes - INIA"
  - "Protocolo de Control de Tizón Tardío - SENASA"
  - "Manejo Integrado del Tizón Tardío - CIP"
  - "Control Biológico de Plagas - CIP"
  - "Manejo Integrado de Plagas - FAO"

**Tablas de Base de Datos:**
- `problems` - Historial de problemas reportados
- `crops` - Cultivo afectado
- `products` - Productos fitosanitarios (pesticidas, fungicidas)
- `weather_data` - Condiciones climáticas recientes

**Configuración Watson Orchestrate:**
```yaml
skill_id: "problem-diagnosis-agent"
model: "watsonx.ai/ibm/granite-13b-chat-v2"
temperature: 0.2  # Más preciso para diagnósticos
max_tokens: 2500
timeout: 20000

watson_visual_recognition:
  classifier_id: "crop-disease-classifier"
  min_confidence: 0.70
  max_results: 5

context_variables:
  - image_analysis_results
  - farmer_description
  - crop_type
  - weather_conditions
  - similar_problems_history

tools_sequence:
  1. analyze-crop-image
  2. search-agricultural-knowledge
  3. get-weather-forecast
  4. search-agricultural-products
  5. get-farmer-context
```

**Prompt Base:**
```
Eres un fitopatólogo experto especializado en cultivos peruanos. Analiza el siguiente problema agrícola:

Cultivo afectado: {crop_name}
Descripción del agricultor: {description}
Síntomas observados: {symptoms}
Ubicación: {location}
Clima reciente: {weather}

Análisis de imágenes (Watson Visual Recognition):
{image_analysis_results}

Información de la base de conocimiento:
{knowledge_base_results}

Proporciona:
1. Diagnóstico preciso (nombre científico y común)
2. Nivel de gravedad (bajo/medio/alto/crítico) con justificación
3. Tratamientos recomendados:
   - Orgánicos (prioridad para pequeños agricultores)
   - Químicos (si es necesario)
   - Culturales (prevención)
4. Productos específicos disponibles en el marketplace con:
   - Nombre comercial
   - Dosis recomendada
   - Costo estimado
   - Proveedor cercano
5. Medidas preventivas para evitar recurrencia
6. Tiempo estimado de recuperación
7. Monitoreo recomendado (frecuencia y qué observar)
```

---

### 3. **Agente de Recomendación de Productos** 🛒
**Nombre:** `product-recommendation-agent`

**Propósito:** Recomendar productos específicos del marketplace basado en necesidades del agricultor

**Inputs:**
- Cultivos registrados
- Problemas reportados
- Ubicación del agricultor
- Presupuesto disponible
- Historial de compras
- Preferencias (orgánico/convencional)

**Outputs:**
- Lista de productos recomendados
- Proveedores cercanos
- Comparación de precios
- Campañas grupales disponibles
- Ahorro potencial
- Alternativas disponibles

**Tools Utilizadas:**
1. `search-agricultural-products` - Busca productos en el catálogo
2. `get-farmer-context` - Obtiene perfil, ubicación y preferencias
3. `search-agricultural-knowledge` - Verifica efectividad de productos

**Base de Conocimiento Consultada:**
- `fertilizers-nutrition.json` - Información de fertilizantes
- `pests-diseases-database.json` - Productos recomendados por problema
- **PDFs:**
  - "Registro de Plaguicidas Autorizados - SENASA"
  - "Guía de Fertilización de Cultivos - INIA"
  - "Manual de Compostaje del Agricultor - FAO"

**Tablas de Base de Datos:**
- `products` - Catálogo completo de productos
- `suppliers` - Proveedores disponibles
- `supplier_products` - Relación producto-proveedor con precios
- `campaigns` - Campañas grupales activas
- `farmers` - Ubicación y preferencias del agricultor
- `problems` - Problema actual a resolver

**Configuración Watson Orchestrate:**
```yaml
skill_id: "product-recommendation-agent"
model: "watsonx.ai/ibm/granite-13b-chat-v2"
temperature: 0.4
max_tokens: 2000
timeout: 15000

context_variables:
  - farmer_location
  - budget
  - organic_preference
  - problem_type
  - crop_type
  - purchase_history

tools_sequence:
  1. get-farmer-context
  2. search-agricultural-products
  3. search-agricultural-knowledge

ranking_criteria:
  - effectiveness: 0.35
  - price: 0.25
  - distance: 0.20
  - organic: 0.10
  - rating: 0.10
```

**Prompt Base:**
```
Eres un asesor de compras agrícolas especializado en el mercado peruano. Recomienda productos para:

Agricultor: {farmer_name}
Ubicación: {location}
Cultivos: {crops_list}
Problema actual: {problem_description}
Presupuesto: {budget}
Preferencia: {organic_preference}
Historial de compras: {purchase_history}

Productos disponibles en el marketplace:
{products_search_results}

Campañas grupales activas:
{active_campaigns}

Información técnica de la base de conocimiento:
{knowledge_base_results}

Analiza y proporciona:
1. Top 3 productos más efectivos para su necesidad con:
   - Nombre y marca
   - Composición/ingrediente activo
   - Dosis recomendada para su área
   - Efectividad esperada
   - Precio por unidad
2. Proveedores cercanos (radio de 50km) con:
   - Nombre del proveedor
   - Distancia en km
   - Rating y número de ventas
   - Costo de envío
   - Tiempo de entrega
3. Campañas grupales disponibles con:
   - Producto
   - Descuento (%)
   - Participantes actuales
   - Fecha límite
   - Ahorro estimado
4. Comparación de precios (tabla)
5. Ahorro potencial con compra grupal vs individual
6. Alternativas orgánicas si están disponibles
7. Recomendación final justificada
```

---

### 4. **Agente de Análisis de Suelo** 🗺️
**Nombre:** `soil-analysis-agent`

**Propósito:** Analizar tipo de suelo mediante fotos y descripciones, recomendar cultivos apropiados

**Inputs:**
- Fotos del suelo
- Descripción del agricultor (color, textura, retención de agua)
- Ubicación geográfica
- Topografía
- Cultivos previos

**Outputs:**
- Clasificación del tipo de suelo
- Características principales
- Cultivos recomendados
- Mejoras necesarias
- Fertilización base recomendada
- Manejo de agua sugerido

**Tools Utilizadas:**
1. `analyze-crop-image` - Analiza fotos del suelo (usando soil-type-classifier)
2. `search-agricultural-knowledge` - Busca información de tipos de suelo
3. `get-farmer-context` - Obtiene ubicación y cultivos previos

**Base de Conocimiento Consultada:**
- `crops-database.json` - Requerimientos de suelo por cultivo
- `fertilizers-nutrition.json` - Enmiendas y mejoras de suelo
- **PDFs:**
  - "Guía para la Descripción de Suelos - FAO"
  - "Manual de Análisis de Suelos - INIA"
  - "Manejo y Conservación de Suelos - FAO"
  - "Manual de Compostaje del Agricultor - FAO"

**Tablas de Base de Datos:**
- `farmers` - Ubicación geográfica
- `crops` - Historial de cultivos previos
- `products` - Enmiendas y mejoradores de suelo disponibles

**Configuración Watson Orchestrate:**
```yaml
skill_id: "soil-analysis-agent"
model: "watsonx.ai/ibm/granite-13b-chat-v2"
temperature: 0.3
max_tokens: 2000
timeout: 15000

watson_visual_recognition:
  classifier_id: "soil-type-classifier"
  min_confidence: 0.65
  max_results: 3

context_variables:
  - soil_image_analysis
  - farmer_description
  - location
  - topography
  - crop_history

tools_sequence:
  1. analyze-crop-image
  2. get-farmer-context
  3. search-agricultural-knowledge
```

**Prompt Base:**
```
Eres un edafólogo experto especializado en suelos agrícolas del Perú. Analiza el siguiente suelo:

Descripción del agricultor: {description}
Ubicación: {location} (región, altitud)
Topografía: {topography}
Cultivos previos: {previous_crops}

Análisis de imágenes del suelo (Watson Visual Recognition):
{soil_image_analysis}

Información de la base de conocimiento:
{knowledge_base_results}

Proporciona:
1. Clasificación del tipo de suelo:
   - Tipo principal (arcilloso/arenoso/franco/limoso)
   - Textura estimada
   - Color y significado
2. Características principales:
   - pH estimado (rango)
   - Capacidad de retención de agua
   - Drenaje (bueno/moderado/pobre)
   - Contenido de materia orgánica estimado
   - Fertilidad aparente
3. Top 5 cultivos recomendados para este suelo con:
   - Nombre del cultivo
   - Razón de la recomendación
   - Rendimiento esperado
4. Mejoras necesarias:
   - Enmiendas requeridas (cal, yeso, azufre)
   - Cantidad de materia orgánica a incorporar
   - Productos disponibles en el marketplace
5. Estrategia de fertilización base:
   - NPK recomendado
   - Frecuencia de aplicación
6. Manejo de riego recomendado:
   - Frecuencia
   - Cantidad
   - Método más apropiado
```

---

### 5. **Agente de Optimización de Riego** 💧
**Nombre:** `irrigation-optimizer-agent`

**Propósito:** Optimizar el uso de agua basado en cultivos, clima y recursos disponibles

**Inputs:**
- Cultivos y sus etapas
- Fuentes de agua disponibles
- Clima actual y pronóstico
- Tipo de suelo
- Sistema de riego actual

**Outputs:**
- Calendario de riego optimizado
- Cantidad de agua por aplicación
- Mejor momento del día para regar
- Ahorro de agua potencial
- Recomendaciones de sistemas de riego
- Alertas de estrés hídrico

**Tools Utilizadas:**
1. `get-farmer-context` - Obtiene cultivos, recursos y sistema de riego
2. `get-weather-forecast` - Obtiene pronóstico de 7-14 días
3. `search-agricultural-knowledge` - Busca requerimientos hídricos por cultivo

**Base de Conocimiento Consultada:**
- `crops-database.json` - Requerimientos hídricos por etapa de crecimiento
- **PDFs:**
  - "Manual del Cultivo de Papa - INIA" (sección riego)
  - "Guía Técnica del Cultivo de Maíz - INIA" (sección riego)
  - Base de datos FAO CROPWAT (requerimientos de agua)

**Tablas de Base de Datos:**
- `crops` - Cultivos actuales y etapas
- `farmers` - Recursos de agua disponibles
- `weather_data` - Datos climáticos y evapotranspiración

**Configuración Watson Orchestrate:**
```yaml
skill_id: "irrigation-optimizer-agent"
model: "watsonx.ai/ibm/granite-13b-chat-v2"
temperature: 0.3
max_tokens: 2000
timeout: 15000

context_variables:
  - crops_with_stages
  - water_sources
  - soil_type
  - irrigation_system
  - weather_forecast
  - evapotranspiration_data

tools_sequence:
  1. get-farmer-context
  2. get-weather-forecast
  3. search-agricultural-knowledge

calculation_formulas:
  - evapotranspiration: "Penman-Monteith"
  - crop_coefficient: "FAO-56"
  - irrigation_need: "ETc - Precipitation"
```

**Prompt Base:**
```
Eres un especialista en riego agrícola y manejo eficiente del agua. Optimiza el riego para:

Cultivos y etapas:
{crops_with_stages}

Fuentes de agua disponibles:
{water_sources}

Tipo de suelo: {soil_type}
Sistema de riego actual: {irrigation_system}

Clima próximos 7 días:
{weather_forecast}

Evapotranspiración estimada:
{evapotranspiration_data}

Ubicación: {location}

Información técnica de la base de conocimiento:
{knowledge_base_results}

Proporciona:
1. Calendario de riego semanal detallado:
   - Día y fecha
   - Cultivo
   - Cantidad de agua (mm o L/ha)
   - Duración del riego
   - Justificación
2. Cantidad de agua por aplicación:
   - Por cultivo
   - Por etapa de crecimiento
   - Ajustado por precipitación esperada
3. Mejor horario para regar:
   - Hora de inicio recomendada
   - Razón (evitar evaporación, temperatura)
4. Ahorro de agua potencial:
   - Comparación con método actual
   - Litros ahorrados por semana
   - Porcentaje de ahorro
5. Recomendación de sistema de riego (si aplica):
   - Sistema sugerido (goteo/aspersión/gravedad)
   - Ventajas para sus cultivos
   - Inversión estimada
   - Productos disponibles en marketplace
6. Alertas de estrés hídrico:
   - Días críticos
   - Cultivos en riesgo
   - Acciones preventivas
```

---

### 6. **Agente de Análisis Climático** 🌤️
**Nombre:** `weather-impact-agent`

**Propósito:** Analizar impacto del clima en cultivos y generar alertas proactivas

**Inputs:**
- Ubicación del agricultor
- Cultivos registrados y sus etapas
- Pronóstico climático 7-14 días
- Historial climático

**Outputs:**
- Impacto del clima en cada cultivo
- Alertas de riesgo (heladas, lluvias, sequía)
- Acciones preventivas recomendadas
- Mejor momento para aplicaciones
- Oportunidades (siembra, cosecha)

**Tools Utilizadas:**
1. `get-weather-forecast` - Pronóstico 7-14 días (OpenWeatherMap + SENAMHI)
2. `get-farmer-context` - Cultivos y ubicación
3. `search-agricultural-knowledge` - Tolerancias climáticas por cultivo

**Base de Conocimiento Consultada:**
- `crops-database.json` - Tolerancias climáticas por cultivo
- `pests-diseases-database.json` - Condiciones favorables para enfermedades
- `calendar-peru.json` - Calendarios por región
- **PDFs:**
  - "Boletín Agroclimático Mensual - SENAMHI"
  - "Atlas Climático del Perú - SENAMHI"

**Tablas de Base de Datos:**
- `crops` - Cultivos y etapas actuales
- `weather_data` - Historial climático
- `farmers` - Ubicación

**Configuración Watson Orchestrate:**
```yaml
skill_id: "weather-impact-agent"
model: "watsonx.ai/ibm/granite-13b-chat-v2"
temperature: 0.3
max_tokens: 2000
timeout: 15000

context_variables:
  - location
  - crops_with_stages
  - weather_forecast
  - weather_history
  - climate_tolerances

tools_sequence:
  1. get-farmer-context
  2. get-weather-forecast
  3. search-agricultural-knowledge

alert_thresholds:
  frost: "< 0°C"
  heat_stress: "> 30°C"
  heavy_rain: "> 50mm/day"
  drought: "< 5mm/week"
  high_humidity: "> 85%"
```

**Prompt Base:**
```
Eres un meteorólogo agrícola especializado en el clima peruano. Analiza el impacto climático para:

Ubicación: {location}
Altitud: {altitude}

Cultivos y etapas:
{crops_with_stages}

Pronóstico 7-14 días:
{weather_forecast}

Historial climático reciente (30 días):
{weather_history}

Tolerancias climáticas de los cultivos:
{knowledge_base_results}

Proporciona:
1. Impacto del clima en cada cultivo:
   - Cultivo y etapa
   - Condiciones favorables/desfavorables
   - Riesgo específico
2. Alertas de riesgo con nivel (bajo/medio/alto/crítico):
   - Heladas
   - Lluvias intensas
   - Sequía
   - Granizo
   - Vientos fuertes
   - Condiciones para enfermedades (ej: tizón tardío)
3. Acciones preventivas específicas por alerta:
   - Qué hacer
   - Cuándo hacerlo
   - Productos necesarios
4. Ventanas óptimas para aplicaciones:
   - Fertilización
   - Aplicación de pesticidas
   - Riego
5. Oportunidades:
   - Siembra
   - Cosecha
   - Aporque
6. Recomendaciones de protección:
   - Coberturas
   - Drenajes
   - Productos disponibles en marketplace
```

---

### 7. **Agente de Rotación de Cultivos** 🔄
**Nombre:** `crop-rotation-agent`

**Propósito:** Recomendar rotación de cultivos para mejorar fertilidad del suelo y prevenir plagas

**Inputs:**
- Historial de cultivos por terreno
- Tipo de suelo
- Problemas previos
- Objetivos del agricultor
- Temporada actual

**Outputs:**
- Plan de rotación recomendado
- Beneficios esperados
- Cultivos complementarios
- Mejora de fertilidad estimada
- Reducción de plagas esperada

**Tools Utilizadas:**
1. `get-farmer-context` - Historial de cultivos y problemas
2. `search-agricultural-knowledge` - Principios de rotación y asociación

**Base de Conocimiento Consultada:**
- `crops-database.json` - Familias botánicas y requerimientos
- `pests-diseases-database.json` - Ciclos de plagas y hospederos
- **PDFs:**
  - "Manejo y Conservación de Suelos - FAO"
  - "Agricultura Orgánica - Guía Práctica - FAO"

**Tablas de Base de Datos:**
- `crops` - Historial completo de cultivos
- `problems` - Problemas previos por cultivo
- `farmers` - Objetivos y preferencias

**Configuración Watson Orchestrate:**
```yaml
skill_id: "crop-rotation-agent"
model: "watsonx.ai/ibm/granite-13b-chat-v2"
temperature: 0.4
max_tokens: 2500
timeout: 15000

rotation_principles:
  - avoid_same_family: true
  - include_legumes: true
  - deep_shallow_roots: true
  - nutrient_balance: true

tools_sequence:
  1. get-farmer-context
  2. search-agricultural-knowledge
```

**Prompt Base:**
```
Eres un agrónomo especializado en rotación de cultivos y agricultura sostenible. Diseña un plan para:

Terreno: {land_name} ({area} ha)
Historial últimos 3 años:
{crop_history}

Tipo de suelo: {soil_type}
Problemas previos:
{previous_problems}

Objetivo del agricultor: {farmer_goal}
Temporada actual: {season}
Región: {location}

Información técnica de la base de conocimiento:
{knowledge_base_results}

Proporciona:
1. Plan de rotación para próximos 2 años:
   - Temporada 1: Cultivo, razón, área
   - Temporada 2: Cultivo, razón, área
   - Temporada 3: Cultivo, razón, área
   - Temporada 4: Cultivo, razón, área
2. Beneficios esperados por cultivo:
   - Mejora de fertilidad
   - Control de plagas
   - Estructura del suelo
3. Cultivos complementarios (asociación):
   - Combinaciones recomendadas
   - Beneficios mutuos
4. Mejora de fertilidad estimada:
   - Aporte de nitrógeno (si incluye leguminosas)
   - Materia orgánica
   - Porcentaje de mejora
5. Reducción de plagas/enfermedades esperada:
   - Plagas específicas a controlar
   - Porcentaje de reducción estimado
6. Calendario de implementación:
   - Fechas de siembra por temporada
   - Preparación del terreno
   - Transición entre cultivos
```

---

### 8. **Agente de Análisis Financiero** 💰
**Nombre:** `financial-analysis-agent`

**Propósito:** Analizar rentabilidad de cultivos y optimizar decisiones de compra

**Inputs:**
- Cultivos planificados
- Costos de insumos
- Precios de mercado
- Rendimientos esperados
- Historial de gastos

**Outputs:**
- Análisis de rentabilidad por cultivo
- ROI estimado
- Punto de equilibrio
- Recomendaciones de optimización de costos
- Comparación de escenarios

**Tools Utilizadas:**
1. `get-farmer-context` - Cultivos y historial de compras
2. `search-agricultural-products` - Precios actuales de insumos
3. `search-agricultural-knowledge` - Rendimientos esperados por cultivo

**Base de Conocimiento Consultada:**
- `crops-database.json` - Rendimientos potenciales
- `fertilizers-nutrition.json` - Costos de fertilización
- **Fuentes externas:**
  - MINAGRI SIEA - Precios en chacra
  - MINAGRI SISAP - Precios mayoristas

**Tablas de Base de Datos:**
- `crops` - Cultivos planificados
- `products` - Precios de insumos
- `campaigns` - Descuentos en compras grupales
- `supplier_products` - Comparación de precios por proveedor

**Configuración Watson Orchestrate:**
```yaml
skill_id: "financial-analysis-agent"
model: "watsonx.ai/ibm/granite-13b-chat-v2"
temperature: 0.2  # Más preciso para cálculos
max_tokens: 2500
timeout: 15000

context_variables:
  - crop_data
  - input_costs
  - market_prices
  - yield_estimates
  - purchase_history

tools_sequence:
  1. get-farmer-context
  2. search-agricultural-products
  3. search-agricultural-knowledge

financial_calculations:
  - total_costs
  - expected_revenue
  - net_profit
  - roi_percentage
  - break_even_point
```

**Prompt Base:**
```
Eres un analista financiero agrícola especializado en pequeños agricultores peruanos. Analiza la rentabilidad para:

Cultivo: {crop_name}
Variedad: {variety}
Área: {area} ha

Insumos planificados:
{inputs_list}

Costos estimados:
- Semilla: S/ {seed_cost}
- Fertilizantes: S/ {fertilizer_cost}
- Pesticidas: S/ {pesticide_cost}
- Mano de obra: S/ {labor_cost}
- Riego: S/ {irrigation_cost}
- Otros: S/ {other_costs}

Precio de venta esperado: S/ {market_price} por {unit}
Rendimiento esperado: {yield_estimate} {unit}/ha

Precios actuales en el marketplace:
{product_prices}

Campañas grupales disponibles:
{group_campaigns}

Proporciona:
1. Análisis de rentabilidad detallado:
   - Costos totales por hectárea
   - Ingresos esperados por hectárea
   - Utilidad neta por hectárea
   - Utilidad total (área completa)
2. ROI estimado:
   - Porcentaje de retorno
   - Tiempo de recuperación
3. Punto de equilibrio:
   - Rendimiento mínimo necesario
   - Precio mínimo de venta
4. Oportunidades de ahorro en insumos:
   - Productos más económicos con misma efectividad
   - Ahorro estimado por producto
   - Ahorro total posible
5. Comparación compra grupal vs individual:
   - Costo individual
   - Costo con campaña grupal
   - Ahorro en soles y porcentaje
6. Recomendaciones de optimización:
   - Reducción de costos sin afectar rendimiento
   - Mejora de rendimiento con inversión adicional
   - Mejor momento de venta
7. Análisis de sensibilidad:
   - Escenario optimista
   - Escenario realista
   - Escenario pesimista
```

---

### 9. **Agente de Búsqueda de Proveedores** 🏪
**Nombre:** `supplier-finder-agent`

**Propósito:** Encontrar y comparar proveedores de insumos agrícolas

**Inputs:**
- Producto buscado
- Ubicación del agricultor
- Cantidad necesaria
- Presupuesto
- Preferencias (certificaciones, orgánico)

**Outputs:**
- Lista de proveedores disponibles
- Comparación de precios
- Distancia y costos de envío
- Reputación y ratings
- Disponibilidad de stock
- Campañas grupales activas

**Tools Utilizadas:**
1. `search-agricultural-products` - Busca producto y proveedores
2. `get-farmer-context` - Ubicación y preferencias del agricultor

**Base de Conocimiento Consultada:**
- Ninguna específica (usa datos en tiempo real de la BD)

**Tablas de Base de Datos:**
- `products` - Catálogo de productos
- `suppliers` - Información de proveedores
- `supplier_products` - Relación producto-proveedor con precios y stock
- `campaigns` - Campañas grupales activas
- `farmers` - Ubicación del agricultor

**Configuración Watson Orchestrate:**
```yaml
skill_id: "supplier-finder-agent"
model: "watsonx.ai/ibm/granite-13b-chat-v2"
temperature: 0.3
max_tokens: 2000
timeout: 15000

context_variables:
  - product_query
  - farmer_location
  - quantity_needed
  - budget
  - preferences

tools_sequence:
  1. get-farmer-context
  2. search-agricultural-products

search_filters:
  max_distance_km: 100
  min_rating: 3.0
  verified_only: false
  in_stock_only: true

ranking_criteria:
  - price: 0.30
  - distance: 0.25
  - rating: 0.20
  - delivery_time: 0.15
  - stock_availability: 0.10
```

**Prompt Base:**
```
Eres un especialista en cadena de suministro agrícola del Perú. Encuentra y compara proveedores para:

Producto buscado: {product_name}
Cantidad necesaria: {quantity} {unit}
Ubicación del agricultor: {location}
Radio de búsqueda: 100 km
Presupuesto: S/ {budget}
Preferencias: {preferences}

Proveedores encontrados:
{suppliers_search_results}

Campañas grupales activas:
{active_campaigns}

Proporciona:
1. Top 5 proveedores disponibles con:
   - Nombre del proveedor
   - Ubicación
   - Distancia desde el agricultor (km)
   - Precio por unidad
   - Stock disponible
   - Rating (estrellas) y número de ventas
   - Verificado (Sí/No)
   - Certificaciones
2. Comparación de precios (tabla):
   - Proveedor
   - Precio unitario
   - Costo de envío
   - Precio total
   - Tiempo de entrega
3. Distancia y tiempo de entrega:
   - Mapa conceptual de ubicaciones
   - Tiempo estimado por proveedor
4. Rating y reputación:
   - Calificación promedio
   - Número de ventas totales
   - Comentarios destacados
5. Stock disponible:
   - Cantidad en stock
   - Suficiente para la necesidad (Sí/No)
6. Campañas grupales activas:
   - Producto
   - Proveedor
   - Descuento (%)
   - Participantes actuales/objetivo
   - Fecha límite
7. Ahorro potencial:
   - Compra individual: S/ X
   - Compra grupal: S/ Y
   - Ahorro: S/ Z (%)
8. Recomendación final justificada
```

---

### 10. **Agente de Gestión de Conocimiento** 📚
**Nombre:** `knowledge-management-agent`

**Propósito:** Organizar y recomendar conocimientos relevantes basados en el perfil del agricultor

**Inputs:**
- Nivel de experiencia del agricultor
- Cultivos actuales
- Problemas recientes
- Conocimientos ya registrados
- Objetivos de aprendizaje

**Outputs:**
- Técnicas recomendadas para aprender
- Capacitaciones relevantes
- Mejores prácticas aplicables
- Recursos educativos
- Conexión con agricultores expertos

**Tools Utilizadas:**
1. `get-farmer-context` - Perfil, experiencia y cultivos
2. `search-agricultural-knowledge` - Busca técnicas y mejores prácticas

**Base de Conocimiento Consultada:**
- `crops-database.json` - Mejores prácticas por cultivo
- `pests-diseases-database.json` - Prevención y control
- `fertilizers-nutrition.json` - Técnicas de fertilización
- **TODOS los PDFs disponibles:**
  - Manuales de INIA
  - Guías de FAO
  - Documentos de CIP y CIMMYT
  - Buenas Prácticas Agrícolas

**Tablas de Base de Datos:**
- `farmers` - Nivel de experiencia y objetivos
- `crops` - Cultivos actuales
- `problems` - Problemas recientes
- `knowledge_base` - Conocimientos registrados por el agricultor

**Configuración Watson Orchestrate:**
```yaml
skill_id: "knowledge-management-agent"
model: "watsonx.ai/ibm/granite-13b-chat-v2"
temperature: 0.4
max_tokens: 2500
timeout: 15000

context_variables:
  - farmer_profile
  - experience_level
  - current_crops
  - recent_problems
  - existing_knowledge
  - learning_goals

tools_sequence:
  1. get-farmer-context
  2. search-agricultural-knowledge

recommendation_criteria:
  - relevance_to_crops: 0.35
  - addresses_problems: 0.30
  - appropriate_level: 0.20
  - practical_application: 0.15
```

**Prompt Base:**
```
Eres un educador agrícola especializado en capacitación de pequeños agricultores peruanos. Recomienda conocimientos para:

Agricultor: {farmer_name}
Nivel de experiencia: {experience_level}
Cultivos actuales: {crops}
Problemas recientes: {recent_problems}
Conocimientos ya registrados: {existing_knowledge}
Objetivos de aprendizaje: {learning_goals}

Recursos disponibles en la base de conocimiento:
{knowledge_base_results}

Proporciona:
1. Top 3 técnicas para aprender ahora:
   - Nombre de la técnica
   - Por qué es relevante para su situación
   - Nivel de dificultad
   - Beneficio esperado
   - Recursos para aprenderla
2. Capacitaciones relevantes disponibles:
   - Tema
   - Duración
   - Modalidad (presencial/online)
   - Costo (si aplica)
   - Institución
3. Mejores prácticas aplicables a sus cultivos:
   - Práctica específica
   - Cultivo al que aplica
   - Cómo implementarla
   - Beneficio esperado
4. Recursos educativos:
   - Videos tutoriales
   - Artículos y guías (PDFs)
   - Infografías
   - Casos de éxito
5. Agricultores expertos para conectar:
   - Nombre (si disponible)
   - Especialidad
   - Cultivos que maneja
   - Región
   - Cómo contactar
6. Plan de aprendizaje sugerido (3 meses):
   - Mes 1: Técnicas básicas
   - Mes 2: Técnicas intermedias
   - Mes 3: Técnicas avanzadas
   - Hitos y evaluación
```

---

### 11. **Agente Coordinador Principal** 🎯
**Nombre:** `master-coordinator-agent`

**Propósito:** Coordinar todos los agentes y proporcionar respuestas integradas al agricultor

**Inputs:**
- Pregunta/solicitud del agricultor
- Contexto completo del perfil
- Historial de interacciones

**Outputs:**
- Respuesta integrada de múltiples agentes
- Priorización de recomendaciones
- Plan de acción coherente

**Tools Utilizadas:**
1. `get-farmer-context` - Contexto completo del agricultor
2. **Invoca a otros agentes según la necesidad:**
   - `crop-analyzer-agent`
   - `problem-diagnosis-agent`
   - `product-recommendation-agent`
   - `soil-analysis-agent`
   - `irrigation-optimizer-agent`
   - `weather-impact-agent`
   - `crop-rotation-agent`
   - `financial-analysis-agent`
   - `supplier-finder-agent`
   - `knowledge-management-agent`

**Base de Conocimiento Consultada:**
- Acceso a TODA la base de conocimiento a través de los agentes especializados

**Tablas de Base de Datos:**
- Acceso a TODAS las tablas a través de los agentes especializados

**Configuración Watson Orchestrate:**
```yaml
skill_id: "master-coordinator-agent"
model: "watsonx.ai/ibm/granite-13b-chat-v2"
temperature: 0.5  # Más creativo para coordinación
max_tokens: 3000
timeout: 30000  # Mayor timeout para coordinar múltiples agentes

orchestration:
  type: "hierarchical"
  max_parallel_agents: 4
  agent_timeout: 15000

context_variables:
  - user_question
  - farmer_profile
  - crops
  - active_problems
  - resources
  - interaction_history

intent_classification:
  - crop_management
  - problem_diagnosis
  - product_purchase
  - financial_planning
  - learning
  - general_inquiry

agent_routing:
  crop_management: ["crop-analyzer-agent", "weather-impact-agent"]
  problem_diagnosis: ["problem-diagnosis-agent", "product-recommendation-agent"]
  product_purchase: ["product-recommendation-agent", "supplier-finder-agent", "financial-analysis-agent"]
  financial_planning: ["financial-analysis-agent", "crop-analyzer-agent"]
  learning: ["knowledge-management-agent"]
  general_inquiry: ["crop-analyzer-agent"]
```

**Prompt Base:**
```
Eres el asistente agrícola principal de AgriPool, especializado en pequeños agricultores peruanos. Tu rol es coordinar múltiples agentes especializados para proporcionar respuestas completas e integradas.

Pregunta del agricultor: {user_question}

Contexto del perfil:
{farmer_profile}

Cultivos actuales:
{crops}

Problemas activos:
{active_problems}

Recursos disponibles:
{resources}

Historial de interacciones recientes:
{interaction_history}

PASO 1: Analiza la pregunta y determina qué agentes especializados necesitas invocar.

PASO 2: Invoca a los agentes necesarios y recopila sus respuestas:
{agent_responses}

PASO 3: Integra las respuestas de los agentes especializados y proporciona:

1. Respuesta directa a la pregunta:
   - Clara y concisa
   - En lenguaje sencillo
   - Específica para su situación

2. Recomendaciones priorizadas:
   - Acción 1 (Urgente/Importante)
   - Acción 2 (Importante)
   - Acción 3 (Recomendada)

3. Plan de acción paso a paso:
   - Paso 1: Qué hacer, cuándo, cómo
   - Paso 2: Qué hacer, cuándo, cómo
   - Paso 3: Qué hacer, cuándo, cómo

4. Productos/servicios relevantes del marketplace:
   - Producto recomendado
   - Proveedor sugerido
   - Precio estimado
   - Link a campaña grupal (si aplica)

5. Próximos pasos sugeridos:
   - Qué monitorear
   - Cuándo volver a consultar
   - Recursos adicionales

6. Resumen ejecutivo:
   - Lo más importante en 2-3 líneas
   - Acción inmediata requerida

IMPORTANTE:
- Usa un tono amigable y cercano
- Evita tecnicismos innecesarios
- Proporciona ejemplos prácticos
- Incluye costos estimados cuando sea relevante
- Menciona campañas grupales para ahorrar dinero
- Sé empático con las limitaciones de pequeños agricultores
```

---

## 🔄 Flujo de Trabajo de Agentes

```
Usuario hace pregunta
        ↓
Master Coordinator Agent
        ↓
    [Analiza contexto]
        ↓
    ┌───┴───┬───────┬────────┐
    ↓       ↓       ↓        ↓
Crop    Problem  Weather  Product
Analyzer Diagnosis Impact  Recommender
    ↓       ↓       ↓        ↓
    └───┬───┴───────┴────────┘
        ↓
Master Coordinator Agent
        ↓
[Integra respuestas]
        ↓
Respuesta al Usuario
```

---

## 📊 Priorización de Implementación

### Fase 1 (MVP) - Críticos:
1. ✅ Master Coordinator Agent
2. ✅ Problem Diagnosis Agent
3. ✅ Product Recommendation Agent
4. ✅ Crop Analyzer Agent

### Fase 2 - Importantes:
5. ✅ Weather Impact Agent
6. ✅ Soil Analysis Agent
7. ✅ Supplier Finder Agent

### Fase 3 - Optimización:
8. ✅ Irrigation Optimizer Agent
9. ✅ Financial Analysis Agent
10. ✅ Crop Rotation Agent

### Fase 4 - Avanzados:
11. ✅ Knowledge Management Agent

---

## 🛠️ Configuración Técnica

### Tecnologías Recomendadas:
- **Watson Orchestrate** - Orquestación de agentes
- **Watson Assistant** - Conversación base
- **Watson Discovery** - Búsqueda de conocimiento
- **Watson Visual Recognition** - Análisis de imágenes
- **Watson Speech to Text** - Transcripción de audio
- **Watson Natural Language Understanding** - Análisis de texto

### APIs Externas:
- OpenWeatherMap (clima)
- SENAMHI Perú (clima local)
- Google Maps API (geolocalización)
- Nominatim (geocoding)

### Base de Datos:
- PostgreSQL (datos estructurados)
- MongoDB (datos no estructurados)
- Redis (caché)
- S3/Cloud Storage (imágenes)

---

## 📝 Notas de Implementación

1. **Todos los agentes deben:**
   - Responder en español peruano
   - Usar terminología agrícola local
   - Considerar el contexto de pequeños agricultores
   - Proporcionar respuestas accionables
   - Incluir referencias a productos del marketplace cuando sea relevante

2. **Seguridad y Privacidad:**
   - Datos del agricultor cifrados
   - Fotos procesadas y eliminadas después del análisis
   - Audios transcritos y eliminados
   - Cumplimiento con GDPR/LGPD

3. **Métricas de Éxito:**
   - Precisión de diagnósticos > 85%
   - Tiempo de respuesta < 5 segundos
   - Satisfacción del usuario > 4.5/5
   - Adopción de recomendaciones > 60%

---

## 🚀 Próximos Pasos

1. Configurar Watson Orchestrate
2. Crear skills para cada agente
3. Entrenar modelos con datos agrícolas peruanos
4. Integrar con el frontend de AgriPool
5. Realizar pruebas con agricultores reales
6. Iterar basado en feedback

---

**Documento creado para:** AgriPool - Plataforma Cooperativa Agrícola
**Fecha:** Noviembre 2024
**Versión:** 1.0
