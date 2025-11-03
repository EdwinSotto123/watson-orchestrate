import React, { createContext, useContext, useState, useEffect } from "react";
import { toast } from "sonner";

interface Campaign {
  id: string;
  product: string;
  category: string;
  imageUrl: string;
  current: number;
  total: number;
  priceTarget: number;
  priceRetail: number;
  distance: string;
  daysLeft: number;
  hoursLeft?: number;
  status: "active" | "voting-location" | "voting-provider" | "delivery" | "completed";
  statusLabel: string;
  statusColor: string;
  isParticipating: boolean;
  participants: number;
  minParticipants?: number;
  maxParticipants?: number;
  myQuantity?: number;
  myVotingPower?: number;
  locationVotes?: { name: string; votes: number }[];
  providerVotes?: { name: string; votes: number }[];
  userVotedLocation?: boolean;
  userVotedProvider?: boolean;
  selectedLocation?: string;
  selectedProvider?: string;
  deliveryPoint?: string;
  deliveryCoordinator?: string;
  coordinatorRating?: number;
  createdBy?: string;
  description?: string;
}

interface ProviderProduct {
  id: string;
  product: string;
  category: string;
  imageUrl: string;
  price: number;
  priceRetail: number;
  stock: number;
  minOrder: number;
  provider: {
    name: string;
    rating: number;
    totalSales: number;
    verified: boolean;
    location: string;
  };
  distance: string;
  description: string;
  specifications?: string[];
}

interface Crop {
  id: string;
  name: string;
  variety: string;
  area: number; // hectáreas
  plantingDate: string;
  harvestDate?: string;
  stage: "planning" | "planted" | "growing" | "flowering" | "harvesting" | "harvested";
  notes?: string;
}

interface Knowledge {
  id: string;
  title: string;
  category: "technique" | "training" | "experience" | "certification";
  description: string;
  dateAcquired: string;
  source?: string;
}

interface Tool {
  id: string;
  name: string;
  type: "tractor" | "plow" | "sprayer" | "harvester" | "irrigation" | "other";
  brand?: string;
  model?: string;
  yearAcquired?: string;
  condition: "excellent" | "good" | "fair" | "poor";
  notes?: string;
}

interface Animal {
  id: string;
  type: "cattle" | "sheep" | "goat" | "pig" | "chicken" | "guinea-pig" | "other";
  breed?: string;
  quantity: number;
  purpose: "meat" | "milk" | "eggs" | "wool" | "work" | "breeding";
  notes?: string;
}

interface WaterSource {
  id: string;
  type: "river" | "well" | "reservoir" | "rain" | "irrigation-canal" | "spring" | "other";
  name: string;
  capacity?: number; // litros o m3
  reliability: "permanent" | "seasonal" | "occasional";
  quality: "excellent" | "good" | "fair" | "poor";
  notes?: string;
}

interface Storage {
  id: string;
  type: "silo" | "warehouse" | "barn" | "shed" | "cold-storage" | "other";
  name: string;
  capacity: number; // m3 o toneladas
  currentUse?: string;
  condition: "excellent" | "good" | "fair" | "poor";
  notes?: string;
}

interface Land {
  id: string;
  name: string;
  area: number; // hectáreas
  soilType: "clay" | "sandy" | "loamy" | "rocky" | "mixed";
  topography: "flat" | "sloped" | "hilly" | "terraced";
  currentUse?: string;
  notes?: string;
  soilAnalysis?: {
    soilType: string;
    confidence: number;
    characteristics: {
      texture: string;
      drainage: string;
      retention: string;
      workability: string;
      color: string;
    };
    advantages: string[];
    disadvantages: string[];
    recommendedCrops: Array<{
      name: string;
      suitability: string;
      icon: string;
    }>;
    improvements: Array<{
      action: string;
      description: string;
      benefit: string;
    }>;
    recommendedProducts: Array<{
      name: string;
      price: number;
      supplier: string;
      rating: number;
    }>;
  };
}

interface Supply {
  id: string;
  name: string;
  type: "fertilizer" | "seed" | "pesticide" | "herbicide" | "other";
  quantity: number;
  unit: "kg" | "L" | "units";
  expirationDate?: string;
  location?: string;
  notes?: string;
}

interface Worker {
  id: string;
  name: string;
  role: "permanent" | "seasonal" | "family" | "contractor";
  specialty?: string;
  startDate?: string;
  notes?: string;
}

