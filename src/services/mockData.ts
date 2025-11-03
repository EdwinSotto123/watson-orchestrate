/**
 * Mock Data Service - Provides hardcoded data for development/demo
 */

import { ProblemAnalysisResponse } from './problemService';
import { SoilAnalysisResponse } from './soilService';

export const mockProblemAnalysis = {
  pest: {
    detectedProblem: "Pulgones (Aphidoidea)",
    confidence: 92,
    severity: "medium",
    description: "Se detectaron pulgones en las hojas del cultivo. Los pulgones son insectos pequeños que succionan la savia de las plantas, debilitándolas y transmitiendo virus.",
    symptoms: [
      "Hojas enrolladas o deformadas",
      "Presencia de melaza pegajosa",
      "Hormigas cerca de las plantas",
      "Crecimiento lento de la planta"
    ],
    treatments: [
      {
        type: "Orgánico",
        name: "Jabón potásico",
        description: "Aplicar solución de jabón potásico al 1-2% cada 3-5 días",
        effectiveness: 85
      },
      {
        type: "Biológico",
        name: "Mariquitas (Coccinellidae)",
        description: "Introducir mariquitas depredadoras naturales de pulgones",
        effectiveness: 90
      },
      {
        type: "Químico",
        name: "Imidacloprid",
        description: "Insecticida sistémico, usar solo en casos graves",
        effectiveness: 95
      }
    ],
    prevention: [
      "Monitorear regularmente las plantas",
      "Eliminar malezas que sirven de hospedero",
      "Mantener plantas sanas con buen riego y nutrición",
      "Usar plantas trampa como capuchinas"
    ],
    recommendedProducts: [
      {
        name: "Jabón Potásico Ecológico 1L",
        price: 25.00,
        supplier: "AgroNatural Perú",
        rating: 4.5
      },
      {
        name: "Mariquitas Vivas (100 unidades)",
        price: 45.00,
        supplier: "BioControl Andino",
        rating: 4.8
      },
      {
        name: "Imidacloprid 35% SC - 250ml",
        price: 38.00,
        supplier: "Farmagro",
        rating: 4.3
      }
    ],
    estimatedDamage: "Si no se trata, puede causar pérdidas del 20-40% en el rendimiento",
    timeToAct: "48-72 horas para tratamiento preventivo"
  } as ProblemAnalysisResponse,

  disease: {
    detectedProblem: "Tizón Tardío (Phytophthora infestans)",
    confidence: 88,
    severity: "high",
    description: "Se detectó tizón tardío, una enfermedad fúngica grave que afecta principalmente a papas y tomates. Puede destruir cultivos completos en días si no se trata.",
    symptoms: [
      "Manchas oscuras en hojas y tallos",
      "Moho blanco en el envés de las hojas",
      "Pudrición de tubérculos",
      "Olor desagradable"
    ],
    treatments: [
      {
        type: "Fungicida Preventivo",
        name: "Mancozeb 80% WP",
        description: "Aplicar cada 7-10 días antes de la infección",
        effectiveness: 80
      },
      {
        type: "Fungicida Curativo",
        name: "Metalaxil + Mancozeb",
        description: "Aplicar inmediatamente al detectar síntomas",
        effectiveness: 85
      },
      {
        type: "Cultural",
        name: "Eliminación de plantas infectadas",
        description: "Remover y quemar plantas afectadas",
        effectiveness: 70
      }
    ],
    prevention: [
      "Usar semillas certificadas",
      "Evitar riego por aspersión",
      "Mejorar ventilación entre plantas",
      "Aplicar fungicidas preventivos en época lluviosa"
    ],
    recommendedProducts: [
      {
        name: "Mancozeb 80% WP - 1kg",
        price: 42.00,
        supplier: "Bayer CropScience",
        rating: 4.6
      },
      {
        name: "Ridomil Gold MZ - 500g",
        price: 85.00,
        supplier: "Syngenta",
        rating: 4.7
      }
    ],
    estimatedDamage: "Puede causar pérdidas del 50-100% si no se controla",
    timeToAct: "Inmediato - 24 horas máximo"
  } as ProblemAnalysisResponse,

  nutrient: {
    detectedProblem: "Deficiencia de Nitrógeno",
    confidence: 90,
    severity: "medium",
    description: "Se detectó deficiencia de nitrógeno. Las hojas amarillentas (clorosis) indican falta de este nutriente esencial para el crecimiento.",
    symptoms: [
      "Hojas viejas amarillentas",
      "Crecimiento lento y raquítico",
      "Tallos delgados y débiles",
      "Menor producción de frutos"
    ],
    treatments: [
      {
        type: "Fertilizante Químico",
        name: "Urea 46%",
        description: "Aplicar 50-100 kg/ha según cultivo",
        effectiveness: 95
      },
      {
        type: "Fertilizante Orgánico",
        name: "Compost o Humus",
        description: "Incorporar 2-3 ton/ha al suelo",
        effectiveness: 75
      },
      {
        type: "Foliar",
        name: "Fertilizante foliar nitrogenado",
        description: "Aplicar cada 7-10 días hasta recuperación",
        effectiveness: 80
      }
    ],
    prevention: [
      "Análisis de suelo regular",
      "Rotación de cultivos con leguminosas",
      "Aplicación balanceada de fertilizantes",
      "Mantener materia orgánica en el suelo"
    ],
    recommendedProducts: [
      {
        name: "Urea 46% - Saco 50kg",
        price: 95.00,
        supplier: "Fertisac",
        rating: 4.4
      },
      {
        name: "Humus de Lombriz - Saco 50kg",
        price: 35.00,
        supplier: "EcoAbonos Perú",
        rating: 4.7
      },
      {
        name: "Nitrofoska Foliar - 1L",
        price: 28.00,
        supplier: "Farmagro",
        rating: 4.5
      }
    ],
    estimatedDamage: "Reducción del 30-50% en rendimiento si no se corrige",
    timeToAct: "1-2 semanas para aplicación"
  } as ProblemAnalysisResponse,
};

