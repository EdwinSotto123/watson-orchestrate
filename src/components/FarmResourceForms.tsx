import { useState } from "react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { X, Bot } from "lucide-react";

// Animal Form
export const AddAnimalForm = ({ onSubmit, onCancel }: any) => {
  const [formData, setFormData] = useState({
    type: "",
    breed: "",
    quantity: "",
    purpose: "",
    notes: "",
  });

  const animalTypes = [
    { value: "cattle", label: "Ganado", icon: "🐄" },
    { value: "sheep", label: "Ovejas", icon: "🐑" },
    { value: "goat", label: "Cabras", icon: "🐐" },
    { value: "pig", label: "Cerdos", icon: "🐷" },
    { value: "chicken", label: "Gallinas", icon: "🐔" },
    { value: "guinea-pig", label: "Cuyes", icon: "🐹" },
    { value: "other", label: "Otro", icon: "🐾" },
  ];

  const purposes = [
    { value: "meat", label: "Carne" },
    { value: "milk", label: "Leche" },
    { value: "eggs", label: "Huevos" },
    { value: "wool", label: "Lana" },
    { value: "work", label: "Trabajo" },
    { value: "breeding", label: "Reproducción" },
  ];

  return (
    <Card className="p-6 animate-fade-in">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h3 className="text-xl font-bold">Agregar Animales</h3>
          <p className="text-sm text-muted-foreground">Registra tus animales de granja</p>
        </div>
        <Button variant="ghost" size="icon" onClick={onCancel}>
          <X className="h-5 w-5" />
        </Button>
      </div>

      <form onSubmit={(e) => { e.preventDefault(); onSubmit({ ...formData, quantity: parseInt(formData.quantity) }); }} className="space-y-4">
        <div className="space-y-2">
          <Label>Tipo de Animal *</Label>
          <div className="grid grid-cols-4 gap-2">
            {animalTypes.map((type) => (
              <button
                key={type.value}
                type="button"
                onClick={() => setFormData({ ...formData, type: type.value })}
                className={`p-3 rounded-lg border-2 transition-all ${
                  formData.type === type.value ? "border-amber-600 bg-amber-50" : "border-gray-200"
                }`}
              >
                <div className="text-2xl mb-1">{type.icon}</div>
                <div className="text-xs font-semibold">{type.label}</div>
              </button>
            ))}
          </div>
        </div>

        <div className="grid md:grid-cols-2 gap-4">
          <div className="space-y-2">
            <Label htmlFor="breed">Raza</Label>
            <Input
              id="breed"
              placeholder="Ej: Holstein, Criollo..."
              value={formData.breed}
              onChange={(e) => setFormData({ ...formData, breed: e.target.value })}
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="quantity">Cantidad *</Label>
            <Input
              id="quantity"
              type="number"
              placeholder="Ej: 10"
              value={formData.quantity}
              onChange={(e) => setFormData({ ...formData, quantity: e.target.value })}
              required
            />
          </div>
        </div>

        <div className="space-y-2">
          <Label>Propósito *</Label>
          <div className="grid grid-cols-3 gap-2">
            {purposes.map((purpose) => (
              <button
                key={purpose.value}
                type="button"
                onClick={() => setFormData({ ...formData, purpose: purpose.value })}
                className={`p-2 rounded-lg border-2 transition-all text-xs font-semibold ${
                  formData.purpose === purpose.value ? "border-amber-600 bg-amber-50" : "border-gray-200"
                }`}
              >
                {purpose.label}
              </button>
            ))}
          </div>
        </div>

        <div className="space-y-2">
          <Label htmlFor="notes">Notas</Label>
          <Textarea
            id="notes"
            placeholder="Vacunas, alimentación, cuidados especiales..."
            value={formData.notes}
            onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
            rows={2}
          />
        </div>

        <div className="flex gap-3 pt-4">
          <Button type="submit" className="flex-1 bg-gradient-to-r from-amber-600 to-orange-600" disabled={!formData.type || !formData.quantity || !formData.purpose}>
            Agregar Animales
          </Button>
          <Button type="button" variant="outline" onClick={onCancel}>Cancelar</Button>
        </div>
      </form>
    </Card>
  );
};