interface Problem {
  id: string;
  type: "pest" | "disease" | "nutrient" | "drought" | "flood" | "other";
  title: string;
  description: string;
  affectedCrop?: string;
  severity: "low" | "medium" | "high" | "critical";
  photos?: string[];
  dateReported: string;
  status: "open" | "in-progress" | "resolved";
  aiDiagnosis?: string;
  aiRecommendations?: string[];
  aiAnalysis?: {
    detectedProblem: string;
    confidence: number;
    severity: string;
    description: string;
    symptoms: string[];
    treatments: Array<{
      type: string;
      name: string;
      description: string;
      effectiveness: number;
    }>;
    prevention: string[];
    recommendedProducts: Array<{
      name: string;
      price: number;
      supplier: string;
      rating: number;
    }>;
    estimatedDamage: string;
    timeToAct: string;
  };
}

interface FarmData {
  name: string;
  location: string;
  coordinates?: { lat: number; lng: number };
  experienceLevel: string;
  hasCompletedOnboarding: boolean;
  crops: Crop[];
  knowledge: Knowledge[];
  tools: Tool[];
  animals: Animal[];
  waterSources: WaterSource[];
  storages: Storage[];
  lands: Land[];
  supplies: Supply[];
  workers: Worker[];
  problems: Problem[];
}