export const mockSoilAnalysis: SoilAnalysisResponse = {
  soilType: "Arenoso",
  confidence: 94,
  characteristics: {
    texture: "Gruesa, granos visibles",
    drainage: "Excelente - drena muy rápido",
    retention: "Baja retención de agua y nutrientes",
    workability: "Fácil de trabajar",
    color: "Marrón claro a gris"
  },
  advantages: [
    "Fácil de labrar y trabajar",
    "Buen drenaje, no se encharca",
    "Se calienta rápido en primavera",
    "Buena aireación para raíces"
  ],
  disadvantages: [
    "Baja retención de agua",
    "Baja retención de nutrientes",
    "Requiere riego frecuente",
    "Necesita más fertilización"
  ],
  recommendedCrops: [
    { name: "Zanahoria", suitability: "Excelente", icon: "🥕" },
    { name: "Papa", suitability: "Buena", icon: "🥔" },
    { name: "Espárrago", suitability: "Excelente", icon: "🌿" },
    { name: "Sandía", suitability: "Buena", icon: "🍉" },
    { name: "Cebolla", suitability: "Buena", icon: "🧅" }
  ],
  improvements: [
    {
      action: "Incorporar materia orgánica",
      description: "Agregar compost o humus 3-5 ton/ha anualmente",
      benefit: "Mejora retención de agua y nutrientes"
    },
    {
      action: "Mulching o acolchado",
      description: "Cubrir suelo con paja o restos vegetales",
      benefit: "Reduce evaporación y mejora estructura"
    },
    {
      action: "Riego por goteo",
      description: "Instalar sistema de riego eficiente",
      benefit: "Optimiza uso de agua"
    },
    {
      action: "Fertilización frecuente",
      description: "Aplicar fertilizantes en dosis pequeñas y frecuentes",
      benefit: "Evita pérdida de nutrientes por lixiviación"
    }
  ],
  recommendedProducts: [
    {
      name: "Compost Premium - Saco 50kg",
      price: 30.00,
      supplier: "EcoAbonos Perú",
      rating: 4.8
    },
    {
      name: "Kit Riego por Goteo 1 hectárea",
      price: 850.00,
      supplier: "RiegoTech",
      rating: 4.6
    },
    {
      name: "Fertilizante NPK 20-20-20 - 25kg",
      price: 75.00,
      supplier: "Fertisac",
      rating: 4.5
    }
  ]
};

/**
 * Simulate API delay for realistic experience
 */
export const simulateDelay = (ms: number): Promise<void> => {
  return new Promise(resolve => setTimeout(resolve, ms));
};