// Storage Form
export const AddStorageForm = ({ onSubmit, onCancel }: any) => {
  const [formData, setFormData] = useState({
    type: "",
    name: "",
    capacity: "",
    currentUse: "",
    condition: "good",
    notes: "",
  });

  const storageTypes = [
    { value: "silo", label: "Silo", icon: "🏗️" },
    { value: "warehouse", label: "Almacén", icon: "🏚️" },
    { value: "barn", label: "Galpón", icon: "🏠" },
    { value: "shed", label: "Cobertizo", icon: "⛺" },
    { value: "cold-storage", label: "Cámara Fría", icon: "❄️" },
    { value: "other", label: "Otro", icon: "📦" },
  ];

  return (
    <Card className="p-6 animate-fade-in">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h3 className="text-xl font-bold">Agregar Almacén</h3>
          <p className="text-sm text-muted-foreground">Registra tus espacios de almacenamiento</p>
        </div>
        <Button variant="ghost" size="icon" onClick={onCancel}>
          <X className="h-5 w-5" />
        </Button>
      </div>

      <form onSubmit={(e) => { e.preventDefault(); onSubmit({ ...formData, capacity: parseFloat(formData.capacity) }); }} className="space-y-4">
        <div className="space-y-2">
          <Label>Tipo *</Label>
          <div className="grid grid-cols-3 gap-2">
            {storageTypes.map((type) => (
              <button
                key={type.value}
                type="button"
                onClick={() => setFormData({ ...formData, type: type.value })}
                className={`p-3 rounded-lg border-2 transition-all ${
                  formData.type === type.value ? "border-slate-600 bg-slate-50" : "border-gray-200"
                }`}
              >
                <div className="text-2xl mb-1">{type.icon}</div>
                <div className="text-xs font-semibold">{type.label}</div>
              </button>
            ))}
          </div>
        </div>

        <div className="grid md:grid-cols-2 gap-4">
          <div className="space-y-2">
            <Label htmlFor="name">Nombre *</Label>
            <Input id="name" placeholder="Ej: Almacén Principal..." value={formData.name} onChange={(e) => setFormData({ ...formData, name: e.target.value })} required />
          </div>
          <div className="space-y-2">
            <Label htmlFor="capacity">Capacidad (m³ o ton) *</Label>
            <Input id="capacity" type="number" placeholder="Ej: 100" value={formData.capacity} onChange={(e) => setFormData({ ...formData, capacity: e.target.value })} required />
          </div>
        </div>

        <div className="space-y-2">
          <Label htmlFor="currentUse">Uso Actual</Label>
          <Input id="currentUse" placeholder="Ej: Almacenamiento de papa..." value={formData.currentUse} onChange={(e) => setFormData({ ...formData, currentUse: e.target.value })} />
        </div>

        <div className="flex gap-3 pt-4">
          <Button type="submit" className="flex-1 bg-gradient-to-r from-slate-600 to-gray-600" disabled={!formData.type || !formData.name || !formData.capacity}>
            Agregar Almacén
          </Button>
          <Button type="button" variant="outline" onClick={onCancel}>Cancelar</Button>
        </div>
      </form>
    </Card>
  );
};