interface AppContextType {
  usdcBalance: number;
  penBalance: number;
  campaigns: Campaign[];
  providerProducts: ProviderProduct[];
  userCampaigns: string[];
  farmData: FarmData;
  depositUSDC: (amount: number) => void;
  joinCampaign: (campaignId: string, quantity: number) => void;
  createCampaign: (campaignData: any) => void;
  voteLocation: (campaignId: string, locationName: string) => void;
  voteProvider: (campaignId: string, providerName: string) => void;
  saveFarmData: (data: Partial<FarmData>) => void;
  isWalletConnected: boolean;
  connectWallet: () => void;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export const AppProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [usdcBalance, setUsdcBalance] = useState(245.50);
  const [penBalance, setPenBalance] = useState(900.00);
  const [isWalletConnected, setIsWalletConnected] = useState(true);
  const [userCampaigns, setUserCampaigns] = useState<string[]>(["2", "3", "4", "5", "7"]);
  const [farmData, setFarmData] = useState<FarmData>({
    name: "Granja San José",
    location: "Cusco, Perú",
    coordinates: { lat: -13.5319, lng: -71.9675 },
    experienceLevel: "intermediate",
    hasCompletedOnboarding: true,
    crops: [
      {
        id: "1",
        name: "Papa",
        variety: "Yungay",
        area: 2,
        plantingDate: "2024-09-15",
        harvestDate: "2025-01-15",
        stage: "growing",
        notes: "Hojas amarillas en bordes, posible deficiencia de nitrógeno"
      },
      {
        id: "2",
        name: "Maíz",
        variety: "Amarillo Duro",
        area: 1.5,
        plantingDate: "2024-08-20",
        harvestDate: "2024-12-20",
        stage: "flowering",
        notes: "Manchas marrones en hojas, posible roya"
      },
      {
        id: "3",
        name: "Quinua",
        variety: "Blanca de Juli",
        area: 1,
        plantingDate: "2024-10-15",
        harvestDate: "2025-03-15",
        stage: "planted",
        notes: "Germinación normal, sin problemas"
      }
    ],
    knowledge: [
      {
        id: "1",
        title: "Manejo Integrado de Plagas",
        category: "training",
        description: "Capacitación en control biológico y químico de plagas en cultivos andinos",
        dateAcquired: "2023-05-10",
        source: "INIA - Instituto Nacional de Innovación Agraria"
      },
      {
        id: "2",
        title: "Agricultura Orgánica Certificada",
        category: "certification",
        description: "Certificación en producción orgánica de cultivos andinos",
        dateAcquired: "2022-11-20",
        source: "SENASA"
      },
      {
        id: "3",
        title: "Rotación de Cultivos Andinos",
        category: "technique",
        description: "Técnica tradicional de rotación papa-leguminosas-cereales",
        dateAcquired: "2020-03-15",
        source: "Experiencia familiar"
      },
      {
        id: "4",
        title: "Riego Tecnificado por Goteo",
        category: "training",
        description: "Instalación y mantenimiento de sistemas de riego por goteo",
        dateAcquired: "2023-08-05",
        source: "AgroRural"
      }
    ],
    tools: [
      {
        id: "1",
        name: "Tractor Massey Ferguson",
        type: "tractor",
        brand: "Massey Ferguson",
        model: "MF 265",
        yearAcquired: "2018",
        condition: "good",
        notes: "Mantenimiento cada 6 meses"
      },
      {
        id: "2",
        name: "Arado de Discos",
        type: "plow",
        brand: "Baldan",
        yearAcquired: "2019",
        condition: "excellent",
        notes: "3 discos, para preparación de suelo"
      },
      {
        id: "3",
        name: "Fumigadora de Espalda",
        type: "sprayer",
        brand: "Jacto",
        model: "PJH 20",
        yearAcquired: "2021",
        condition: "good",
        notes: "Capacidad 20 litros"
      },
      {
        id: "4",
        name: "Sistema de Riego por Goteo",
        type: "irrigation",
        brand: "Netafim",
        yearAcquired: "2022",
        condition: "excellent",
        notes: "Cubre 2 hectáreas, automatizado"
      }
    ],
    animals: [
      {
        id: "1",
        type: "cattle",
        breed: "Holstein",
        quantity: 5,
        purpose: "milk",
        notes: "Producción promedio 15 litros/día por vaca"
      },
      {
        id: "2",
        type: "guinea-pig",
        breed: "Perú",
        quantity: 50,
        purpose: "meat",
        notes: "Para consumo familiar y venta local"
      },
      {
        id: "3",
        type: "chicken",
        breed: "Rhode Island Red",
        quantity: 30,
        purpose: "eggs",
        notes: "Producción 20-25 huevos/día"
      }
    ],
    waterSources: [
      {
        id: "1",
        type: "well",
        name: "Pozo Principal",
        capacity: 5000,
        reliability: "permanent",
        quality: "good",
        notes: "Agua de buena calidad, análisis anual, profundidad 25 metros"
      },
      {
        id: "2",
        type: "river",
        name: "Río Vilcanota",
        capacity: 0,
        reliability: "permanent",
        quality: "fair",
        notes: "Acceso por canal de riego comunitario"
      },
      {
        id: "3",
        type: "reservoir",
        name: "Reservorio Familiar",
        capacity: 10000,
        reliability: "seasonal",
        quality: "excellent",
        notes: "Almacena agua de lluvia, revestido con geomembrana"
      }
    ],
    storages: [
      {
        id: "1",
        type: "silo",
        name: "Silo de Granos",
        capacity: 5000,
        currentUse: "Almacenamiento de maíz y quinua (2000 kg)",
        condition: "good",
        notes: "Para almacenar maíz y quinua"
      },
      {
        id: "2",
        type: "warehouse",
        name: "Almacén de Insumos",
        capacity: 100,
        currentUse: "Fertilizantes, pesticidas y herramientas",
        condition: "excellent",
        notes: "Fertilizantes, pesticidas y herramientas"
      },
      {
        id: "3",
        type: "cold-storage",
        name: "Cámara Frigorífica",
        capacity: 3000,
        currentUse: "Papa semilla y productos lácteos (500 kg)",
        condition: "excellent",
        notes: "Para papa semilla y productos lácteos"
      }
    ],
    lands: [
      {
        id: "1",
        name: "Parcela Alta",
        area: 2,
        soilType: "clay",
        topography: "sloped",
        currentUse: "Cultivo de papa",
        notes: "Ideal para papa, buen drenaje, pH 6.2"
      },
      {
        id: "2",
        name: "Parcela Baja",
        area: 1.5,
        soilType: "sandy",
        topography: "flat",
        currentUse: "Cultivo de maíz",
        notes: "Para maíz, cerca del río, pH 6.8"
      },
      {
        id: "3",
        name: "Parcela Media",
        area: 1,
        soilType: "loamy",
        topography: "flat",
        currentUse: "Cultivo de quinua",
        notes: "Para quinua, suelo fértil, pH 7.0"
      }
    ],
    supplies: [
      {
        id: "1",
        name: "Fertilizante NPK 20-10-10",
        type: "fertilizer",
        quantity: 10,
        unit: "kg",
        location: "Almacén de Insumos"
      },
      {
        id: "2",
        name: "Fungicida Azoxistrobina",
        type: "pesticide",
        quantity: 2,
        unit: "L",
        location: "Almacén de Insumos"
      },
      {
        id: "3",
        name: "Semilla Papa Yungay",
        type: "seed",
        quantity: 500,
        unit: "kg",
        location: "Cámara Frigorífica"
      },
      {
        id: "4",
        name: "Urea 46%",
        type: "fertilizer",
        quantity: 5,
        unit: "kg",
        location: "Almacén de Insumos"
      }
    ],
    workers: [
      {
        id: "1",
        name: "Pedro Quispe",
        role: "permanent",
        specialty: "Labores generales",
        startDate: "2019-03-15",
        notes: "Trabajador de confianza, 5 años en la granja. Tel: +51 984 123 456"
      },
      {
        id: "2",
        name: "María Huamán",
        role: "permanent",
        specialty: "Manejo de ganado",
        startDate: "2020-06-01",
        notes: "Especialista en manejo de ganado lechero. Tel: +51 984 234 567"
      },
      {
        id: "3",
        name: "Carlos Mamani",
        role: "seasonal",
        specialty: "Cosecha",
        startDate: "2024-08-01",
        notes: "Para cosecha de papa y maíz. Tel: +51 984 345 678"
      }
    ],
    problems: [
      {
        id: "1",
        type: "disease",
        title: "Hojas amarillas en papa",
        description: "Hojas amarillas en los bordes. Posible deficiencia de nitrógeno.",
        affectedCrop: "Papa",
        severity: "medium",
        dateReported: "2024-10-25",
        status: "open",
        aiDiagnosis: "Posible deficiencia de nitrógeno",
        aiRecommendations: ["Aplicar fertilizante NPK 20-10-10", "Reducir frecuencia de riego"]
      },
      {
        id: "2",
        type: "pest",
        title: "Manchas marrones en maíz",
        description: "Manchas marrones en hojas. Posible roya del maíz, requiere tratamiento urgente.",
        affectedCrop: "Maíz",
        severity: "high",
        dateReported: "2024-10-28",
        status: "open",
        aiDiagnosis: "Posible roya del maíz (Puccinia sorghi)",
        aiRecommendations: ["Aplicar fungicida Azoxistrobina 25%", "Dosis: 300 ml/ha", "Aplicar en horas de la mañana"]
      }
    ]
  });

