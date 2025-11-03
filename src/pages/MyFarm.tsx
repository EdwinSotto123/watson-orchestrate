import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useApp } from "@/context/AppContext";
import {
  Sprout,
  Bell,
  Settings,
  Sparkles,
  MapPin,
  User,
  Award,
  ArrowRight,
  Tractor,
  Home,
  Cloud,
  Bot,
  AlertTriangle,
  ChevronRight,
  CloudRain,
  Sun,
  Droplets,
  Wind,
  Thermometer,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import { LocationPicker } from "@/components/LocationPicker";
import { AddCropForm } from "@/components/AddCropForm";
import { AddKnowledgeForm } from "@/components/AddKnowledgeForm";
import { AddToolForm } from "@/components/AddToolForm";
import { AddWaterSourceForm } from "@/components/AddWaterSourceForm";
import { AddAnimalForm, AddStorageForm, AddLandForm, AddSupplyForm, AddWorkerForm } from "@/components/FarmResourceForms";
import { AddProblemForm } from "@/components/AddProblemForm";

type FarmSection = "overview" | "weather" | "ai" | "alerts";
type ResourceView = "crops" | "knowledge" | "tools" | "animals" | "water" | "storage" | "land" | "supplies" | "workers" | "problems" | null;

const MyFarm = () => {
  const navigate = useNavigate();
  const { usdcBalance, farmData, saveFarmData } = useApp();
  const [showMap, setShowMap] = useState(false);
  const [activeSection, setActiveSection] = useState<FarmSection>("overview");
  const [activeResourceView, setActiveResourceView] = useState<ResourceView>(null);
  const [showAddForm, setShowAddForm] = useState(false);

  // Form state
  const [formData, setFormData] = useState({
    name: farmData.name || "",
    location: farmData.location || "",
    coordinates: farmData.coordinates,
    experienceLevel: farmData.experienceLevel || "",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    saveFarmData({
      name: formData.name,
      location: formData.location,
      coordinates: formData.coordinates,
      experienceLevel: formData.experienceLevel,
      hasCompletedOnboarding: true,
    });
  };

  const handleLocationSelect = (location: { lat: number; lng: number; address: string }) => {
    setFormData({
      ...formData,
      location: location.address,
      coordinates: { lat: location.lat, lng: location.lng },
    });
    setShowMap(false);
  };

  const handleAddCrop = (cropData: any) => {
    const newCrop = {
      id: Date.now().toString(),
      ...cropData,
    };
    saveFarmData({
      crops: [...(farmData.crops || []), newCrop],
    });
    setShowAddForm(false);
  };

  const handleAddKnowledge = (knowledgeData: any) => {
    const newKnowledge = {
      id: Date.now().toString(),
      ...knowledgeData,
    };
    saveFarmData({
      knowledge: [...(farmData.knowledge || []), newKnowledge],
    });
    setShowAddForm(false);
  };

  const handleDeleteCrop = (id: string) => {
    saveFarmData({
      crops: farmData.crops.filter(c => c.id !== id),
    });
  };

  const handleDeleteKnowledge = (id: string) => {
    saveFarmData({
      knowledge: farmData.knowledge.filter(k => k.id !== id),
    });
  };

  const handleAddTool = (toolData: any) => {
    const newTool = { id: Date.now().toString(), ...toolData };
    saveFarmData({ tools: [...(farmData.tools || []), newTool] });
    setShowAddForm(false);
  };

  const handleAddAnimal = (animalData: any) => {
    const newAnimal = { id: Date.now().toString(), ...animalData };
    saveFarmData({ animals: [...(farmData.animals || []), newAnimal] });
    setShowAddForm(false);
  };

  const handleAddWaterSource = (waterData: any) => {
    const newWater = { id: Date.now().toString(), ...waterData };
    saveFarmData({ waterSources: [...(farmData.waterSources || []), newWater] });
    setShowAddForm(false);
  };

  const handleAddStorage = (storageData: any) => {
    const newStorage = { id: Date.now().toString(), ...storageData };
    saveFarmData({ storages: [...(farmData.storages || []), newStorage] });
    setShowAddForm(false);
  };

  const handleAddLand = (landData: any) => {
    const newLand = { id: Date.now().toString(), ...landData };
    saveFarmData({ lands: [...(farmData.lands || []), newLand] });
    setShowAddForm(false);
  };

  const handleAddSupply = (supplyData: any) => {
    const newSupply = { id: Date.now().toString(), ...supplyData };
    saveFarmData({ supplies: [...(farmData.supplies || []), newSupply] });
    setShowAddForm(false);
  };

  const handleAddWorker = (workerData: any) => {
    const newWorker = { id: Date.now().toString(), ...workerData };
    saveFarmData({ workers: [...(farmData.workers || []), newWorker] });
    setShowAddForm(false);
  };

  const handleAddProblem = (problemData: any) => {
    const newProblem = { id: Date.now().toString(), ...problemData };
    saveFarmData({ problems: [...(farmData.problems || []), newProblem] });
    setShowAddForm(false);
  };

  const experienceLevels = [
    { value: "beginner", label: "Principiante", description: "Menos de 2 años", icon: "🌱" },
    { value: "intermediate", label: "Intermedio", description: "2-5 años", icon: "🌾" },
    { value: "advanced", label: "Avanzado", description: "5-10 años", icon: "🚜" },
    { value: "expert", label: "Experto", description: "Más de 10 años", icon: "🏆" },
  ];

  return (
    <div className="min-h-screen bg-gradient-subtle">
      {/* Header */}
      <header className="bg-card/80 backdrop-blur-lg border-b sticky top-0 z-50 shadow-lg">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-8">
              <div className="flex items-center gap-3 cursor-pointer" onClick={() => navigate("/dashboard")}>
                <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-green-600 to-emerald-700 flex items-center justify-center shadow-lg">
                  <Sprout className="h-6 w-6 text-white" />
                </div>
                <h1 className="text-2xl font-bold bg-gradient-to-r from-green-600 to-emerald-600 bg-clip-text text-transparent">AgriPool</h1>
              </div>
              <nav className="hidden md:flex gap-6">
                <button
                  className="text-muted-foreground hover:text-foreground transition-colors font-medium"
                  onClick={() => navigate("/dashboard")}
                >
                  Inicio
                </button>
                <button
                  className="text-muted-foreground hover:text-foreground transition-colors font-medium"
                  onClick={() => navigate("/explore")}
                >
                  Explorar
                </button>
                <button
                  className="text-muted-foreground hover:text-foreground transition-colors font-medium"
                  onClick={() => navigate("/my-campaigns")}
                >
                  Mis Campañas
                </button>
                <button className="text-foreground font-semibold border-b-2 border-green-600 pb-1 hover-scale">
                  Mi Chacra
                </button>
              </nav>
            </div>
            <div className="flex items-center gap-3">
              <Button variant="outline" size="icon" className="relative hover-scale">
                <Bell className="h-5 w-5" />
                <span className="absolute -top-1 -right-1 w-5 h-5 bg-error text-white text-xs rounded-full flex items-center justify-center">
                  3
                </span>
              </Button>
              <Button
                variant="outline"
                size="icon"
                className="hover-scale"
                onClick={() => navigate("/profile")}
              >
                <Settings className="h-5 w-5" />
              </Button>
              <div
                className="flex items-center gap-3 p-2 pr-4 rounded-xl bg-gradient-card border hover-lift cursor-pointer"
                onClick={() => navigate("/profile")}
              >
                <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-green-600 to-emerald-700 flex items-center justify-center font-bold text-white shadow-lg">
                  JQ
                </div>
                <div className="hidden sm:block">
                  <div className="text-sm font-semibold">Juan Quispe</div>
                  <div className="text-xs text-muted-foreground flex items-center gap-1">
                    <Sparkles className="h-3 w-3" />
                    ${usdcBalance.toFixed(2)} USDC
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </header>

      <div className="container mx-auto px-4 py-8">
        {!farmData.hasCompletedOnboarding ? (
          /* Onboarding Form */
          <div className="max-w-3xl mx-auto">
            <Card className="p-8 md:p-12 bg-gradient-to-br from-green-50 to-emerald-50 border-green-200">
              {/* Welcome Header */}
              <div className="text-center mb-8">
                <div className="w-24 h-24 mx-auto mb-6 rounded-full bg-gradient-to-br from-green-600 to-emerald-600 flex items-center justify-center shadow-2xl animate-bounce-subtle">
                  <Tractor className="h-12 w-12 text-white" />
                </div>
                <h1 className="text-4xl font-bold mb-3 bg-gradient-to-r from-green-600 to-emerald-600 bg-clip-text text-transparent">
                  ¡Bienvenido a tu Chacra Virtual! 🌾
                </h1>
                <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
                  Un lugar donde podrás gestionar todo sobre tus cosechas y animales.
                  Mediante IA te recomendaremos las mejores opciones y productos, así como alertas personalizadas.
                </p>
              </div>

              {/* Form */}
              <form onSubmit={handleSubmit} className="space-y-6">
                {/* Name Field */}
                <div className="space-y-2">
                  <Label htmlFor="name" className="text-base font-semibold flex items-center gap-2">
                    <User className="h-5 w-5 text-green-600" />
                    Nombre y Apellido o Apodo
                  </Label>
                  <Input
                    id="name"
                    placeholder="Ej: Juan Quispe o 'El Chacarero'"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    required
                    className="h-12 text-lg"
                  />
                  <p className="text-sm text-muted-foreground">
                    ¿Cómo te gustaría que te llamemos?
                  </p>
                </div>

                {/* Location Field */}
                <div className="space-y-2">
                  <Label htmlFor="location" className="text-base font-semibold flex items-center gap-2">
                    <MapPin className="h-5 w-5 text-green-600" />
                    Ubicación de tu Chacra
                  </Label>

                  {!showMap ? (
                    <>
                      <div className="flex gap-2">
                        <Input
                          id="location"
                          placeholder="Ej: Huancayo, Junín"
                          value={formData.location}
                          onChange={(e) => setFormData({ ...formData, location: e.target.value })}
                          required
                          className="h-12 text-lg flex-1"
                        />
                        <Button
                          type="button"
                          variant="outline"
                          onClick={() => setShowMap(true)}
                          className="h-12 px-6"
                        >
                          <MapPin className="h-5 w-5 mr-2" />
                          Mapa
                        </Button>
                      </div>
                      <p className="text-sm text-muted-foreground">
                        Esto nos ayudará a recomendarte productos cercanos y clima local
                      </p>
                    </>
                  ) : (
                    <div className="space-y-3">
                      <LocationPicker
                        onLocationSelect={handleLocationSelect}
                        initialPosition={formData.coordinates}
                      />
                      <Button
                        type="button"
                        variant="outline"
                        onClick={() => setShowMap(false)}
                        className="w-full"
                      >
                        Cancelar
                      </Button>
                    </div>
                  )}
                </div>

                {/* Experience Level */}
                <div className="space-y-3">
                  <Label className="text-base font-semibold flex items-center gap-2">
                    <Award className="h-5 w-5 text-green-600" />
                    Nivel de Experiencia
                  </Label>
                  <div className="grid md:grid-cols-2 gap-3">
                    {experienceLevels.map((level) => (
                      <Card
                        key={level.value}
                        className={`p-4 cursor-pointer transition-all hover-lift ${formData.experienceLevel === level.value
                          ? "border-2 border-green-600 bg-green-50"
                          : "border hover:border-green-300"
                          }`}
                        onClick={() => setFormData({ ...formData, experienceLevel: level.value })}
                      >
                        <div className="flex items-center gap-3">
                          <div className="text-3xl">{level.icon}</div>
                          <div className="flex-1">
                            <div className="font-semibold">{level.label}</div>
                            <div className="text-sm text-muted-foreground">{level.description}</div>
                          </div>
                          {formData.experienceLevel === level.value && (
                            <div className="w-6 h-6 rounded-full bg-green-600 flex items-center justify-center">
                              <span className="text-white text-xs">✓</span>
                            </div>
                          )}
                        </div>
                      </Card>
                    ))}
                  </div>
                </div>

                {/* Submit Button */}
                <Button
                  type="submit"
                  size="lg"
                  className="w-full h-14 text-lg bg-gradient-to-r from-green-600 to-emerald-600 hover:from-green-700 hover:to-emerald-700 shadow-lg"
                  disabled={!formData.name || !formData.location || !formData.experienceLevel}
                >
                  Comenzar mi Chacra Virtual
                  <ArrowRight className="h-5 w-5 ml-2" />
                </Button>
              </form>

              {/* Benefits */}
              <div className="mt-8 pt-8 border-t">
                <h3 className="font-semibold mb-4 text-center">¿Qué obtendrás?</h3>
                <div className="grid md:grid-cols-3 gap-4">
                  <div className="text-center">
                    <div className="text-3xl mb-2">🤖</div>
                    <div className="font-semibold text-sm">Recomendaciones IA</div>
                    <div className="text-xs text-muted-foreground">Productos ideales para tu cultivo</div>
                  </div>
                  <div className="text-center">
                    <div className="text-3xl mb-2">🔔</div>
                    <div className="font-semibold text-sm">Alertas Personalizadas</div>
                    <div className="text-xs text-muted-foreground">Clima, plagas y más</div>
                  </div>
                  <div className="text-center">
                    <div className="text-3xl mb-2">📊</div>
                    <div className="font-semibold text-sm">Gestión Completa</div>
                    <div className="text-xs text-muted-foreground">Cosechas y animales</div>
                  </div>
                </div>
              </div>
            </Card>
          </div>
        ) : (
          /* Dashboard after onboarding */
          <div className="flex gap-6">
            {/* Sidebar */}
            <aside className="w-64 flex-shrink-0">
              <Card className="p-4 sticky top-24">
                <div className="mb-6">
                  <div className="flex items-center gap-3 mb-2">
                    <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-green-600 to-emerald-600 flex items-center justify-center">
                      <Tractor className="h-6 w-6 text-white" />
                    </div>
                    <div>
                      <div className="font-bold">{farmData.name}</div>
                      <div className="text-xs text-muted-foreground">{farmData.location}</div>
                    </div>
                  </div>
                  <Badge variant="outline" className="w-full justify-center">
                    {farmData.experienceLevel === "beginner" && "🌱 Principiante"}
                    {farmData.experienceLevel === "intermediate" && "🌾 Intermedio"}
                    {farmData.experienceLevel === "advanced" && "🚜 Avanzado"}
                    {farmData.experienceLevel === "expert" && "🏆 Experto"}
                  </Badge>
                </div>

                <nav className="space-y-2">
                  <button
                    onClick={() => setActiveSection("overview")}
                    className={`w-full flex items-center justify-between p-3 rounded-lg transition-all ${activeSection === "overview"
                      ? "bg-gradient-to-r from-green-600 to-emerald-600 text-white shadow-lg"
                      : "hover:bg-accent"
                      }`}
                  >
                    <div className="flex items-center gap-3">
                      <Home className="h-5 w-5" />
                      <span className="font-medium">Mi Granja</span>
                    </div>
                    <ChevronRight className="h-4 w-4" />
                  </button>

                  <button
                    onClick={() => setActiveSection("weather")}
                    className={`w-full flex items-center justify-between p-3 rounded-lg transition-all ${activeSection === "weather"
                      ? "bg-gradient-to-r from-green-600 to-emerald-600 text-white shadow-lg"
                      : "hover:bg-accent"
                      }`}
                  >
                    <div className="flex items-center gap-3">
                      <Cloud className="h-5 w-5" />
                      <span className="font-medium">Clima</span>
                    </div>
                    <ChevronRight className="h-4 w-4" />
                  </button>

                  <button
                    onClick={() => setActiveSection("ai")}
                    className={`w-full flex items-center justify-between p-3 rounded-lg transition-all ${activeSection === "ai"
                      ? "bg-gradient-to-r from-green-600 to-emerald-600 text-white shadow-lg"
                      : "hover:bg-accent"
                      }`}
                  >
                    <div className="flex items-center gap-3">
                      <Bot className="h-5 w-5" />
                      <span className="font-medium">IA Asistente</span>
                    </div>
                    <Badge variant="secondary" className="text-xs">
                      Beta
                    </Badge>
                  </button>

                  <button
                    onClick={() => setActiveSection("alerts")}
                    className={`w-full flex items-center justify-between p-3 rounded-lg transition-all ${activeSection === "alerts"
                      ? "bg-gradient-to-r from-green-600 to-emerald-600 text-white shadow-lg"
                      : "hover:bg-accent"
                      }`}
                  >
                    <div className="flex items-center gap-3">
                      <AlertTriangle className="h-5 w-5" />
                      <span className="font-medium">Alertas</span>
                    </div>
                    <Badge variant="destructive" className="text-xs">
                      3
                    </Badge>
                  </button>
                </nav>

                <div className="mt-6 pt-6 border-t">
                  <Button
                    variant="outline"
                    className="w-full"
                    onClick={() => saveFarmData({ hasCompletedOnboarding: false })}
                  >
                    <Settings className="h-4 w-4 mr-2" />
                    Editar Perfil
                  </Button>
                </div>
              </Card>
            </aside>

            {/* Main Content */}
            <main className="flex-1">
              {activeSection === "overview" && !activeResourceView && (
                <div>
                  <div className="mb-6">
                    <h1 className="text-3xl font-bold mb-2">Mi Granja</h1>
                    <p className="text-muted-foreground">
                      Registra todos tus recursos para recibir recomendaciones personalizadas de IA
                    </p>
                  </div>

                  {/* Info Banner */}
                  <Card className="p-4 mb-6 bg-gradient-to-r from-blue-50 to-cyan-50 border-blue-200">
                    <div className="flex items-start gap-3">
                      <Bot className="h-5 w-5 text-blue-600 mt-0.5" />
                      <div className="flex-1">
                        <h4 className="font-semibold text-sm mb-1">¿Por qué registrar mis recursos?</h4>
                        <p className="text-xs text-muted-foreground">
                          Mientras más información proporciones, mejor podrá la IA recomendarte productos,
                          alertarte sobre problemas y optimizar tu producción.
                        </p>
                      </div>
                    </div>
                  </Card>

                  {/* Resources Grid */}
                  <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
                    {/* Mis Cultivos */}
                    <Card
                      className="p-5 hover-lift cursor-pointer bg-gradient-to-br from-green-50 to-emerald-50 border-green-200"
                      onClick={() => setActiveResourceView("crops")}
                    >
                      <div className="flex items-center justify-between mb-3">
                        <div className="flex items-center gap-2">
                          <div className="text-2xl">🌾</div>
                          <h3 className="font-bold">Mis Cultivos</h3>
                        </div>
                        <ChevronRight className="h-5 w-5 text-green-600" />
                      </div>
                      <p className="text-xs text-muted-foreground mb-2">
                        Registra qué cultivas y en qué etapa está
                      </p>
                      <div className="text-2xl font-bold text-green-600">{farmData.crops?.length || 0}</div>
                      <div className="text-xs text-muted-foreground">cultivos registrados</div>
                    </Card>

                    {/* Mis Animales */}
                    <Card
                      className="p-5 hover-lift cursor-pointer bg-gradient-to-br from-amber-50 to-orange-50 border-amber-200"
                      onClick={() => setActiveResourceView("animals")}
                    >
                      <div className="flex items-center justify-between mb-3">
                        <div className="flex items-center gap-2">
                          <div className="text-2xl">🐄</div>
                          <h3 className="font-bold">Mis Animales</h3>
                        </div>
                        <ChevronRight className="h-5 w-5 text-amber-600" />
                      </div>
                      <p className="text-xs text-muted-foreground mb-2">
                        Ganado, aves, cuyes y otros animales
                      </p>
                      <div className="text-2xl font-bold text-amber-600">{farmData.animals?.length || 0}</div>
                      <div className="text-xs text-muted-foreground">animales registrados</div>
                    </Card>

                    {/* Mis Herramientas */}
                    <Card
                      className="p-5 hover-lift cursor-pointer bg-gradient-to-br from-purple-50 to-pink-50 border-purple-200"
                      onClick={() => setActiveResourceView("tools")}
                    >
                      <div className="flex items-center justify-between mb-3">
                        <div className="flex items-center gap-2">
                          <div className="text-2xl">🔧</div>
                          <h3 className="font-bold">Mis Herramientas</h3>
                        </div>
                        <ChevronRight className="h-5 w-5 text-purple-600" />
                      </div>
                      <p className="text-xs text-muted-foreground mb-2">
                        Tractores, arados, fumigadoras, etc.
                      </p>
                      <div className="text-2xl font-bold text-purple-600">{farmData.tools?.length || 0}</div>
                      <div className="text-xs text-muted-foreground">herramientas registradas</div>
                    </Card>

                    {/* Mis Conocimientos */}
                    <Card
                      className="p-5 hover-lift cursor-pointer bg-gradient-to-br from-blue-50 to-cyan-50 border-blue-200"
                      onClick={() => setActiveResourceView("knowledge")}
                    >
                      <div className="flex items-center justify-between mb-3">
                        <div className="flex items-center gap-2">
                          <div className="text-2xl">📚</div>
                          <h3 className="font-bold">Mis Conocimientos</h3>
                        </div>
                        <ChevronRight className="h-5 w-5 text-blue-600" />
                      </div>
                      <p className="text-xs text-muted-foreground mb-2">
                        Técnicas, capacitaciones y experiencia
                      </p>
                      <div className="text-2xl font-bold text-blue-600">{farmData.knowledge?.length || 0}</div>
                      <div className="text-xs text-muted-foreground">conocimientos registrados</div>
                    </Card>

                    {/* Mis Fuentes de Agua */}
                    <Card
                      className="p-5 hover-lift cursor-pointer bg-gradient-to-br from-cyan-50 to-blue-50 border-cyan-200"
                      onClick={() => setActiveResourceView("water")}
                    >
                      <div className="flex items-center justify-between mb-3">
                        <div className="flex items-center gap-2">
                          <div className="text-2xl">💧</div>
                          <h3 className="font-bold">Fuentes de Agua</h3>
                        </div>
                        <ChevronRight className="h-5 w-5 text-cyan-600" />
                      </div>
                      <p className="text-xs text-muted-foreground mb-2">
                        Pozos, ríos, reservorios, sistemas de riego
                      </p>
                      <div className="text-2xl font-bold text-cyan-600">{farmData.waterSources?.length || 0}</div>
                      <div className="text-xs text-muted-foreground">fuentes registradas</div>
                    </Card>

                    {/* Mis Almacenes */}
                    <Card
                      className="p-5 hover-lift cursor-pointer bg-gradient-to-br from-slate-50 to-gray-50 border-slate-200"
                      onClick={() => setActiveResourceView("storage")}
                    >
                      <div className="flex items-center justify-between mb-3">
                        <div className="flex items-center gap-2">
                          <div className="text-2xl">🏚️</div>
                          <h3 className="font-bold">Mis Almacenes</h3>
                        </div>
                        <ChevronRight className="h-5 w-5 text-slate-600" />
                      </div>
                      <p className="text-xs text-muted-foreground mb-2">
                        Silos, galpones, depósitos de insumos
                      </p>
                      <div className="text-2xl font-bold text-slate-600">{farmData.storages?.length || 0}</div>
                      <div className="text-xs text-muted-foreground">almacenes registrados</div>
                    </Card>

                    {/* Mis Terrenos */}
                    <Card
                      className="p-5 hover-lift cursor-pointer bg-gradient-to-br from-yellow-50 to-amber-50 border-yellow-200"
                      onClick={() => setActiveResourceView("land")}
                    >
                      <div className="flex items-center justify-between mb-3">
                        <div className="flex items-center gap-2">
                          <div className="text-2xl">🗺️</div>
                          <h3 className="font-bold">Mis Terrenos</h3>
                        </div>
                        <ChevronRight className="h-5 w-5 text-yellow-600" />
                      </div>
                      <p className="text-xs text-muted-foreground mb-2">
                        Hectáreas, tipo de suelo, topografía
                      </p>
                      <div className="text-2xl font-bold text-yellow-600">{farmData.lands?.length || 0}</div>
                      <div className="text-xs text-muted-foreground">terrenos registrados</div>
                    </Card>

                    {/* Mis Insumos */}
                    <Card
                      className="p-5 hover-lift cursor-pointer bg-gradient-to-br from-lime-50 to-green-50 border-lime-200"
                      onClick={() => setActiveResourceView("supplies")}
                    >
                      <div className="flex items-center justify-between mb-3">
                        <div className="flex items-center gap-2">
                          <div className="text-2xl">🧪</div>
                          <h3 className="font-bold">Mis Insumos</h3>
                        </div>
                        <ChevronRight className="h-5 w-5 text-lime-600" />
                      </div>
                      <p className="text-xs text-muted-foreground mb-2">
                        Fertilizantes, semillas, pesticidas en stock
                      </p>
                      <div className="text-2xl font-bold text-lime-600">{farmData.supplies?.length || 0}</div>
                      <div className="text-xs text-muted-foreground">insumos en inventario</div>
                    </Card>

                    {/* Mis Trabajadores */}
                    <Card
                      className="p-5 hover-lift cursor-pointer bg-gradient-to-br from-rose-50 to-pink-50 border-rose-200"
                      onClick={() => setActiveResourceView("workers")}
                    >
                      <div className="flex items-center justify-between mb-3">
                        <div className="flex items-center gap-2">
                          <div className="text-2xl">👥</div>
                          <h3 className="font-bold">Mis Trabajadores</h3>
                        </div>
                        <ChevronRight className="h-5 w-5 text-rose-600" />
                      </div>
                      <p className="text-xs text-muted-foreground mb-2">
                        Personal permanente y temporal
                      </p>
                      <div className="text-2xl font-bold text-rose-600">{farmData.workers?.length || 0}</div>
                      <div className="text-xs text-muted-foreground">trabajadores registrados</div>
                    </Card>

                    {/* Mis Problemas */}
                    <Card
                      className="p-5 hover-lift cursor-pointer bg-gradient-to-br from-red-50 to-orange-50 border-red-200"
                      onClick={() => setActiveResourceView("problems")}
                    >
                      <div className="flex items-center justify-between mb-3">
                        <div className="flex items-center gap-2">
                          <div className="text-2xl">🚨</div>
                          <h3 className="font-bold">Mis Problemas</h3>
                        </div>
                        <ChevronRight className="h-5 w-5 text-red-600" />
                      </div>
                      <p className="text-xs text-muted-foreground mb-2">
                        Plagas, enfermedades, sequía, etc.
                      </p>
                      <div className="text-2xl font-bold text-red-600">{farmData.problems?.length || 0}</div>
                      <div className="text-xs text-muted-foreground">problemas reportados</div>
                      {farmData.problems && farmData.problems.filter(p => p.status === "open").length > 0 && (
                        <Badge className="mt-2 bg-red-600 text-white">
                          {farmData.problems.filter(p => p.status === "open").length} sin resolver
                        </Badge>
                      )}
                    </Card>
                  </div>

                  {/* Summary Card */}
                  <Card className="p-6 mt-6 bg-gradient-to-r from-green-50 to-emerald-50 border-green-200">
                    <div className="flex items-center justify-between">
                      <div>
                        <h3 className="font-bold text-lg mb-1">Perfil de Granja</h3>
                        <p className="text-sm text-muted-foreground">
                          Completa tu perfil para obtener mejores recomendaciones
                        </p>
                      </div>
                      <div className="text-center">
                        <div className="text-4xl font-bold text-green-600">0%</div>
                        <div className="text-xs text-muted-foreground">completado</div>
                      </div>
                    </div>
                    <div className="mt-4 h-2 bg-gray-200 rounded-full overflow-hidden">
                      <div className="h-full bg-gradient-to-r from-green-600 to-emerald-600" style={{ width: "0%" }}></div>
                    </div>
                  </Card>
                </div>
              )}

              {activeSection === "weather" && !activeResourceView && (
                <div>
                  <div className="mb-6">
                    <h1 className="text-3xl font-bold mb-2 flex items-center gap-2">
                      <Cloud className="h-8 w-8 text-blue-600" />
                      Clima y Pronóstico
                    </h1>
                    <p className="text-muted-foreground">
                      Información meteorológica para {farmData.location}
                    </p>
                  </div>

                  {/* Current Weather */}
                  <Card className="p-6 mb-6 bg-gradient-to-br from-blue-50 to-cyan-50 border-blue-200">
                    <div className="flex items-center justify-between mb-4">
                      <div>
                        <h3 className="text-lg font-bold mb-1">Clima Actual</h3>
                        <p className="text-sm text-muted-foreground">{farmData.location}</p>
                      </div>
                      <div className="text-5xl">☀️</div>
                    </div>
                    <div className="grid md:grid-cols-4 gap-4">
                      <div className="text-center p-4 bg-white/50 rounded-lg">
                        <Thermometer className="h-6 w-6 mx-auto mb-2 text-red-600" />
                        <div className="text-2xl font-bold">24°C</div>
                        <div className="text-xs text-muted-foreground">Temperatura</div>
                      </div>
                      <div className="text-center p-4 bg-white/50 rounded-lg">
                        <Droplets className="h-6 w-6 mx-auto mb-2 text-blue-600" />
                        <div className="text-2xl font-bold">65%</div>
                        <div className="text-xs text-muted-foreground">Humedad</div>
                      </div>
                      <div className="text-center p-4 bg-white/50 rounded-lg">
                        <Wind className="h-6 w-6 mx-auto mb-2 text-gray-600" />
                        <div className="text-2xl font-bold">12 km/h</div>
                        <div className="text-xs text-muted-foreground">Viento</div>
                      </div>
                      <div className="text-center p-4 bg-white/50 rounded-lg">
                        <CloudRain className="h-6 w-6 mx-auto mb-2 text-cyan-600" />
                        <div className="text-2xl font-bold">20%</div>
                        <div className="text-xs text-muted-foreground">Lluvia</div>
                      </div>
                    </div>
                  </Card>

                  {/* 7-Day Forecast */}
                  <Card className="p-6 mb-6">
                    <h3 className="font-bold text-lg mb-4">Pronóstico de 7 Días</h3>
                    <div className="grid grid-cols-7 gap-2">
                      {["Lun", "Mar", "Mié", "Jue", "Vie", "Sáb", "Dom"].map((day, index) => (
                        <div key={day} className="text-center p-3 bg-accent/50 rounded-lg">
                          <div className="text-xs font-semibold mb-2">{day}</div>
                          <div className="text-2xl mb-2">
                            {index < 2 ? "☀️" : index < 4 ? "⛅" : "🌧️"}
                          </div>
                          <div className="text-xs font-bold">{24 - index}°</div>
                          <div className="text-xs text-muted-foreground">{18 - index}°</div>
                        </div>
                      ))}
                    </div>
                  </Card>

                  {/* Weather Insights for Crops */}
                  <div className="grid md:grid-cols-2 gap-6 mb-6">
                    <Card className="p-6 bg-gradient-to-br from-green-50 to-emerald-50 border-green-200">
                      <div className="flex items-start gap-3 mb-4">
                        <div className="w-10 h-10 rounded-full bg-green-600 flex items-center justify-center">
                          <Sprout className="h-5 w-5 text-white" />
                        </div>
                        <div>
                          <h3 className="font-bold mb-1">Condiciones Ideales para Siembra</h3>
                          <p className="text-sm text-muted-foreground">
                            Las condiciones actuales son favorables para sembrar papa y maíz.
                            Temperatura y humedad óptimas.
                          </p>
                        </div>
                      </div>
                      <div className="flex gap-2">
                        <Badge className="bg-green-600">✓ Temperatura ideal</Badge>
                        <Badge className="bg-green-600">✓ Humedad buena</Badge>
                      </div>
                    </Card>

                    <Card className="p-6 bg-gradient-to-br from-yellow-50 to-amber-50 border-yellow-200">
                      <div className="flex items-start gap-3 mb-4">
                        <div className="w-10 h-10 rounded-full bg-yellow-600 flex items-center justify-center">
                          <AlertTriangle className="h-5 w-5 text-white" />
                        </div>
                        <div>
                          <h3 className="font-bold mb-1">Alerta: Lluvias Próximas</h3>
                          <p className="text-sm text-muted-foreground">
                            Se esperan lluvias moderadas en 3 días. Considera aplicar fungicidas
                            preventivos antes de las lluvias.
                          </p>
                        </div>
                      </div>
                      <Button size="sm" variant="outline">Ver Recomendaciones</Button>
                    </Card>
                  </div>

                  {/* Climate Impact on Crops */}
                  <Card className="p-6">
                    <h3 className="font-bold text-lg mb-4">Impacto del Clima en tus Cultivos</h3>
                    <div className="space-y-4">
                      <div className="p-4 bg-accent/50 rounded-lg">
                        <div className="flex items-center justify-between mb-2">
                          <div className="flex items-center gap-2">
                            <span className="text-2xl">🌾</span>
                            <span className="font-semibold">Papa</span>
                          </div>
                          <Badge className="bg-green-600">Condiciones Óptimas</Badge>
                        </div>
                        <p className="text-sm text-muted-foreground">
                          La temperatura actual (24°C) y humedad (65%) son ideales para el crecimiento.
                          Mantén el riego regular.
                        </p>
                      </div>

                      <div className="p-4 bg-accent/50 rounded-lg">
                        <div className="flex items-center justify-between mb-2">
                          <div className="flex items-center gap-2">
                            <span className="text-2xl">🌽</span>
                            <span className="font-semibold">Maíz</span>
                          </div>
                          <Badge className="bg-yellow-600">Atención Requerida</Badge>
                        </div>
                        <p className="text-sm text-muted-foreground">
                          Las lluvias próximas pueden favorecer hongos. Considera aplicar fungicida preventivo
                          en las próximas 48 horas.
                        </p>
                      </div>

                      <div className="p-4 bg-accent/50 rounded-lg">
                        <div className="flex items-center justify-between mb-2">
                          <div className="flex items-center gap-2">
                            <span className="text-2xl">🥕</span>
                            <span className="font-semibold">Zanahoria</span>
                          </div>
                          <Badge className="bg-green-600">Excelente</Badge>
                        </div>
                        <p className="text-sm text-muted-foreground">
                          Condiciones perfectas para desarrollo de raíces. La humedad del suelo es ideal.
                        </p>
                      </div>
                    </div>
                  </Card>

                  {/* Weather Tips */}
                  <Card className="p-6 mt-6 bg-gradient-to-r from-blue-50 to-cyan-50 border-blue-200">
                    <h3 className="font-bold text-lg mb-4">💡 Consejos Basados en el Clima</h3>
                    <ul className="space-y-2 text-sm">
                      <li className="flex items-start gap-2">
                        <span className="text-green-600">✓</span>
                        <span>Aprovecha los próximos 2 días soleados para aplicar herbicidas</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <span className="text-green-600">✓</span>
                        <span>Prepara sistemas de drenaje antes de las lluvias del viernes</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <span className="text-green-600">✓</span>
                        <span>La humedad alta favorece el desarrollo de plagas, monitorea tus cultivos</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <span className="text-green-600">✓</span>
                        <span>Temperatura nocturna ideal para polinización de cultivos de fruto</span>
                      </li>
                    </ul>
                  </Card>
                </div>
              )}

              {activeSection === "ai" && !activeResourceView && (
                <div>
                  <div className="mb-6">
                    <h1 className="text-3xl font-bold mb-2 flex items-center gap-2">
                      <Bot className="h-8 w-8 text-purple-600" />
                      IA Asistente Agrícola
                      <Badge variant="secondary">Beta</Badge>
                    </h1>
                    <p className="text-muted-foreground">
                      Tu asistente inteligente personalizado basado en tus recursos
                    </p>
                  </div>

                  {/* AI Insights Dashboard */}
                  <div className="grid md:grid-cols-3 gap-4 mb-6">
                    <Card className="p-5 bg-gradient-to-br from-purple-50 to-pink-50 border-purple-200">
                      <div className="flex items-center gap-3 mb-3">
                        <div className="w-10 h-10 rounded-full bg-purple-600 flex items-center justify-center">
                          <Sprout className="h-5 w-5 text-white" />
                        </div>
                        <div>
                          <div className="text-2xl font-bold text-purple-600">{farmData.crops?.length || 0}</div>
                          <div className="text-xs text-muted-foreground">Cultivos Analizados</div>
                        </div>
                      </div>
                    </Card>

                    <Card className="p-5 bg-gradient-to-br from-blue-50 to-cyan-50 border-blue-200">
                      <div className="flex items-center gap-3 mb-3">
                        <div className="w-10 h-10 rounded-full bg-blue-600 flex items-center justify-center">
                          <Sparkles className="h-5 w-5 text-white" />
                        </div>
                        <div>
                          <div className="text-2xl font-bold text-blue-600">12</div>
                          <div className="text-xs text-muted-foreground">Recomendaciones</div>
                        </div>
                      </div>
                    </Card>

                    <Card className="p-5 bg-gradient-to-br from-green-50 to-emerald-50 border-green-200">
                      <div className="flex items-center gap-3 mb-3">
                        <div className="w-10 h-10 rounded-full bg-green-600 flex items-center justify-center">
                          <Award className="h-5 w-5 text-white" />
                        </div>
                        <div>
                          <div className="text-2xl font-bold text-green-600">85%</div>
                          <div className="text-xs text-muted-foreground">Precisión IA</div>
                        </div>
                      </div>
                    </Card>
                  </div>

                  {/* AI Chat Interface */}
                  <Card className="p-6 mb-6">
                    <div className="flex items-center gap-3 mb-4">
                      <div className="w-10 h-10 rounded-full bg-gradient-to-br from-purple-600 to-pink-600 flex items-center justify-center">
                        <Bot className="h-6 w-6 text-white" />
                      </div>
                      <div>
                        <h3 className="font-bold">Pregúntale a la IA</h3>
                        <p className="text-xs text-muted-foreground">Haz preguntas sobre tu chacra</p>
                      </div>
                    </div>

                    {/* Chat Messages */}
                    <div className="space-y-4 mb-4 max-h-96 overflow-y-auto">
                      {/* AI Message */}
                      <div className="flex gap-3">
                        <div className="w-8 h-8 rounded-full bg-purple-600 flex items-center justify-center flex-shrink-0">
                          <Bot className="h-4 w-4 text-white" />
                        </div>
                        <div className="flex-1 bg-purple-50 p-4 rounded-lg">
                          <p className="text-sm mb-2">
                            ¡Hola! Soy tu asistente agrícola inteligente. He analizado tu chacra en {farmData.location}
                            y tengo algunas recomendaciones para ti.
                          </p>
                          <p className="text-sm font-semibold">¿En qué puedo ayudarte hoy?</p>
                        </div>
                      </div>

                      {/* Suggested Questions */}
                      <div className="flex flex-wrap gap-2 ml-11">
                        <Button
                          variant="outline"
                          size="sm"
                          className="text-xs"
                          onClick={() => navigate('/ai-chat')}
                        >
                          ¿Qué cultivo me recomiendas?
                        </Button>
                        <Button
                          variant="outline"
                          size="sm"
                          className="text-xs"
                          onClick={() => navigate('/ai-chat')}
                        >
                          ¿Cuándo debo regar?
                        </Button>
                        <Button
                          variant="outline"
                          size="sm"
                          className="text-xs"
                          onClick={() => navigate('/ai-chat')}
                        >
                          ¿Cómo prevenir plagas?
                        </Button>
                        <Button
                          variant="outline"
                          size="sm"
                          className="text-xs"
                          onClick={() => navigate('/ai-chat')}
                        >
                          Optimizar mi producción
                        </Button>
                      </div>
                    </div>

                    {/* Input with Photo and Audio */}
                    <div className="space-y-3">
                      <div className="flex gap-2">
                        <Button
                          variant="outline"
                          className="flex-1 justify-start text-left"
                          onClick={() => navigate('/ai-chat')}
                        >
                          Escribe, graba o envía una foto...
                        </Button>
                        <Button
                          variant="outline"
                          size="icon"
                          onClick={() => navigate('/ai-chat')}
                          title="Enviar foto"
                        >
                          📷
                        </Button>
                        <Button
                          variant="outline"
                          size="icon"
                          onClick={() => navigate('/ai-chat')}
                          title="Grabar audio"
                        >
                          🎤
                        </Button>
                        <Button
                          className="bg-gradient-to-r from-purple-600 to-pink-600"
                          onClick={() => navigate('/ai-chat')}
                        >
                          Enviar
                        </Button>
                      </div>
                      <div className="flex gap-2 text-xs text-muted-foreground">
                        <span>💡 Haz clic para abrir el chat completo con IA</span>
                      </div>
                    </div>
                  </Card>

                  {/* AI Recommendations */}
                  <div className="grid md:grid-cols-2 gap-6 mb-6">
                    <Card className="p-6 bg-gradient-to-br from-green-50 to-emerald-50 border-green-200">
                      <div className="flex items-start gap-3 mb-4">
                        <div className="w-10 h-10 rounded-full bg-green-600 flex items-center justify-center flex-shrink-0">
                          <Sprout className="h-5 w-5 text-white" />
                        </div>
                        <div className="flex-1">
                          <h3 className="font-bold mb-2">Recomendación de Cultivo</h3>
                          <p className="text-sm text-muted-foreground mb-3">
                            Basado en tu ubicación ({farmData.location}), clima actual y tipo de suelo,
                            te recomiendo sembrar <span className="font-semibold text-green-700">quinua</span> en
                            las próximas 2 semanas.
                          </p>
                          <div className="flex gap-2 mb-3">
                            <Badge className="bg-green-600">Alta rentabilidad</Badge>
                            <Badge className="bg-green-600">Clima ideal</Badge>
                          </div>
                          <Button size="sm" variant="outline">Ver Detalles</Button>
                        </div>
                      </div>
                    </Card>

                    <Card className="p-6 bg-gradient-to-br from-blue-50 to-cyan-50 border-blue-200">
                      <div className="flex items-start gap-3 mb-4">
                        <div className="w-10 h-10 rounded-full bg-blue-600 flex items-center justify-center flex-shrink-0">
                          <Droplets className="h-5 w-5 text-white" />
                        </div>
                        <div className="flex-1">
                          <h3 className="font-bold mb-2">Optimización de Riego</h3>
                          <p className="text-sm text-muted-foreground mb-3">
                            Detecté que puedes reducir el consumo de agua en un 30% implementando
                            riego por goteo en tus cultivos de papa. Esto también mejorará el rendimiento.
                          </p>
                          <div className="flex gap-2 mb-3">
                            <Badge className="bg-blue-600">Ahorro de agua</Badge>
                            <Badge className="bg-blue-600">+20% rendimiento</Badge>
                          </div>
                          <Button size="sm" variant="outline">Ver Plan</Button>
                        </div>
                      </div>
                    </Card>

                    <Card className="p-6 bg-gradient-to-br from-amber-50 to-orange-50 border-amber-200">
                      <div className="flex items-start gap-3 mb-4">
                        <div className="w-10 h-10 rounded-full bg-amber-600 flex items-center justify-center flex-shrink-0">
                          <AlertTriangle className="h-5 w-5 text-white" />
                        </div>
                        <div className="flex-1">
                          <h3 className="font-bold mb-2">Alerta de Plagas</h3>
                          <p className="text-sm text-muted-foreground mb-3">
                            Las condiciones actuales (humedad 65%, temp 24°C) favorecen la aparición de
                            pulgones en cultivos de maíz. Recomiendo aplicación preventiva.
                          </p>
                          <div className="flex gap-2 mb-3">
                            <Badge className="bg-amber-600">Acción requerida</Badge>
                            <Badge className="bg-amber-600">48 horas</Badge>
                          </div>
                          <Button size="sm" variant="outline">Ver Productos</Button>
                        </div>
                      </div>
                    </Card>

                    <Card className="p-6 bg-gradient-to-br from-purple-50 to-pink-50 border-purple-200">
                      <div className="flex items-start gap-3 mb-4">
                        <div className="w-10 h-10 rounded-full bg-purple-600 flex items-center justify-center flex-shrink-0">
                          <Award className="h-5 w-5 text-white" />
                        </div>
                        <div className="flex-1">
                          <h3 className="font-bold mb-2">Rotación de Cultivos</h3>
                          <p className="text-sm text-muted-foreground mb-3">
                            Después de cosechar tu papa, te recomiendo sembrar leguminosas (habas o frijol)
                            para mejorar la fertilidad del suelo naturalmente.
                          </p>
                          <div className="flex gap-2 mb-3">
                            <Badge className="bg-purple-600">Suelo saludable</Badge>
                            <Badge className="bg-purple-600">Ahorro en fertilizantes</Badge>
                          </div>
                          <Button size="sm" variant="outline">Aprender Más</Button>
                        </div>
                      </div>
                    </Card>
                  </div>

                  {/* AI Learning Progress */}
                  <Card className="p-6 bg-gradient-to-r from-purple-50 to-pink-50 border-purple-200">
                    <div className="flex items-center gap-3 mb-4">
                      <Bot className="h-6 w-6 text-purple-600" />
                      <div>
                        <h3 className="font-bold">La IA está aprendiendo sobre tu chacra</h3>
                        <p className="text-sm text-muted-foreground">
                          Mientras más información registres, mejores serán las recomendaciones
                        </p>
                      </div>
                    </div>
                    <div className="space-y-3">
                      <div>
                        <div className="flex justify-between text-sm mb-1">
                          <span>Datos de cultivos</span>
                          <span className="font-semibold">{farmData.crops?.length || 0}/10</span>
                        </div>
                        <div className="h-2 bg-gray-200 rounded-full overflow-hidden">
                          <div
                            className="h-full bg-gradient-to-r from-purple-600 to-pink-600"
                            style={{ width: `${((farmData.crops?.length || 0) / 10) * 100}%` }}
                          ></div>
                        </div>
                      </div>
                      <div>
                        <div className="flex justify-between text-sm mb-1">
                          <span>Conocimientos registrados</span>
                          <span className="font-semibold">{farmData.knowledge?.length || 0}/5</span>
                        </div>
                        <div className="h-2 bg-gray-200 rounded-full overflow-hidden">
                          <div
                            className="h-full bg-gradient-to-r from-purple-600 to-pink-600"
                            style={{ width: `${((farmData.knowledge?.length || 0) / 5) * 100}%` }}
                          ></div>
                        </div>
                      </div>
                      <div>
                        <div className="flex justify-between text-sm mb-1">
                          <span>Recursos completos</span>
                          <span className="font-semibold">
                            {[farmData.tools, farmData.animals, farmData.waterSources, farmData.storages, farmData.lands, farmData.supplies, farmData.workers].filter(arr => arr && arr.length > 0).length}/7
                          </span>
                        </div>
                        <div className="h-2 bg-gray-200 rounded-full overflow-hidden">
                          <div
                            className="h-full bg-gradient-to-r from-purple-600 to-pink-600"
                            style={{ width: `${([farmData.tools, farmData.animals, farmData.waterSources, farmData.storages, farmData.lands, farmData.supplies, farmData.workers].filter(arr => arr && arr.length > 0).length / 7) * 100}%` }}
                          ></div>
                        </div>
                      </div>
                    </div>
                  </Card>
                </div>
              )}

              {/* Detailed Resource Views */}
              {activeResourceView === "crops" && (
                <div>
                  <div className="mb-6 flex items-center justify-between">
                    <div>
                      <Button
                        variant="ghost"
                        onClick={() => setActiveResourceView(null)}
                        className="mb-2"
                      >
                        ← Volver a Mi Granja
                      </Button>
                      <h1 className="text-3xl font-bold mb-2">Mis Cultivos 🌾</h1>
                      <p className="text-muted-foreground">
                        Gestiona todos tus cultivos y su progreso
                      </p>
                    </div>
                    {!showAddForm && (
                      <Button
                        onClick={() => setShowAddForm(true)}
                        className="bg-gradient-to-r from-green-600 to-emerald-600"
                      >
                        + Agregar Cultivo
                      </Button>
                    )}
                  </div>

                  {showAddForm && (
                    <div className="mb-6">
                      <AddCropForm
                        onSubmit={handleAddCrop}
                        onCancel={() => setShowAddForm(false)}
                      />
                    </div>
                  )}

                  {farmData.crops && farmData.crops.length > 0 ? (
                    <div className="grid md:grid-cols-2 gap-4">
                      {farmData.crops.map((crop) => (
                        <Card key={crop.id} className="p-5 hover-lift">
                          <div className="flex items-start justify-between mb-3">
                            <div>
                              <h3 className="font-bold text-lg">{crop.name}</h3>
                              {crop.variety && (
                                <p className="text-sm text-muted-foreground">Variedad: {crop.variety}</p>
                              )}
                            </div>
                            <Button
                              variant="ghost"
                              size="sm"
                              onClick={() => handleDeleteCrop(crop.id)}
                              className="text-red-600 hover:text-red-700"
                            >
                              Eliminar
                            </Button>
                          </div>

                          <div className="space-y-2 mb-4">
                            <div className="flex items-center justify-between text-sm">
                              <span className="text-muted-foreground">Área:</span>
                              <span className="font-semibold">{crop.area} ha</span>
                            </div>
                            <div className="flex items-center justify-between text-sm">
                              <span className="text-muted-foreground">Siembra:</span>
                              <span className="font-semibold">{new Date(crop.plantingDate).toLocaleDateString()}</span>
                            </div>
                            {crop.harvestDate && (
                              <div className="flex items-center justify-between text-sm">
                                <span className="text-muted-foreground">Cosecha estimada:</span>
                                <span className="font-semibold">{new Date(crop.harvestDate).toLocaleDateString()}</span>
                              </div>
                            )}
                          </div>

                          <Badge className="mb-3">
                            {crop.stage === "planning" && "🗓️ Planificando"}
                            {crop.stage === "planted" && "🌱 Sembrado"}
                            {crop.stage === "growing" && "🌿 Creciendo"}
                            {crop.stage === "flowering" && "🌸 Floreciendo"}
                            {crop.stage === "harvesting" && "🚜 Cosechando"}
                            {crop.stage === "harvested" && "✅ Cosechado"}
                          </Badge>

                          {crop.notes && (
                            <p className="text-sm text-muted-foreground mt-3 p-3 bg-accent/50 rounded-lg">
                              {crop.notes}
                            </p>
                          )}
                        </Card>
                      ))}
                    </div>
                  ) : (
                    !showAddForm && (
                      <Card className="p-12 text-center bg-gradient-card">
                        <div className="text-6xl mb-4">🌾</div>
                        <h3 className="text-xl font-bold mb-2">No tienes cultivos registrados</h3>
                        <p className="text-muted-foreground mb-6">
                          Comienza agregando tu primer cultivo para recibir recomendaciones personalizadas
                        </p>
                        <Button
                          onClick={() => setShowAddForm(true)}
                          className="bg-gradient-to-r from-green-600 to-emerald-600"
                        >
                          + Agregar Primer Cultivo
                        </Button>
                      </Card>
                    )
                  )}
                </div>
              )}

              {activeResourceView === "knowledge" && (
                <div>
                  <div className="mb-6 flex items-center justify-between">
                    <div>
                      <Button
                        variant="ghost"
                        onClick={() => setActiveResourceView(null)}
                        className="mb-2"
                      >
                        ← Volver a Mi Granja
                      </Button>
                      <h1 className="text-3xl font-bold mb-2">Mis Conocimientos 📚</h1>
                      <p className="text-muted-foreground">
                        Tu biblioteca de técnicas, capacitaciones y experiencia
                      </p>
                    </div>
                    {!showAddForm && (
                      <Button
                        onClick={() => setShowAddForm(true)}
                        className="bg-gradient-to-r from-blue-600 to-cyan-600"
                      >
                        + Agregar Conocimiento
                      </Button>
                    )}
                  </div>

                  {showAddForm && (
                    <div className="mb-6">
                      <AddKnowledgeForm
                        onSubmit={handleAddKnowledge}
                        onCancel={() => setShowAddForm(false)}
                      />
                    </div>
                  )}

                  {farmData.knowledge && farmData.knowledge.length > 0 ? (
                    <div className="space-y-4">
                      {farmData.knowledge.map((knowledge) => (
                        <Card key={knowledge.id} className="p-5 hover-lift">
                          <div className="flex items-start justify-between mb-3">
                            <div className="flex-1">
                              <div className="flex items-center gap-2 mb-2">
                                <Badge variant="outline">
                                  {knowledge.category === "technique" && "🔧 Técnica"}
                                  {knowledge.category === "training" && "📚 Capacitación"}
                                  {knowledge.category === "experience" && "💡 Experiencia"}
                                  {knowledge.category === "certification" && "🏆 Certificación"}
                                </Badge>
                                <span className="text-xs text-muted-foreground">
                                  {new Date(knowledge.dateAcquired).toLocaleDateString()}
                                </span>
                              </div>
                              <h3 className="font-bold text-lg mb-2">{knowledge.title}</h3>
                              <p className="text-sm text-muted-foreground mb-3">{knowledge.description}</p>
                              {knowledge.source && (
                                <p className="text-xs text-muted-foreground">
                                  Fuente: <span className="font-semibold">{knowledge.source}</span>
                                </p>
                              )}
                            </div>
                            <Button
                              variant="ghost"
                              size="sm"
                              onClick={() => handleDeleteKnowledge(knowledge.id)}
                              className="text-red-600 hover:text-red-700"
                            >
                              Eliminar
                            </Button>
                          </div>
                        </Card>
                      ))}
                    </div>
                  ) : (
                    !showAddForm && (
                      <Card className="p-12 text-center bg-gradient-card">
                        <div className="text-6xl mb-4">📚</div>
                        <h3 className="text-xl font-bold mb-2">No tienes conocimientos registrados</h3>
                        <p className="text-muted-foreground mb-6">
                          Registra tus técnicas, capacitaciones y experiencia para que la IA te ayude mejor
                        </p>
                        <Button
                          onClick={() => setShowAddForm(true)}
                          className="bg-gradient-to-r from-blue-600 to-cyan-600"
                        >
                          + Agregar Primer Conocimiento
                        </Button>
                      </Card>
                    )
                  )}
                </div>
              )}

              {/* Tools View */}
              {activeResourceView === "tools" && (
                <div>
                  <div className="mb-6 flex items-center justify-between">
                    <div>
                      <Button variant="ghost" onClick={() => setActiveResourceView(null)} className="mb-2">
                        ← Volver a Mi Granja
                      </Button>
                      <h1 className="text-3xl font-bold mb-2">Mis Herramientas 🔧</h1>
                      <p className="text-muted-foreground">Gestiona tu maquinaria y herramientas</p>
                    </div>
                    {!showAddForm && (
                      <Button onClick={() => setShowAddForm(true)} className="bg-gradient-to-r from-purple-600 to-pink-600">
                        + Agregar Herramienta
                      </Button>
                    )}
                  </div>
                  {showAddForm && <div className="mb-6"><AddToolForm onSubmit={handleAddTool} onCancel={() => setShowAddForm(false)} /></div>}
                  {farmData.tools && farmData.tools.length > 0 ? (
                    <div className="grid md:grid-cols-2 gap-4">
                      {farmData.tools.map((tool) => (
                        <Card key={tool.id} className="p-5">
                          <h3 className="font-bold text-lg mb-2">{tool.name}</h3>
                          <div className="space-y-1 text-sm">
                            <p><span className="text-muted-foreground">Tipo:</span> {tool.type}</p>
                            {tool.brand && <p><span className="text-muted-foreground">Marca:</span> {tool.brand}</p>}
                            {tool.model && <p><span className="text-muted-foreground">Modelo:</span> {tool.model}</p>}
                            <Badge>{tool.condition}</Badge>
                          </div>
                        </Card>
                      ))}
                    </div>
                  ) : !showAddForm && (
                    <Card className="p-12 text-center">
                      <div className="text-6xl mb-4">🔧</div>
                      <h3 className="text-xl font-bold mb-2">No tienes herramientas registradas</h3>
                      <Button onClick={() => setShowAddForm(true)} className="bg-gradient-to-r from-purple-600 to-pink-600">+ Agregar Primera Herramienta</Button>
                    </Card>
                  )}
                </div>
              )}

              {/* Animals, Water, Storage, Land, Supplies, Workers Views - Similar structure */}
              {activeResourceView === "animals" && (
                <div>
                  <div className="mb-6 flex items-center justify-between">
                    <div>
                      <Button variant="ghost" onClick={() => setActiveResourceView(null)} className="mb-2">← Volver</Button>
                      <h1 className="text-3xl font-bold mb-2">Mis Animales 🐄</h1>
                    </div>
                    {!showAddForm && <Button onClick={() => setShowAddForm(true)} className="bg-gradient-to-r from-amber-600 to-orange-600">+ Agregar</Button>}
                  </div>
                  {showAddForm && <div className="mb-6"><AddAnimalForm onSubmit={handleAddAnimal} onCancel={() => setShowAddForm(false)} /></div>}
                  {farmData.animals && farmData.animals.length > 0 ? (
                    <div className="grid md:grid-cols-2 gap-4">
                      {farmData.animals.map((animal) => (
                        <Card key={animal.id} className="p-5">
                          <h3 className="font-bold text-lg">{animal.type} - {animal.quantity} unidades</h3>
                          <p className="text-sm text-muted-foreground">Propósito: {animal.purpose}</p>
                        </Card>
                      ))}
                    </div>
                  ) : !showAddForm && (
                    <Card className="p-12 text-center">
                      <div className="text-6xl mb-4">🐄</div>
                      <Button onClick={() => setShowAddForm(true)} className="bg-gradient-to-r from-amber-600 to-orange-600">+ Agregar</Button>
                    </Card>
                  )}
                </div>
              )}

              {activeResourceView === "water" && (
                <div>
                  <div className="mb-6 flex items-center justify-between">
                    <div>
                      <Button variant="ghost" onClick={() => setActiveResourceView(null)} className="mb-2">← Volver</Button>
                      <h1 className="text-3xl font-bold mb-2">Fuentes de Agua 💧</h1>
                    </div>
                    {!showAddForm && <Button onClick={() => setShowAddForm(true)} className="bg-gradient-to-r from-cyan-600 to-blue-600">+ Agregar</Button>}
                  </div>
                  {showAddForm && <div className="mb-6"><AddWaterSourceForm onSubmit={handleAddWaterSource} onCancel={() => setShowAddForm(false)} /></div>}
                  {farmData.waterSources && farmData.waterSources.length > 0 ? (
                    <div className="grid md:grid-cols-2 gap-4">
                      {farmData.waterSources.map((water) => (
                        <Card key={water.id} className="p-5">
                          <h3 className="font-bold text-lg">{water.name}</h3>
                          <p className="text-sm">Tipo: {water.type}</p>
                          <Badge>{water.reliability}</Badge>
                        </Card>
                      ))}
                    </div>
                  ) : !showAddForm && (
                    <Card className="p-12 text-center">
                      <div className="text-6xl mb-4">💧</div>
                      <Button onClick={() => setShowAddForm(true)} className="bg-gradient-to-r from-cyan-600 to-blue-600">+ Agregar</Button>
                    </Card>
                  )}
                </div>
              )}

              {activeResourceView === "storage" && (
                <div>
                  <div className="mb-6 flex items-center justify-between">
                    <div>
                      <Button variant="ghost" onClick={() => setActiveResourceView(null)} className="mb-2">← Volver</Button>
                      <h1 className="text-3xl font-bold mb-2">Mis Almacenes 🏚️</h1>
                    </div>
                    {!showAddForm && <Button onClick={() => setShowAddForm(true)} className="bg-gradient-to-r from-slate-600 to-gray-600">+ Agregar</Button>}
                  </div>
                  {showAddForm && <div className="mb-6"><AddStorageForm onSubmit={handleAddStorage} onCancel={() => setShowAddForm(false)} /></div>}
                  {farmData.storages && farmData.storages.length > 0 ? (
                    <div className="grid md:grid-cols-2 gap-4">
                      {farmData.storages.map((storage) => (
                        <Card key={storage.id} className="p-5">
                          <h3 className="font-bold text-lg">{storage.name}</h3>
                          <p className="text-sm">Capacidad: {storage.capacity} m³</p>
                        </Card>
                      ))}
                    </div>
                  ) : !showAddForm && (
                    <Card className="p-12 text-center">
                      <div className="text-6xl mb-4">🏚️</div>
                      <Button onClick={() => setShowAddForm(true)} className="bg-gradient-to-r from-slate-600 to-gray-600">+ Agregar</Button>
                    </Card>
                  )}
                </div>
              )}

              {activeResourceView === "land" && (
                <div>
                  <div className="mb-6 flex items-center justify-between">
                    <div>
                      <Button variant="ghost" onClick={() => setActiveResourceView(null)} className="mb-2">← Volver</Button>
                      <h1 className="text-3xl font-bold mb-2">Mis Terrenos 🗺️</h1>
                    </div>
                    {!showAddForm && <Button onClick={() => setShowAddForm(true)} className="bg-gradient-to-r from-yellow-600 to-amber-600">+ Agregar</Button>}
                  </div>
                  {showAddForm && <div className="mb-6"><AddLandForm onSubmit={handleAddLand} onCancel={() => setShowAddForm(false)} /></div>}
                  {farmData.lands && farmData.lands.length > 0 ? (
                    <div className="space-y-4">
                      {farmData.lands.map((land) => (
                        <Card key={land.id} className="p-6">
                          <div className="mb-4">
                            <h3 className="font-bold text-lg">{land.name}</h3>
                            <p className="text-sm text-muted-foreground">{land.area} ha - {land.soilType}</p>
                          </div>

                          {/* AI Soil Analysis */}
                          {land.soilAnalysis && (
                            <div className="space-y-4 mt-4">
                              {/* Main Analysis */}
                              <div className="p-4 bg-gradient-to-r from-amber-50 to-yellow-50 rounded-lg border-2 border-amber-200">
                                <div className="flex items-start gap-3 mb-3">
                                  <Bot className="h-6 w-6 text-amber-600 flex-shrink-0 mt-0.5" />
                                  <div className="flex-1">
                                    <div className="flex items-center justify-between mb-2">
                                      <p className="font-bold text-amber-900">🤖 Análisis de Suelo IA</p>
                                      <Badge className="bg-amber-600">
                                        {land.soilAnalysis.confidence}% confianza
                                      </Badge>
                                    </div>
                                    <h4 className="text-lg font-bold text-amber-900 mb-2">
                                      Suelo {land.soilAnalysis.soilType}
                                    </h4>
                                  </div>
                                </div>

                                {/* Characteristics */}
                                <div className="grid md:grid-cols-2 gap-3 mb-3">
                                  <div className="p-3 bg-white rounded-lg">
                                    <p className="text-xs font-semibold text-amber-900 mb-1">Textura</p>
                                    <p className="text-sm text-amber-800">{land.soilAnalysis.characteristics.texture}</p>
                                  </div>
                                  <div className="p-3 bg-white rounded-lg">
                                    <p className="text-xs font-semibold text-amber-900 mb-1">Drenaje</p>
                                    <p className="text-sm text-amber-800">{land.soilAnalysis.characteristics.drainage}</p>
                                  </div>
                                  <div className="p-3 bg-white rounded-lg">
                                    <p className="text-xs font-semibold text-amber-900 mb-1">Retención</p>
                                    <p className="text-sm text-amber-800">{land.soilAnalysis.characteristics.retention}</p>
                                  </div>
                                  <div className="p-3 bg-white rounded-lg">
                                    <p className="text-xs font-semibold text-amber-900 mb-1">Trabajabilidad</p>
                                    <p className="text-sm text-amber-800">{land.soilAnalysis.characteristics.workability}</p>
                                  </div>
                                </div>
                              </div>

                              {/* Advantages & Disadvantages */}
                              <div className="grid md:grid-cols-2 gap-4">
                                <div className="p-4 bg-green-50 rounded-lg border border-green-200">
                                  <p className="font-semibold text-sm text-green-900 mb-2">✅ Ventajas:</p>
                                  <ul className="space-y-1 text-sm text-green-800">
                                    {land.soilAnalysis.advantages.map((adv, index) => (
                                      <li key={index} className="flex items-start gap-2">
                                        <span className="text-green-600">•</span>
                                        <span>{adv}</span>
                                      </li>
                                    ))}
                                  </ul>
                                </div>

                                <div className="p-4 bg-red-50 rounded-lg border border-red-200">
                                  <p className="font-semibold text-sm text-red-900 mb-2">⚠️ Desventajas:</p>
                                  <ul className="space-y-1 text-sm text-red-800">
                                    {land.soilAnalysis.disadvantages.map((dis, index) => (
                                      <li key={index} className="flex items-start gap-2">
                                        <span className="text-red-600">•</span>
                                        <span>{dis}</span>
                                      </li>
                                    ))}
                                  </ul>
                                </div>
                              </div>

                              {/* Recommended Crops */}
                              <div className="p-4 bg-gradient-to-r from-green-50 to-emerald-50 rounded-lg border border-green-200">
                                <p className="font-semibold text-sm text-green-900 mb-3">🌾 Cultivos Recomendados:</p>
                                <div className="grid grid-cols-2 md:grid-cols-5 gap-2">
                                  {land.soilAnalysis.recommendedCrops.map((crop, index) => (
                                    <div key={index} className="p-3 bg-white rounded-lg text-center border border-green-200">
                                      <div className="text-3xl mb-1">{crop.icon}</div>
                                      <p className="text-xs font-semibold text-green-900">{crop.name}</p>
                                      <Badge className="mt-1 text-xs bg-green-600">{crop.suitability}</Badge>
                                    </div>
                                  ))}
                                </div>
                              </div>

                              {/* Improvements */}
                              <div className="p-4 bg-blue-50 rounded-lg border border-blue-200">
                                <p className="font-semibold text-sm text-blue-900 mb-3">🔧 Mejoras Recomendadas:</p>
                                <div className="space-y-3">
                                  {land.soilAnalysis.improvements.map((improvement, index) => (
                                    <div key={index} className="p-3 bg-white rounded-lg border border-blue-200">
                                      <p className="font-semibold text-sm text-blue-900 mb-1">{improvement.action}</p>
                                      <p className="text-xs text-blue-800 mb-2">{improvement.description}</p>
                                      <Badge variant="outline" className="text-xs border-blue-400 text-blue-700">
                                        💡 {improvement.benefit}
                                      </Badge>
                                    </div>
                                  ))}
                                </div>
                              </div>

                              {/* Recommended Products */}
                              <div className="p-4 bg-gradient-to-r from-emerald-50 to-green-50 rounded-lg border border-emerald-200">
                                <p className="font-semibold text-sm text-emerald-900 mb-3">🛒 Productos Recomendados:</p>
                                <div className="space-y-2">
                                  {land.soilAnalysis.recommendedProducts.map((product, index) => (
                                    <div key={index} className="p-3 bg-white rounded-lg border border-emerald-200 flex items-center justify-between">
                                      <div className="flex-1">
                                        <p className="font-semibold text-sm text-emerald-900">{product.name}</p>
                                        <p className="text-xs text-muted-foreground">{product.supplier}</p>
                                        <div className="flex items-center gap-2 mt-1">
                                          <span className="text-xs text-yellow-600">
                                            {"⭐".repeat(Math.floor(product.rating))} {product.rating}
                                          </span>
                                        </div>
                                      </div>
                                      <div className="text-right">
                                        <p className="font-bold text-emerald-700">S/ {product.price.toFixed(2)}</p>
                                        <Button size="sm" className="mt-1 bg-gradient-to-r from-emerald-600 to-green-600 h-7 text-xs">
                                          Ver en Marketplace
                                        </Button>
                                      </div>
                                    </div>
                                  ))}
                                </div>
                              </div>
                            </div>
                          )}
                        </Card>
                      ))}
                    </div>
                  ) : !showAddForm && (
                    <Card className="p-12 text-center">
                      <div className="text-6xl mb-4">🗺️</div>
                      <Button onClick={() => setShowAddForm(true)} className="bg-gradient-to-r from-yellow-600 to-amber-600">+ Agregar</Button>
                    </Card>
                  )}
                </div>
              )}

              {activeResourceView === "supplies" && (
                <div>
                  <div className="mb-6 flex items-center justify-between">
                    <div>
                      <Button variant="ghost" onClick={() => setActiveResourceView(null)} className="mb-2">← Volver</Button>
                      <h1 className="text-3xl font-bold mb-2">Mis Insumos 🧪</h1>
                    </div>
                    {!showAddForm && <Button onClick={() => setShowAddForm(true)} className="bg-gradient-to-r from-lime-600 to-green-600">+ Agregar</Button>}
                  </div>
                  {showAddForm && <div className="mb-6"><AddSupplyForm onSubmit={handleAddSupply} onCancel={() => setShowAddForm(false)} /></div>}
                  {farmData.supplies && farmData.supplies.length > 0 ? (
                    <div className="grid md:grid-cols-2 gap-4">
                      {farmData.supplies.map((supply) => (
                        <Card key={supply.id} className="p-5">
                          <h3 className="font-bold text-lg">{supply.name}</h3>
                          <p className="text-sm">{supply.quantity} {supply.unit}</p>
                        </Card>
                      ))}
                    </div>
                  ) : !showAddForm && (
                    <Card className="p-12 text-center">
                      <div className="text-6xl mb-4">🧪</div>
                      <Button onClick={() => setShowAddForm(true)} className="bg-gradient-to-r from-lime-600 to-green-600">+ Agregar</Button>
                    </Card>
                  )}
                </div>
              )}

              {activeResourceView === "workers" && (
                <div>
                  <div className="mb-6 flex items-center justify-between">
                    <div>
                      <Button variant="ghost" onClick={() => setActiveResourceView(null)} className="mb-2">← Volver</Button>
                      <h1 className="text-3xl font-bold mb-2">Mis Trabajadores 👥</h1>
                    </div>
                    {!showAddForm && <Button onClick={() => setShowAddForm(true)} className="bg-gradient-to-r from-rose-600 to-pink-600">+ Agregar</Button>}
                  </div>
                  {showAddForm && <div className="mb-6"><AddWorkerForm onSubmit={handleAddWorker} onCancel={() => setShowAddForm(false)} /></div>}
                  {farmData.workers && farmData.workers.length > 0 ? (
                    <div className="grid md:grid-cols-2 gap-4">
                      {farmData.workers.map((worker) => (
                        <Card key={worker.id} className="p-5">
                          <h3 className="font-bold text-lg">{worker.name}</h3>
                          <Badge>{worker.role}</Badge>
                        </Card>
                      ))}
                    </div>
                  ) : !showAddForm && (
                    <Card className="p-12 text-center">
                      <div className="text-6xl mb-4">👥</div>
                      <Button onClick={() => setShowAddForm(true)} className="bg-gradient-to-r from-rose-600 to-pink-600">+ Agregar</Button>
                    </Card>
                  )}
                </div>
              )}

              {/* Problems View */}
              {activeResourceView === "problems" && (
                <div>
                  <div className="mb-6 flex items-center justify-between">
                    <div>
                      <Button variant="ghost" onClick={() => setActiveResourceView(null)} className="mb-2">← Volver</Button>
                      <h1 className="text-3xl font-bold mb-2 flex items-center gap-2">
                        <AlertTriangle className="h-8 w-8 text-red-600" />
                        Mis Problemas
                      </h1>
                      <p className="text-muted-foreground">Reporta problemas y recibe diagnóstico de IA</p>
                    </div>
                    {!showAddForm && (
                      <Button onClick={() => setShowAddForm(true)} className="bg-gradient-to-r from-red-600 to-orange-600">
                        + Reportar Problema
                      </Button>
                    )}
                  </div>

                  {showAddForm && (
                    <div className="mb-6">
                      <AddProblemForm
                        onSubmit={handleAddProblem}
                        onCancel={() => setShowAddForm(false)}
                        crops={farmData.crops}
                      />
                    </div>
                  )}

                  {farmData.problems && farmData.problems.length > 0 ? (
                    <div className="space-y-4">
                      {farmData.problems.map((problem) => (
                        <Card key={problem.id} className="p-6 hover-lift">
                          <div className="flex items-start justify-between mb-4">
                            <div className="flex-1">
                              <div className="flex items-center gap-3 mb-2">
                                <div className="text-3xl">
                                  {problem.type === "pest" && "🐛"}
                                  {problem.type === "disease" && "🦠"}
                                  {problem.type === "nutrient" && "🌿"}
                                  {problem.type === "drought" && "☀️"}
                                  {problem.type === "flood" && "💧"}
                                  {problem.type === "other" && "❓"}
                                </div>
                                <div>
                                  <h3 className="font-bold text-lg">{problem.title}</h3>
                                  {problem.affectedCrop && (
                                    <p className="text-sm text-muted-foreground">Cultivo: {problem.affectedCrop}</p>
                                  )}
                                </div>
                              </div>
                              <p className="text-sm text-muted-foreground mb-3">{problem.description}</p>

                              <div className="flex gap-2 mb-3">
                                <Badge className={
                                  problem.severity === "critical" ? "bg-red-600" :
                                    problem.severity === "high" ? "bg-orange-600" :
                                      problem.severity === "medium" ? "bg-yellow-600" :
                                        "bg-blue-600"
                                }>
                                  {problem.severity === "critical" && "🚨 Crítico"}
                                  {problem.severity === "high" && "🔥 Grave"}
                                  {problem.severity === "medium" && "⚠️ Moderado"}
                                  {problem.severity === "low" && "ℹ️ Leve"}
                                </Badge>
                                <Badge variant="outline" className={
                                  problem.status === "resolved" ? "border-green-600 text-green-600" :
                                    problem.status === "in-progress" ? "border-blue-600 text-blue-600" :
                                      "border-red-600 text-red-600"
                                }>
                                  {problem.status === "resolved" && "✓ Resuelto"}
                                  {problem.status === "in-progress" && "⏳ En Progreso"}
                                  {problem.status === "open" && "🔴 Abierto"}
                                </Badge>
                              </div>

                              {/* AI Analysis - Full Display */}
                              {problem.aiAnalysis && (
                                <div className="space-y-4 mt-4">
                                  {/* Main Diagnosis */}
                                  <div className="p-4 bg-gradient-to-r from-purple-50 to-pink-50 rounded-lg border-2 border-purple-200">
                                    <div className="flex items-start gap-3 mb-3">
                                      <Bot className="h-6 w-6 text-purple-600 flex-shrink-0 mt-0.5" />
                                      <div className="flex-1">
                                        <div className="flex items-center justify-between mb-2">
                                          <p className="font-bold text-purple-900">🤖 Diagnóstico de IA</p>
                                          <Badge className="bg-purple-600">
                                            {problem.aiAnalysis.confidence}% confianza
                                          </Badge>
                                        </div>
                                        <h4 className="text-lg font-bold text-purple-900 mb-2">
                                          {problem.aiAnalysis.detectedProblem}
                                        </h4>
                                        <p className="text-sm text-purple-800 mb-3">
                                          {problem.aiAnalysis.description}
                                        </p>
                                        <div className="flex gap-2 text-xs">
                                          <Badge variant="outline" className="border-orange-400 text-orange-700">
                                            ⏰ {problem.aiAnalysis.timeToAct}
                                          </Badge>
                                          <Badge variant="outline" className="border-red-400 text-red-700">
                                            💰 {problem.aiAnalysis.estimatedDamage}
                                          </Badge>
                                        </div>
                                      </div>
                                    </div>
                                  </div>

                                  {/* Symptoms */}
                                  {problem.aiAnalysis.symptoms && (
                                    <div className="p-4 bg-blue-50 rounded-lg border border-blue-200">
                                      <p className="font-semibold text-sm text-blue-900 mb-2">🔍 Síntomas Identificados:</p>
                                      <ul className="grid md:grid-cols-2 gap-2 text-sm text-blue-800">
                                        {problem.aiAnalysis.symptoms.map((symptom, index) => (
                                          <li key={index} className="flex items-start gap-2">
                                            <span className="text-blue-600">•</span>
                                            <span>{symptom}</span>
                                          </li>
                                        ))}
                                      </ul>
                                    </div>
                                  )}

                                  {/* Treatments */}
                                  {problem.aiAnalysis.treatments && (
                                    <div className="p-4 bg-green-50 rounded-lg border border-green-200">
                                      <p className="font-semibold text-sm text-green-900 mb-3">💊 Tratamientos Recomendados:</p>
                                      <div className="space-y-3">
                                        {problem.aiAnalysis.treatments.map((treatment, index) => (
                                          <div key={index} className="p-3 bg-white rounded-lg border border-green-200">
                                            <div className="flex items-center justify-between mb-2">
                                              <span className="font-semibold text-sm text-green-900">
                                                {treatment.type}: {treatment.name}
                                              </span>
                                              <Badge className="bg-green-600 text-xs">
                                                {treatment.effectiveness}% efectivo
                                              </Badge>
                                            </div>
                                            <p className="text-xs text-green-800">{treatment.description}</p>
                                          </div>
                                        ))}
                                      </div>
                                    </div>
                                  )}

                                  {/* Prevention */}
                                  {problem.aiAnalysis.prevention && (
                                    <div className="p-4 bg-yellow-50 rounded-lg border border-yellow-200">
                                      <p className="font-semibold text-sm text-yellow-900 mb-2">🛡️ Prevención Futura:</p>
                                      <ul className="space-y-1 text-sm text-yellow-800">
                                        {problem.aiAnalysis.prevention.map((prev, index) => (
                                          <li key={index} className="flex items-start gap-2">
                                            <span className="text-yellow-600">✓</span>
                                            <span>{prev}</span>
                                          </li>
                                        ))}
                                      </ul>
                                    </div>
                                  )}

                                  {/* Recommended Products */}
                                  {problem.aiAnalysis.recommendedProducts && (
                                    <div className="p-4 bg-gradient-to-r from-emerald-50 to-green-50 rounded-lg border border-emerald-200">
                                      <p className="font-semibold text-sm text-emerald-900 mb-3">🛒 Productos Recomendados:</p>
                                      <div className="space-y-2">
                                        {problem.aiAnalysis.recommendedProducts.map((product, index) => (
                                          <div key={index} className="p-3 bg-white rounded-lg border border-emerald-200 flex items-center justify-between">
                                            <div className="flex-1">
                                              <p className="font-semibold text-sm text-emerald-900">{product.name}</p>
                                              <p className="text-xs text-muted-foreground">{product.supplier}</p>
                                              <div className="flex items-center gap-2 mt-1">
                                                <span className="text-xs text-yellow-600">
                                                  {"⭐".repeat(Math.floor(product.rating))} {product.rating}
                                                </span>
                                              </div>
                                            </div>
                                            <div className="text-right">
                                              <p className="font-bold text-emerald-700">S/ {product.price.toFixed(2)}</p>
                                              <Button size="sm" className="mt-1 bg-gradient-to-r from-emerald-600 to-green-600 h-7 text-xs">
                                                Ver en Marketplace
                                              </Button>
                                            </div>
                                          </div>
                                        ))}
                                      </div>
                                    </div>
                                  )}
                                </div>
                              )}

                              {/* Legacy support for old format */}
                              {!problem.aiAnalysis && problem.aiDiagnosis && (
                                <div className="p-4 bg-purple-50 rounded-lg border-2 border-purple-200 mb-3">
                                  <div className="flex items-start gap-2">
                                    <Bot className="h-5 w-5 text-purple-600 flex-shrink-0 mt-0.5" />
                                    <div>
                                      <p className="font-semibold text-sm text-purple-900 mb-1">Diagnóstico IA:</p>
                                      <p className="text-sm text-purple-800">{problem.aiDiagnosis}</p>
                                    </div>
                                  </div>
                                </div>
                              )}

                              {!problem.aiAnalysis && problem.aiRecommendations && problem.aiRecommendations.length > 0 && (
                                <div className="p-4 bg-green-50 rounded-lg border-2 border-green-200">
                                  <p className="font-semibold text-sm text-green-900 mb-2">✓ Recomendaciones:</p>
                                  <ul className="space-y-1 text-sm text-green-800">
                                    {problem.aiRecommendations.map((rec, index) => (
                                      <li key={index}>• {rec}</li>
                                    ))}
                                  </ul>
                                </div>
                              )}
                            </div>
                          </div>
                          <div className="text-xs text-muted-foreground">
                            Reportado: {new Date(problem.dateReported).toLocaleDateString()}
                          </div>
                        </Card>
                      ))}
                    </div>
                  ) : !showAddForm && (
                    <Card className="p-12 text-center">
                      <div className="text-6xl mb-4">✅</div>
                      <h3 className="text-xl font-bold mb-2">¡No tienes problemas reportados!</h3>
                      <p className="text-muted-foreground mb-6">
                        Cuando tengas algún problema en tu chacra, repórtalo aquí y la IA te ayudará
                      </p>
                      <Button onClick={() => setShowAddForm(true)} className="bg-gradient-to-r from-red-600 to-orange-600">
                        + Reportar Primer Problema
                      </Button>
                    </Card>
                  )}
                </div>
              )}

              {activeSection === "alerts" && !activeResourceView && (
                <div>
                  <div className="mb-6">
                    <h1 className="text-3xl font-bold mb-2">Alertas y Recomendaciones</h1>
                    <p className="text-muted-foreground">
                      Mantente informado sobre tu chacra
                    </p>
                  </div>

                  <div className="space-y-4">
                    <Card className="p-6 border-l-4 border-l-yellow-500">
                      <div className="flex items-start gap-4">
                        <div className="w-10 h-10 rounded-full bg-yellow-100 flex items-center justify-center flex-shrink-0">
                          <AlertTriangle className="h-5 w-5 text-yellow-600" />
                        </div>
                        <div className="flex-1">
                          <div className="flex items-center justify-between mb-2">
                            <h3 className="font-bold">Alerta de Clima</h3>
                            <span className="text-xs text-muted-foreground">Hace 2 horas</span>
                          </div>
                          <p className="text-sm text-muted-foreground mb-3">
                            Se esperan lluvias intensas en {farmData.location} durante los próximos 3 días.
                            Considera proteger tus cultivos sensibles.
                          </p>
                          <Button size="sm" variant="outline">Ver Detalles</Button>
                        </div>
                      </div>
                    </Card>

                    <Card className="p-6 border-l-4 border-l-blue-500">
                      <div className="flex items-start gap-4">
                        <div className="w-10 h-10 rounded-full bg-blue-100 flex items-center justify-center flex-shrink-0">
                          <Sparkles className="h-5 w-5 text-blue-600" />
                        </div>
                        <div className="flex-1">
                          <div className="flex items-center justify-between mb-2">
                            <h3 className="font-bold">Recomendación de Producto</h3>
                            <span className="text-xs text-muted-foreground">Hace 5 horas</span>
                          </div>
                          <p className="text-sm text-muted-foreground mb-3">
                            Hay una compra grupal de Fertilizante NPK cerca de tu ubicación con 35% de descuento.
                            ¡Solo quedan 2 días!
                          </p>
                          <Button size="sm" className="bg-gradient-to-r from-green-600 to-emerald-600">
                            Ver Oferta
                          </Button>
                        </div>
                      </div>
                    </Card>

                    <Card className="p-6 border-l-4 border-l-green-500">
                      <div className="flex items-start gap-4">
                        <div className="w-10 h-10 rounded-full bg-green-100 flex items-center justify-center flex-shrink-0">
                          <Sprout className="h-5 w-5 text-green-600" />
                        </div>
                        <div className="flex-1">
                          <div className="flex items-center justify-between mb-2">
                            <h3 className="font-bold">Temporada de Siembra</h3>
                            <span className="text-xs text-muted-foreground">Hace 1 día</span>
                          </div>
                          <p className="text-sm text-muted-foreground mb-3">
                            Es el momento ideal para sembrar papa en tu región. Las condiciones climáticas son óptimas.
                          </p>
                          <Button size="sm" variant="outline">Más Información</Button>
                        </div>
                      </div>
                    </Card>
                  </div>
                </div>
              )}
            </main>
          </div>
        )}
      </div>
    </div>
  );
};

export default MyFarm;