// Land Form
export const AddLandForm = ({ onSubmit, onCancel }: any) => {
  const [formData, setFormData] = useState({
    name: "",
    area: "",
    soilType: "",
    topography: "",
    currentUse: "",
    notes: "",
    soilDescription: "",
    soilPhoto: null as File | null,
  });
  const [showSoilHelp, setShowSoilHelp] = useState(false);
  const [useDescription, setUseDescription] = useState(false);
  const [isAnalyzingSoil, setIsAnalyzingSoil] = useState(false);
  const [soilAnalysisProgress, setSoilAnalysisProgress] = useState(0);

  const soilTypes = [
    { value: "clay", label: "Arcilloso", description: "Pesado, se pega a las manos cuando está húmedo" },
    { value: "sandy", label: "Arenoso", description: "Ligero, se desliza entre los dedos" },
    { value: "loamy", label: "Franco", description: "Equilibrado, ni muy pesado ni muy ligero" },
    { value: "rocky", label: "Pedregoso", description: "Con muchas piedras" },
    { value: "mixed", label: "Mixto", description: "Combinación de varios tipos" },
  ];

  const topographies = [
    { value: "flat", label: "Plano", icon: "━" },
    { value: "sloped", label: "Inclinado", icon: "╱" },
    { value: "hilly", label: "Ondulado", icon: "∿" },
    { value: "terraced", label: "Terrazas", icon: "⊟" },
  ];

  const handlePhotoChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      setFormData({ ...formData, soilPhoto: e.target.files[0] });
    }
  };

  return (
    <>
      {/* Soil Analysis Modal */}
      {isAnalyzingSoil && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center">
          <Card className="p-8 max-w-md w-full mx-4 animate-fade-in">
            <div className="text-center">
              <div className="w-20 h-20 mx-auto mb-6 rounded-full bg-gradient-to-br from-amber-600 to-yellow-600 flex items-center justify-center animate-pulse">
                <span className="text-4xl">🗺️</span>
              </div>
              
              <h3 className="text-2xl font-bold mb-2 bg-gradient-to-r from-amber-600 to-yellow-600 bg-clip-text text-transparent">
                🤖 IA Analizando Suelo
              </h3>
              
              <p className="text-muted-foreground mb-6">
                {soilAnalysisProgress < 25 && "Procesando imagen del suelo..."}
                {soilAnalysisProgress >= 25 && soilAnalysisProgress < 50 && "Identificando tipo de suelo..."}
                {soilAnalysisProgress >= 50 && soilAnalysisProgress < 75 && "Analizando características..."}
                {soilAnalysisProgress >= 75 && soilAnalysisProgress < 95 && "Buscando cultivos compatibles..."}
                {soilAnalysisProgress >= 95 && "Generando recomendaciones..."}
              </p>
              
              {/* Progress Bar */}
              <div className="w-full h-3 bg-gray-200 rounded-full overflow-hidden mb-2">
                <div 
                  className="h-full bg-gradient-to-r from-amber-600 to-yellow-600 transition-all duration-500 ease-out"
                  style={{ width: `${soilAnalysisProgress}%` }}
                />
              </div>
              
              <p className="text-sm font-semibold text-amber-600">
                {soilAnalysisProgress}%
              </p>
              
              {/* Animated dots */}
              <div className="flex justify-center gap-2 mt-6">
                <div className="w-2 h-2 bg-amber-600 rounded-full animate-bounce" style={{ animationDelay: '0ms' }}></div>
                <div className="w-2 h-2 bg-amber-600 rounded-full animate-bounce" style={{ animationDelay: '150ms' }}></div>
                <div className="w-2 h-2 bg-amber-600 rounded-full animate-bounce" style={{ animationDelay: '300ms' }}></div>
              </div>
            </div>
          </Card>
        </div>
      )}

      <Card className="p-6 animate-fade-in">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h3 className="text-xl font-bold">Agregar Terreno</h3>
            <p className="text-sm text-muted-foreground">Registra tus parcelas y terrenos</p>
          </div>
          <Button variant="ghost" size="icon" onClick={onCancel}>
            <X className="h-5 w-5" />
          </Button>
        </div>

      <form onSubmit={async (e) => { 
        e.preventDefault(); 
        
        // Show analyzing animation if there's a photo or description
        if (formData.soilPhoto || formData.soilDescription) {
          setIsAnalyzingSoil(true);
          setSoilAnalysisProgress(0);
          
          // Simulate AI analysis with progress
          await new Promise(resolve => setTimeout(resolve, 600));
          setSoilAnalysisProgress(20);
          
          await new Promise(resolve => setTimeout(resolve, 700));
          setSoilAnalysisProgress(45);
          
          await new Promise(resolve => setTimeout(resolve, 800));
          setSoilAnalysisProgress(70);
          
          await new Promise(resolve => setTimeout(resolve, 600));
          setSoilAnalysisProgress(95);
          
          await new Promise(resolve => setTimeout(resolve, 400));
          setSoilAnalysisProgress(100);
          
          await new Promise(resolve => setTimeout(resolve, 300));
        }
        
        // Hardcoded AI soil analysis for demo
        let soilAnalysis = null;
        if (formData.soilPhoto || formData.soilDescription) {
          soilAnalysis = {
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
        }
        
        onSubmit({ 
          ...formData, 
          area: parseFloat(formData.area),
          soilAnalysis 
        });
        
        setIsAnalyzingSoil(false);
        setSoilAnalysisProgress(0);
      }} className="space-y-4">
        <div className="grid md:grid-cols-2 gap-4">
          <div className="space-y-2">
            <Label htmlFor="name">Nombre del Terreno *</Label>
            <Input id="name" placeholder="Ej: Parcela Norte..." value={formData.name} onChange={(e) => setFormData({ ...formData, name: e.target.value })} required />
          </div>
          <div className="space-y-2">
            <Label htmlFor="area">Área (hectáreas) *</Label>
            <Input id="area" type="number" step="0.1" placeholder="Ej: 5.5" value={formData.area} onChange={(e) => setFormData({ ...formData, area: e.target.value })} required />
          </div>
        </div>

        {/* Soil Type Section */}
        <div className="space-y-3">
          <div className="flex items-center justify-between">
            <Label>Tipo de Suelo *</Label>
            <Button 
              type="button" 
              variant="outline" 
              size="sm"
              onClick={() => setShowSoilHelp(!showSoilHelp)}
            >
              {showSoilHelp ? "Ocultar ayuda" : "❓ ¿No sabes qué tipo es?"}
            </Button>
          </div>

          {showSoilHelp && (
            <div className="p-4 bg-blue-50 rounded-lg border-2 border-blue-200 space-y-3">
              <p className="text-sm font-semibold text-blue-900">💡 Cómo identificar tu suelo:</p>
              <div className="space-y-2 text-sm text-blue-800">
                <p><strong>Prueba simple:</strong> Toma un puñado de tierra húmeda y apriétala:</p>
                <ul className="space-y-1 ml-4">
                  <li>• <strong>Arcilloso:</strong> Se forma una bola firme y se pega a tus manos</li>
                  <li>• <strong>Arenoso:</strong> No forma bola, se desliza entre tus dedos</li>
                  <li>• <strong>Franco:</strong> Forma bola pero se desmorona fácilmente</li>
                  <li>• <strong>Pedregoso:</strong> Tiene muchas piedras visibles</li>
                </ul>
              </div>
              <Button 
                type="button"
                variant="outline" 
                size="sm"
                onClick={() => setUseDescription(!useDescription)}
                className="w-full"
              >
                {useDescription ? "Usar selección de tipo" : "📝 Prefiero describir mi suelo"}
              </Button>
            </div>
          )}

          {!useDescription ? (
            <div className="grid grid-cols-2 gap-2">
              {soilTypes.map((soil) => (
                <button 
                  key={soil.value} 
                  type="button" 
                  onClick={() => setFormData({ ...formData, soilType: soil.value })} 
                  className={`p-3 rounded-lg border-2 text-left transition-all ${
                    formData.soilType === soil.value ? "border-yellow-600 bg-yellow-50" : "border-gray-200 hover:border-yellow-300"
                  }`}
                >
                  <div className="font-semibold text-sm">{soil.label}</div>
                  <div className="text-xs text-muted-foreground">{soil.description}</div>
                </button>
              ))}
            </div>
          ) : (
            <div className="space-y-3">
              <div className="space-y-2">
                <Label htmlFor="soilDescription">Describe tu suelo</Label>
                <Textarea
                  id="soilDescription"
                  placeholder="Ej: Es tierra oscura, un poco pesada cuando llueve, tiene algunas piedras pequeñas..."
                  value={formData.soilDescription}
                  onChange={(e) => setFormData({ ...formData, soilDescription: e.target.value, soilType: "mixed" })}
                  rows={3}
                />
                <p className="text-xs text-muted-foreground">
                  Describe el color, textura, si retiene agua, etc. La IA nos ayudará a identificarlo.
                </p>
              </div>

              <div className="space-y-2">
                <Label htmlFor="soilPhoto">📸 Foto del suelo (opcional)</Label>
                <div className="border-2 border-dashed border-gray-300 rounded-lg p-4 text-center hover:border-yellow-400 transition-colors">
                  <input
                    id="soilPhoto"
                    type="file"
                    accept="image/*"
                    capture="environment"
                    onChange={handlePhotoChange}
                    className="hidden"
                  />
                  <label htmlFor="soilPhoto" className="cursor-pointer">
                    {formData.soilPhoto ? (
                      <div className="space-y-2">
                        <div className="text-4xl">✅</div>
                        <p className="text-sm font-semibold text-green-600">Foto cargada: {formData.soilPhoto.name}</p>
                        <Button type="button" size="sm" variant="outline">Cambiar foto</Button>
                      </div>
                    ) : (
                      <div className="space-y-2">
                        <div className="text-4xl">📷</div>
                        <p className="text-sm font-semibold">Toca para tomar foto</p>
                        <p className="text-xs text-muted-foreground">La IA analizará tu suelo</p>
                      </div>
                    )}
                  </label>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Topography */}
        <div className="space-y-2">
          <Label>Topografía (forma del terreno) *</Label>
          <div className="grid grid-cols-2 gap-2">
            {topographies.map((topo) => (
              <button 
                key={topo.value} 
                type="button" 
                onClick={() => setFormData({ ...formData, topography: topo.value })} 
                className={`p-3 rounded-lg border-2 transition-all ${
                  formData.topography === topo.value ? "border-yellow-600 bg-yellow-50" : "border-gray-200 hover:border-yellow-300"
                }`}
              >
                <div className="text-2xl mb-1">{topo.icon}</div>
                <div className="font-semibold text-sm">{topo.label}</div>
              </button>
            ))}
          </div>
        </div>

        {/* Current Use */}
        <div className="space-y-2">
          <Label htmlFor="currentUse">¿Qué cultivas actualmente? (opcional)</Label>
          <Input 
            id="currentUse" 
            placeholder="Ej: Papa, maíz..." 
            value={formData.currentUse} 
            onChange={(e) => setFormData({ ...formData, currentUse: e.target.value })} 
          />
        </div>

        {/* Notes */}
        <div className="space-y-2">
          <Label htmlFor="notes">Notas adicionales</Label>
          <Textarea
            id="notes"
            placeholder="Ej: Cerca del río, buen drenaje, sol todo el día..."
            value={formData.notes}
            onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
            rows={2}
          />
        </div>

        <div className="flex gap-3 pt-4">
          <Button 
            type="submit" 
            className="flex-1 bg-gradient-to-r from-yellow-600 to-amber-600" 
            disabled={!formData.name || !formData.area || (!formData.soilType && !formData.soilDescription) || !formData.topography}
          >
            Agregar Terreno
          </Button>
          <Button type="button" variant="outline" onClick={onCancel}>Cancelar</Button>
        </div>
      </form>
      </Card>
    </>
  );
};