  const [providerProducts] = useState<ProviderProduct[]>([
    {
      id: "p1",
      product: "Fertilizante Yaramila Complex 50kg",
      category: "Fertilizantes",
      imageUrl: "https://images.unsplash.com/photo-1464226184884-fa280b87c399?w=400&h=400&fit=crop",
      price: 145,
      priceRetail: 180,
      stock: 500,
      minOrder: 10,
      provider: {
        name: "Yara Perú S.A.",
        rating: 4.9,
        totalSales: 2450,
        verified: true,
        location: "Lima, Perú"
      },
      distance: "8.5km",
      description: "Fertilizante NPK 12-11-18 + micronutrientes. Ideal para cultivos de papa, maíz y hortalizas. Fórmula balanceada.",
      specifications: ["NPK 12-11-18", "Con micronutrientes", "Liberación controlada", "Certificado SENASA"]
    },
    {
      id: "p2",
      product: "Semilla Maíz Pioneer P4039 20kg",
      category: "Semillas",
      imageUrl: "https://images.unsplash.com/photo-1625246333195-78d9c38ad449?w=400&h=400&fit=crop",
      price: 320,
      priceRetail: 420,
      stock: 200,
      minOrder: 5,
      provider: {
        name: "Corteva Agriscience",
        rating: 4.8,
        totalSales: 1850,
        verified: true,
        location: "Huancayo, Junín"
      },
      distance: "2.3km",
      description: "Híbrido de maíz amarillo duro de alto rendimiento. Tolerante a sequía y enfermedades. Ciclo 140-150 días.",
      specifications: ["Rendimiento: 14-16 ton/ha", "Ciclo: 140-150 días", "Tolerante a sequía", "Semilla certificada"]
    },
    {
      id: "p3",
      product: "Insecticida Karate Zeon 5L",
      category: "Pesticidas",
      imageUrl: "https://images.unsplash.com/photo-1416879595882-3373a0480b5b?w=400&h=400&fit=crop",
      price: 280,
      priceRetail: 350,
      stock: 150,
      minOrder: 3,
      provider: {
        name: "Syngenta Perú S.A.",
        rating: 4.7,
        totalSales: 3200,
        verified: true,
        location: "Lima, Perú"
      },
      distance: "12.1km",
      description: "Insecticida piretroide de última generación. Control efectivo de lepidópteros y coleópteros. Dosis: 0.5-1 L/ha.",
      specifications: ["Lambda-cyhalothrin 5%", "Amplio espectro", "Efecto residual prolongado", "Registro SENASA"]
    },
    {
      id: "p4",
      product: "Abono Foliar Wuxal Top N 20L",
      category: "Fertilizantes",
      imageUrl: "https://images.unsplash.com/photo-1464226184884-fa280b87c399?w=400&h=400&fit=crop",
      price: 185,
      priceRetail: 240,
      stock: 80,
      minOrder: 4,
      provider: {
        name: "Agro Servicios Molisur",
        rating: 4.6,
        totalSales: 980,
        verified: true,
        location: "Huancayo, Junín"
      },
      distance: "5.8km",
      description: "Fertilizante foliar líquido con alta concentración de nitrógeno. Rápida absorción y respuesta. Ideal para etapa vegetativa.",
      specifications: ["N: 20%", "Aplicación foliar", "pH neutro", "Compatible con pesticidas"]
    },
    {
      id: "p5",
      product: "Fungicida Ridomil Gold 1kg x10",
      category: "Pesticidas",
      imageUrl: "https://images.unsplash.com/photo-1592982537447-7440770cbfc9?w=400&h=400&fit=crop",
      price: 420,
      priceRetail: 520,
      stock: 120,
      minOrder: 2,
      provider: {
        name: "Syngenta Perú S.A.",
        rating: 4.7,
        totalSales: 3200,
        verified: true,
        location: "Lima, Perú"
      },
      distance: "12.1km",
      description: "Fungicida sistémico y de contacto. Control preventivo y curativo de mildiu, tizón tardío y otras enfermedades.",
      specifications: ["Metalaxil-M + Mancozeb", "Acción sistémica", "Efecto preventivo y curativo", "Dosis: 2-3 kg/ha"]
    },
    {
      id: "p6",
      product: "Semilla Papa Única 50kg",
      category: "Semillas",
      imageUrl: "https://images.unsplash.com/photo-1518977676601-b53f82aba655?w=400&h=400&fit=crop",
      price: 180,
      priceRetail: 240,
      stock: 300,
      minOrder: 8,
      provider: {
        name: "INIA - Semillas Certificadas",
        rating: 4.9,
        totalSales: 1560,
        verified: true,
        location: "Huancayo, Junín"
      },
      distance: "4.2km",
      description: "Semilla certificada de papa variedad Única. Excelente rendimiento y calidad. Resistente a heladas y enfermedades.",
      specifications: ["Rendimiento: 30-35 ton/ha", "Categoría certificada", "Resistente a heladas", "Ciclo: 150-160 días"]
    }
  ]);

  const [campaigns, setCampaigns] = useState<Campaign[]>([
    {
      id: "1",
      product: "Semilla Maíz Híbrido Dekalb 50kg",
      category: "Semillas",
      imageUrl: "https://images.unsplash.com/photo-1625246333195-78d9c38ad449?w=400&h=400&fit=crop",
      current: 38,
      total: 50,
      priceTarget: 285,
      priceRetail: 420,
      distance: "3.2km",
      daysLeft: 4,
      hoursLeft: 12,
      status: "active",
      statusLabel: "Activa",
      statusColor: "bg-blue-500",
      isParticipating: false,
      participants: 28,
      minParticipants: 30,
      maxParticipants: 50,
      createdBy: "María López",
      description: "Semilla de maíz híbrido de alto rendimiento, resistente a sequía. Ideal para costa y sierra. Rendimiento: 12-14 ton/ha.",
      locationVotes: [],
      providerVotes: []
    },
    {
      id: "2",
      product: "Fertilizante Urea 46% 50kg",
      category: "Fertilizantes",
      imageUrl: "https://images.unsplash.com/photo-1625246333195-78d9c38ad449?w=400&h=400&fit=crop",
      current: 50,
      total: 50,
      priceTarget: 95,
      priceRetail: 135,
      distance: "5.1km",
      daysLeft: 0,
      status: "voting-location",
      statusLabel: "📍 Votar Centro",
      statusColor: "bg-blue-500",
      isParticipating: true,
      participants: 50,
      minParticipants: 30,
      maxParticipants: 50,
      myQuantity: 2,
      myVotingPower: 2,
      createdBy: "Carlos Mendoza",
      description: "Fertilizante nitrogenado de alta concentración (46% N). Ideal para cultivos de maíz, arroz y papa. Aplicación: 150-200 kg/ha.",
      locationVotes: [
        { name: "Almacén Pedro", votes: 45 },
        { name: "Centro Rosa", votes: 3 },
        { name: "Depósito Carlos", votes: 0 }
      ],
      providerVotes: [],
      userVotedLocation: false
    },
    {
      id: "3",
      product: "Fertilizante NPK 20-20-20 50kg",
      category: "Fertilizantes",
      imageUrl: "https://images.unsplash.com/photo-1464226184884-fa280b87c399?w=400&h=400&fit=crop",
      current: 50,
      total: 50,
      priceTarget: 125,
      priceRetail: 180,
      distance: "2.8km",
      daysLeft: 0,
      status: "voting-provider",
      statusLabel: "🗳️ Votar Proveedor",
      statusColor: "bg-purple-500",
      isParticipating: true,
      participants: 50,
      minParticipants: 30,
      maxParticipants: 50,
      myQuantity: 2,
      myVotingPower: 2,
      createdBy: "Rosa Paredes",
      description: "Fertilizante completo balanceado NPK. Ideal para todo tipo de cultivos en etapa de crecimiento. Aplicación foliar y al suelo.",
      selectedLocation: "Almacén Pedro - Jr. Las Flores 456, SJL",
      locationVotes: [],
      providerVotes: [
        { name: "Juan Distribuidora S.A.", votes: 44 },
        { name: "Rosa Mayorista", votes: 3 },
        { name: "Carlos Importaciones", votes: 1 }
      ],
      userVotedLocation: true,
      userVotedProvider: false
    },
    {
      id: "4",
      product: "Insecticida Cipermetrina 1L x12",
      category: "Pesticidas",
      imageUrl: "https://images.unsplash.com/photo-1416879595882-3373a0480b5b?w=400&h=400&fit=crop",
      current: 50,
      total: 50,
      priceTarget: 180,
      priceRetail: 240,
      distance: "4.2km",
      daysLeft: 0,
      status: "delivery",
      statusLabel: "📦 Listo",
      statusColor: "bg-emerald-500",
      isParticipating: true,
      participants: 50,
      minParticipants: 30,
      maxParticipants: 50,
      myQuantity: 2,
      myVotingPower: 2,
      createdBy: "Pedro Martínez",
      description: "Insecticida de amplio espectro para control de plagas en cultivos. Efectivo contra pulgones, trips y mosca blanca. Dosis: 1-2 L/ha.",
      selectedLocation: "Almacén Pedro - Jr. Las Flores 456, SJL",
      selectedProvider: "Juan Distribuidora S.A.",
      deliveryPoint: "Almacén Pedro - Jr. Las Flores 456, SJL",
      deliveryCoordinator: "Pedro M.",
      coordinatorRating: 4.8,
      locationVotes: [],
      providerVotes: [],
      userVotedLocation: true,
      userVotedProvider: true
    },
    {
      id: "5",
      product: "Semilla Papa Canchán 50kg",
      category: "Semillas",
      imageUrl: "https://images.unsplash.com/photo-1518977676601-b53f82aba655?w=400&h=400&fit=crop",
      current: 42,
      total: 60,
      priceTarget: 165,
      priceRetail: 230,
      distance: "6.5km",
      daysLeft: 2,
      status: "active",
      statusLabel: "Activa",
      statusColor: "bg-blue-500",
      isParticipating: true,
      participants: 35,
      minParticipants: 40,
      maxParticipants: 60,
      myQuantity: 2,
      createdBy: "Luis Huamán",
      description: "Semilla certificada de papa variedad Canchán. Excelente para sierra. Rendimiento: 25-30 ton/ha. Resistente a heladas.",
      locationVotes: [],
      providerVotes: []
    },
    {
      id: "6",
      product: "Fungicida Mancozeb 80% 1kg x10",
      category: "Pesticidas",
      imageUrl: "https://images.unsplash.com/photo-1592982537447-7440770cbfc9?w=400&h=400&fit=crop",
      current: 28,
      total: 40,
      priceTarget: 145,
      priceRetail: 195,
      distance: "4.8km",
      daysLeft: 5,
      status: "active",
      statusLabel: "Activa",
      statusColor: "bg-blue-500",
      isParticipating: false,
      participants: 22,
      minParticipants: 25,
      maxParticipants: 40,
      createdBy: "Ana Torres",
      description: "Fungicida preventivo de contacto. Controla tizón tardío, mildiu y otras enfermedades foliares. Dosis: 2-3 kg/ha.",
      locationVotes: [],
      providerVotes: []
    },
    {
      id: "7",
      product: "Abono Orgánico Compost 50kg",
      category: "Fertilizantes",
      imageUrl: "https://images.unsplash.com/photo-1416879595882-3373a0480b5b?w=400&h=400&fit=crop",
      current: 55,
      total: 80,
      priceTarget: 35,
      priceRetail: 55,
      distance: "3.5km",
      daysLeft: 1,
      status: "active",
      statusLabel: "Activa",
      statusColor: "bg-blue-500",
      isParticipating: true,
      participants: 48,
      minParticipants: 50,
      maxParticipants: 80,
      myQuantity: 3,
      createdBy: "Roberto Chávez",
      description: "Abono orgánico de alta calidad. Mejora estructura del suelo y aporta nutrientes. Ideal para agricultura orgánica. Aplicación: 2-3 ton/ha.",
      locationVotes: [],
      providerVotes: []
    }
  ]);