// Supply Form
export const AddSupplyForm = ({ onSubmit, onCancel }: any) => {
  const [formData, setFormData] = useState({
    name: "",
    type: "",
    quantity: "",
    unit: "kg",
    expirationDate: "",
    location: "",
    notes: "",
  });

  const supplyTypes = [
    { value: "fertilizer", label: "Fertilizante", icon: "🧪" },
    { value: "seed", label: "Semilla", icon: "🌱" },
    { value: "pesticide", label: "Pesticida", icon: "🛡️" },
    { value: "herbicide", label: "Herbicida", icon: "🌿" },
    { value: "other", label: "Otro", icon: "📦" },
  ];

  return (
    <Card className="p-6 animate-fade-in">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h3 className="text-xl font-bold">Agregar Insumo</h3>
          <p className="text-sm text-muted-foreground">Registra tu inventario de insumos</p>
        </div>
        <Button variant="ghost" size="icon" onClick={onCancel}>
          <X className="h-5 w-5" />
        </Button>
      </div>

      <form onSubmit={(e) => { e.preventDefault(); onSubmit({ ...formData, quantity: parseFloat(formData.quantity) }); }} className="space-y-4">
        <div className="space-y-2">
          <Label>Tipo *</Label>
          <div className="grid grid-cols-5 gap-2">
            {supplyTypes.map((type) => (
              <button key={type.value} type="button" onClick={() => setFormData({ ...formData, type: type.value })} className={`p-3 rounded-lg border-2 ${formData.type === type.value ? "border-lime-600 bg-lime-50" : "border-gray-200"}`}>
                <div className="text-2xl mb-1">{type.icon}</div>
                <div className="text-xs font-semibold">{type.label}</div>
              </button>
            ))}
          </div>
        </div>

        <div className="space-y-2">
          <Label htmlFor="name">Nombre del Producto *</Label>
          <Input id="name" placeholder="Ej: Urea 46%, Semilla de maíz..." value={formData.name} onChange={(e) => setFormData({ ...formData, name: e.target.value })} required />
        </div>

        <div className="grid md:grid-cols-3 gap-4">
          <div className="space-y-2">
            <Label htmlFor="quantity">Cantidad *</Label>
            <Input id="quantity" type="number" placeholder="Ej: 50" value={formData.quantity} onChange={(e) => setFormData({ ...formData, quantity: e.target.value })} required />
          </div>
          <div className="space-y-2">
            <Label htmlFor="unit">Unidad *</Label>
            <select id="unit" value={formData.unit} onChange={(e) => setFormData({ ...formData, unit: e.target.value })} className="w-full h-10 px-3 rounded-md border">
              <option value="kg">kg</option>
              <option value="L">L</option>
              <option value="units">unidades</option>
            </select>
          </div>
          <div className="space-y-2">
            <Label htmlFor="expirationDate">Vencimiento</Label>
            <Input id="expirationDate" type="date" value={formData.expirationDate} onChange={(e) => setFormData({ ...formData, expirationDate: e.target.value })} />
          </div>
        </div>

        <div className="flex gap-3 pt-4">
          <Button type="submit" className="flex-1 bg-gradient-to-r from-lime-600 to-green-600" disabled={!formData.type || !formData.name || !formData.quantity}>
            Agregar Insumo
          </Button>
          <Button type="button" variant="outline" onClick={onCancel}>Cancelar</Button>
        </div>
      </form>
    </Card>
  );
};