  const connectWallet = () => {
    toast.success("🔗 Wallet conectada", {
      description: "ArgentX conectada exitosamente a Starknet"
    });
    setIsWalletConnected(true);
  };

  const depositUSDC = (amount: number) => {
    setUsdcBalance(prev => prev + amount);
    toast.success("💵 Depósito exitoso", {
      description: `Se agregaron $${amount} USDC a tu wallet`
    });
  };

  const joinCampaign = (campaignId: string, quantity: number) => {
    const campaign = campaigns.find(c => c.id === campaignId);
    if (!campaign) return;

    const cost = campaign.priceTarget * quantity * 1.015; // Include 1.5% fee

    if (usdcBalance < cost) {
      toast.error("❌ Saldo insuficiente", {
        description: `Necesitas $${cost.toFixed(2)} USDC. Tu balance: $${usdcBalance.toFixed(2)}`
      });
      return;
    }

    // Deduct USDC
    setUsdcBalance(prev => prev - cost);

    // Update campaign
    setCampaigns(prev => prev.map(c => {
      if (c.id === campaignId) {
        const newCurrent = c.current + quantity;
        const newParticipants = c.participants + 1;
        const reachedGoal = newCurrent >= c.total && c.current < c.total;

        // Check if we should move to voting phase
        let newStatus = c.status;
        if (reachedGoal) {
          newStatus = "voting-location";
          setTimeout(() => {
            toast.success("🎉 ¡META ALCANZADA!", {
              description: `${c.product} - ${newCurrent}/${c.total} sacos completados`,
              duration: 4000
            });
            setTimeout(() => {
              toast.info("📍 FASE 1: Votación de Centro de Acopio", {
                description: "La comunidad ahora elegirá el mejor punto de entrega",
                duration: 4000
              });
            }, 1000);
          }, 500);

          // Initialize voting
          return {
            ...c,
            current: newCurrent,
            participants: newParticipants,
            status: newStatus,
            statusLabel: "📍 Votar Centro",
            statusColor: "bg-blue-500",
            isParticipating: true,
            myQuantity: quantity,
            locationVotes: [
              { name: "Almacén Pedro", votes: Math.floor(newParticipants * 1.8) },
              { name: "Centro Rosa", votes: Math.floor(newParticipants * 0.15) },
              { name: "Depósito Carlos", votes: 0 }
            ],
            userVotedLocation: false
          };
        }

        return {
          ...c,
          current: newCurrent,
          participants: newParticipants,
          isParticipating: true,
          myQuantity: quantity
        };
      }
      return c;
    }));

    // Add to user campaigns
    setUserCampaigns(prev => [...new Set([...prev, campaignId])]);

    toast.success("✅ ¡Unido a la campaña!", {
      description: `Depositaste $${cost.toFixed(2)} USDC en el smart contract`
    });
  };

  const createCampaign = (campaignData: any) => {
    const cost = campaignData.myQuantity * campaignData.targetPrice * 1.015;

    if (usdcBalance < cost) {
      toast.error("❌ Saldo insuficiente", {
        description: `Necesitas $${cost.toFixed(2)} USDC`
      });
      return;
    }

    setUsdcBalance(prev => prev - cost);

    const newCampaign: Campaign = {
      id: String(campaigns.length + 1),
      product: `${campaignData.product} (Nueva)`,
      category: "Fertilizantes",
      imageUrl: "https://images.unsplash.com/photo-1625246333195-78d9c38ad449?w=400&h=400&fit=crop",
      current: campaignData.myQuantity,
      total: campaignData.maxParticipants * 2, // Assuming 2 units average
      priceTarget: campaignData.targetPrice,
      priceRetail: campaignData.targetPrice * 1.4,
      distance: "2.5km",
      daysLeft: campaignData.deadline,
      status: "active",
      statusLabel: "Activa",
      statusColor: "bg-blue-500",
      isParticipating: true,
      participants: 1,
      myQuantity: campaignData.myQuantity,
      locationVotes: [],
      providerVotes: []
    };

    setCampaigns(prev => [newCampaign, ...prev]);
    setUserCampaigns(prev => [...prev, newCampaign.id]);

    toast.success("🎉 ¡Campaña creada!", {
      description: `Depositaste $${cost.toFixed(2)} USDC en el smart contract`
    });
  };