// Worker Form
export const AddWorkerForm = ({ onSubmit, onCancel }: any) => {
  const [formData, setFormData] = useState({
    name: "",
    role: "",
    specialty: "",
    startDate: "",
    notes: "",
  });

  const roles = [
    { value: "permanent", label: "Permanente", icon: "👨‍🌾" },
    { value: "seasonal", label: "Temporal", icon: "🗓️" },
    { value: "family", label: "Familiar", icon: "👨‍👩‍👧" },
    { value: "contractor", label: "Contratista", icon: "🤝" },
  ];

  return (
    <Card className="p-6 animate-fade-in">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h3 className="text-xl font-bold">Agregar Trabajador</h3>
          <p className="text-sm text-muted-foreground">Registra tu equipo de trabajo</p>
        </div>
        <Button variant="ghost" size="icon" onClick={onCancel}>
          <X className="h-5 w-5" />
        </Button>
      </div>

      <form onSubmit={(e) => { e.preventDefault(); onSubmit(formData); }} className="space-y-4">
        <div className="space-y-2">
          <Label htmlFor="name">Nombre *</Label>
          <Input id="name" placeholder="Ej: Pedro García..." value={formData.name} onChange={(e) => setFormData({ ...formData, name: e.target.value })} required />
        </div>

        <div className="space-y-2">
          <Label>Tipo *</Label>
          <div className="grid grid-cols-4 gap-2">
            {roles.map((role) => (
              <button key={role.value} type="button" onClick={() => setFormData({ ...formData, role: role.value })} className={`p-3 rounded-lg border-2 ${formData.role === role.value ? "border-rose-600 bg-rose-50" : "border-gray-200"}`}>
                <div className="text-2xl mb-1">{role.icon}</div>
                <div className="text-xs font-semibold">{role.label}</div>
              </button>
            ))}
          </div>
        </div>

        <div className="grid md:grid-cols-2 gap-4">
          <div className="space-y-2">
            <Label htmlFor="specialty">Especialidad</Label>
            <Input id="specialty" placeholder="Ej: Riego, Cosecha..." value={formData.specialty} onChange={(e) => setFormData({ ...formData, specialty: e.target.value })} />
          </div>
          <div className="space-y-2">
            <Label htmlFor="startDate">Fecha de Inicio</Label>
            <Input id="startDate" type="date" value={formData.startDate} onChange={(e) => setFormData({ ...formData, startDate: e.target.value })} />
          </div>
        </div>

        <div className="flex gap-3 pt-4">
          <Button type="submit" className="flex-1 bg-gradient-to-r from-rose-600 to-pink-600" disabled={!formData.name || !formData.role}>
            Agregar Trabajador
          </Button>
          <Button type="button" variant="outline" onClick={onCancel}>Cancelar</Button>
        </div>
      </form>
    </Card>
  );
};