  const voteLocation = (campaignId: string, locationName: string) => {
    const campaign = campaigns.find(c => c.id === campaignId);
    if (!campaign || !campaign.myQuantity) return;

    setCampaigns(prev => prev.map(c => {
      if (c.id === campaignId) {
        const updatedVotes = c.locationVotes?.map(vote =>
          vote.name === locationName
            ? { ...vote, votes: vote.votes + (campaign.myQuantity || 0) }
            : vote
        ) || [];

        // Check if voting is complete (all votes cast)
        const totalVotes = updatedVotes.reduce((sum, v) => sum + v.votes, 0);
        const totalPossibleVotes = c.participants * 2; // Assuming 2 units average

        if (totalVotes >= totalPossibleVotes) {
          // Find winner
          const winner = updatedVotes.reduce((max, vote) => vote.votes > max.votes ? vote : max);

          toast.success("✅ ¡Votación FASE 1 completada!", {
            description: `🏆 Centro ganador: ${winner.name}`,
            duration: 3000
          });

          // Move to provider voting
          setTimeout(() => {
            setCampaigns(prev => prev.map(camp => {
              if (camp.id === campaignId) {
                toast.info("🗳️ FASE 2: Votación de Proveedor iniciada", {
                  description: "Ahora la comunidad elegirá al mejor proveedor",
                  duration: 4000
                });
                return {
                  ...camp,
                  status: "voting-provider",
                  statusLabel: "🗳️ Votar Proveedor",
                  statusColor: "bg-purple-500",
                  selectedLocation: winner.name,
                  userVotedLocation: true,
                  providerVotes: [
                    { name: "Juan Distribuidora S.A.", votes: Math.floor(c.participants * 1.8) },
                    { name: "Rosa Mayorista", votes: Math.floor(c.participants * 0.15) },
                    { name: "Carlos Importaciones", votes: 0 }
                  ],
                  userVotedProvider: false
                };
              }
              return camp;
            }));
          }, 1500);
        }

        return {
          ...c,
          locationVotes: updatedVotes,
          userVotedLocation: true
        };
      }
      return c;
    }));

    toast.success("🗳️ Voto registrado", {
      description: `Votaste por ${locationName} con ${campaign.myQuantity} votos`
    });
  };

  const saveFarmData = (data: Partial<FarmData>) => {
    setFarmData(prev => ({ ...prev, ...data }));
    toast.success("✅ Datos guardados", {
      description: "Tu información de chacra ha sido actualizada"
    });
  };

  const voteProvider = (campaignId: string, providerName: string) => {
    const campaign = campaigns.find(c => c.id === campaignId);
    if (!campaign || !campaign.myQuantity) return;

    setCampaigns(prev => prev.map(c => {
      if (c.id === campaignId) {
        const updatedVotes = c.providerVotes?.map(vote =>
          vote.name === providerName
            ? { ...vote, votes: vote.votes + (campaign.myQuantity || 0) }
            : vote
        ) || [];

        // Check if voting is complete
        const totalVotes = updatedVotes.reduce((sum, v) => sum + v.votes, 0);
        const totalPossibleVotes = c.participants * 2;

        if (totalVotes >= totalPossibleVotes) {
          const winner = updatedVotes.reduce((max, vote) => vote.votes > max.votes ? vote : max);

          toast.success("✅ ¡Votación FASE 2 completada!", {
            description: `🏆 Proveedor ganador: ${winner.name}`,
            duration: 3000
          });

          setTimeout(() => {
            setCampaigns(prev => prev.map(camp => {
              if (camp.id === campaignId) {
                toast.success("📦 ¡Pedido confirmado!", {
                  description: "Tu producto está listo para retiro. Revisa el QR code.",
                  duration: 5000
                });
                return {
                  ...camp,
                  status: "delivery",
                  statusLabel: "📦 Listo",
                  statusColor: "bg-emerald-500",
                  selectedProvider: winner.name,
                  userVotedProvider: true,
                  deliveryPoint: camp.selectedLocation,
                  deliveryCoordinator: "Pedro M."
                };
              }
              return camp;
            }));
          }, 1500);
        }

        return {
          ...c,
          providerVotes: updatedVotes,
          userVotedProvider: true
        };
      }
      return c;
    }));

    toast.success("🗳️ Voto registrado", {
      description: `Votaste por ${providerName} con ${campaign.myQuantity} votos`
    });
  };

  return (
    <AppContext.Provider
      value={{
        usdcBalance,
        penBalance,
        campaigns,
        providerProducts,
        userCampaigns,
        farmData,
        depositUSDC,
        joinCampaign,
        createCampaign,
        voteLocation,
        voteProvider,
        saveFarmData,
        isWalletConnected,
        connectWallet
      }}
    >
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => {
  const context = useContext(AppContext);
  if (context === undefined) {
    throw new Error("useApp must be used within an AppProvider");
  }
  return context;
};

