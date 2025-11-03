import { useState } from "react";
import {
  TrendingDown,
  ShoppingCart,
  Calendar,
  Star,
  Plus,
  Bell,
  Settings,
  Sparkles,
  TrendingUp,
  Award,
  Sprout,
  Tractor,
  MapPin,
} from "lucide-react";
import { StatCard } from "@/components/StatCard";
import { CampaignCard } from "@/components/CampaignCard";
import { LiveActivity } from "@/components/LiveActivity";
import { QuickStats } from "@/components/QuickStats";
import { TrustBadges } from "@/components/TrustBadges";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import { useNavigate } from "react-router-dom";
import { useApp } from "@/context/AppContext";
import CreateCampaignForm from "@/components/CreateCampaignForm";

const Dashboard = () => {
  const navigate = useNavigate();
  const { campaigns: allCampaigns, userCampaigns, usdcBalance } = useApp();
  const [showCreateForm, setShowCreateForm] = useState(false);
  const [filter, setFilter] = useState<"all" | "nearby" | "ending" | "my-campaigns">("all");

  const filteredCampaigns = allCampaigns.filter(campaign => {
    if (filter === "my-campaigns") return userCampaigns.includes(campaign.id);
    if (filter === "ending") return campaign.daysLeft > 0 && campaign.daysLeft <= 3;
    if (filter === "nearby") return parseFloat(campaign.distance.replace("km", "")) <= 15;
    return true;
  });

  // Stats calculadas dinámicamente
  const activeCampaignsCount = allCampaigns.filter(c => userCampaigns.includes(c.id) && c.status !== "completed").length;

  return (
    <div className="min-h-screen bg-gradient-subtle">
      {/* Header */}
      <header className="bg-card/80 backdrop-blur-lg border-b sticky top-0 z-50 shadow-lg">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-8">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-green-600 to-emerald-700 flex items-center justify-center shadow-lg">
                  <Sprout className="h-6 w-6 text-white" />
                </div>
                <h1 className="text-2xl font-bold bg-gradient-to-r from-green-600 to-emerald-600 bg-clip-text text-transparent">AgriPool</h1>
              </div>
              <nav className="hidden md:flex gap-6">
                <button className="text-foreground font-semibold border-b-2 border-green-600 pb-1 hover-scale">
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
                <button
                  className="text-muted-foreground hover:text-foreground transition-colors font-medium"
                  onClick={() => navigate("/my-farm")}
                >
                  Mi Chacra
                </button>
              </nav>
            </div>
            <div className="flex items-center gap-3">
              <Button
                size="lg"
                className="hover-scale bg-gradient-to-r from-green-600 to-emerald-600 text-white shadow-lg hover:from-green-700 hover:to-emerald-700"
                onClick={() => setShowCreateForm(true)}
              >
                <Plus className="h-4 w-4 mr-2" />
                Nueva Compra Grupal
              </Button>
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

      <div className="container mx-auto px-4 py-8 space-y-8">
        {/* Welcome Banner */}
        <Card className="p-8 bg-gradient-to-br from-green-600 via-emerald-600 to-green-700 text-white overflow-hidden relative">
          <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full blur-3xl"></div>
          <div className="absolute bottom-0 left-0 w-48 h-48 bg-yellow-400/10 rounded-full blur-2xl"></div>
          <div className="relative z-10">
            <div className="flex items-center justify-between">
              <div>
                <h2 className="text-3xl font-bold mb-2 flex items-center gap-2">
                  ¡Buen día, Juan! 🌄
                </h2>
                <p className="text-white/90 text-lg mb-1">
                  Has ahorrado <span className="font-bold text-2xl">S/1,240</span> en insumos esta campaña
                </p>
                <p className="text-white/80 text-sm mb-4">
                  Suficiente para 2 hectáreas de fertilizante NPK
                </p>
                <div className="flex items-center gap-3 mt-4 flex-wrap">
                  <Badge className="glass-effect text-white border-white/20">
                    <TrendingDown className="h-4 w-4 mr-1" />
                    35% ahorro vs tienda
                  </Badge>
                  <Badge className="glass-effect text-white border-white/20">
                    <Sprout className="h-4 w-4 mr-1" />
                    Agricultor Verificado
                  </Badge>
                  <Badge className="glass-effect text-white border-white/20">
                    <MapPin className="h-4 w-4 mr-1" />
                    Huancayo, Junín
                  </Badge>
                </div>
              </div>
              <div className="hidden lg:block">
                <div className="w-32 h-32 rounded-full bg-gradient-to-br from-yellow-400 to-orange-500 flex items-center justify-center text-6xl animate-bounce-subtle shadow-2xl">
                  🌾
                </div>
              </div>
            </div>
          </div>
        </Card>

        {/* Quick Stats */}
        <QuickStats />

        {/* Main Content Grid */}
        <div className="grid lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2 space-y-8">
            {/* Stats Grid */}
            <div className="grid md:grid-cols-2 gap-6">
              <StatCard
                title="Ahorrado en Insumos"
                value="S/1,240"
                icon={TrendingDown}
                subtitle="vs tiendas agrícolas"
                change="35% ahorro total"
                changeType="positive"
              />
              <StatCard
                title="Compras Grupales Activas"
                value={String(activeCampaignsCount)}
                icon={Tractor}
                subtitle="participando ahora"
              />
              <StatCard
                title="Próximo Retiro"
                value="Sábado 8am"
                icon={MapPin}
                subtitle="Punto Huancayo - 12km"
              />
              <StatCard
                title="Reputación Cooperativa"
                value="98/100"
                icon={Star}
                subtitle="score de confianza"
                change="🌾 Agricultor Verificado"
                changeType="positive"
              />
            </div>

            {/* Campaigns Section */}
            <div className="space-y-6 animate-slide-up">
              <div className="flex items-center justify-between">
                <h2 className="text-2xl font-bold flex items-center gap-2">
                  <Sprout className="h-6 w-6 text-green-600" />
                  {filter === "my-campaigns" ? "Mis Compras Grupales" : "Insumos Disponibles"}
                </h2>
                <div className="flex gap-2 flex-wrap">
                  <Badge
                    variant={filter === "all" ? "default" : "outline"}
                    className="cursor-pointer hover-scale"
                    onClick={() => setFilter("all")}
                  >
                    Todos
                  </Badge>
                  <Badge
                    variant={filter === "my-campaigns" ? "default" : "outline"}
                    className="cursor-pointer hover-scale bg-gradient-to-r from-green-600 to-emerald-600 text-white border-0"
                    onClick={() => setFilter("my-campaigns")}
                  >
                    🌾 Mis Compras
                  </Badge>
                  <Badge
                    variant={filter === "nearby" ? "default" : "outline"}
                    className="cursor-pointer hover-scale"
                    onClick={() => setFilter("nearby")}
                  >
                    📍 Cerca (15km)
                  </Badge>
                  <Badge
                    variant={filter === "ending" ? "default" : "outline"}
                    className="cursor-pointer hover-scale"
                    onClick={() => setFilter("ending")}
                  >
                    ⏰ Por cerrar
                  </Badge>
                </div>
              </div>

              <div className="grid md:grid-cols-2 gap-6">
                {filteredCampaigns.map((campaign, index) => (
                  <div
                    key={campaign.id}
                    className="animate-fade-in cursor-pointer"
                    style={{ animationDelay: `${index * 0.1}s` }}
                    onClick={() => navigate(`/campaign/${campaign.id}`)}
                  >
                    <CampaignCard
                      {...campaign}
                      onJoin={() => navigate(`/campaign/${campaign.id}`)}
                    />
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            <LiveActivity />

            <Card className="p-6 bg-gradient-to-br from-amber-50 to-yellow-50 border-amber-200">
              <h3 className="font-bold mb-4 flex items-center gap-2">
                <span className="text-2xl">🌱</span>
                Consejo Agrícola
              </h3>
              <p className="text-sm text-muted-foreground mb-4">
                Las compras grupales de fertilizantes con más de 20 agricultores logran hasta 45% de descuento.
                ¡Invita a tus vecinos de chacra para mejores precios!
              </p>
              <Button variant="outline" className="w-full hover-scale border-green-600 text-green-700 hover:bg-green-50">
                Invitar Vecinos
              </Button>
            </Card>

            <Card className="p-6 bg-gradient-to-br from-green-50 to-emerald-50 border-green-200">
              <div className="flex items-start gap-3">
                <div className="w-12 h-12 rounded-full bg-gradient-to-br from-green-600 to-emerald-600 flex items-center justify-center">
                  <Award className="h-6 w-6 text-white" />
                </div>
                <div>
                  <h3 className="font-bold text-green-700 mb-1">¡Felicitaciones Compadre!</h3>
                  <p className="text-sm text-muted-foreground">
                    Has desbloqueado el nivel "Agricultor Experto". Recibe 5% extra de descuento en tu próxima compra grupal.
                  </p>
                </div>
              </div>
            </Card>
          </div>
        </div>

        {/* Trust Badges */}
        <TrustBadges />

        {/* Quick Actions */}
        <Card className="p-8 bg-gradient-to-br from-green-50 to-emerald-50 border-green-200">
          <h3 className="text-2xl font-bold mb-6 flex items-center gap-2">
            <Tractor className="h-6 w-6 text-green-600" />
            Acciones Rápidas
          </h3>
          <div className="grid md:grid-cols-4 gap-4">
            <Button
              variant="outline"
              className="h-auto py-8 flex-col gap-3 hover-lift border-2 border-purple-200 hover:border-purple-400 hover:bg-purple-50"
              onClick={() => navigate("/ai-chat")}
            >
              <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-purple-600 to-pink-600 flex items-center justify-center shadow-lg animate-pulse">
                <Sparkles className="h-8 w-8 text-white" />
              </div>
              <div className="text-center">
                <span className="font-bold block">Mi Chacra IA 🤖</span>
                <span className="text-xs text-muted-foreground">Asistente agrícola inteligente</span>
              </div>
              <Badge className="bg-purple-100 text-purple-700 hover:bg-purple-200">DEMO</Badge>
            </Button>
            <Button
              variant="outline"
              className="h-auto py-8 flex-col gap-3 hover-lift border-2 border-green-200 hover:border-green-400 hover:bg-green-50"
              onClick={() => navigate("/create-campaign")}
            >
              <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-green-600 to-emerald-600 flex items-center justify-center shadow-lg">
                <Plus className="h-8 w-8 text-white" />
              </div>
              <div className="text-center">
                <span className="font-bold block">Proponer Compra Grupal</span>
                <span className="text-xs text-muted-foreground">Inicia una nueva campaña</span>
              </div>
            </Button>
            <Button
              variant="outline"
              className="h-auto py-8 flex-col gap-3 hover-lift border-2 border-green-200 hover:border-green-400 hover:bg-green-50"
              onClick={() => navigate("/explore")}
            >
              <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-amber-500 to-orange-500 flex items-center justify-center shadow-lg">
                <Sprout className="h-8 w-8 text-white" />
              </div>
              <div className="text-center">
                <span className="font-bold block">Explorar Insumos</span>
                <span className="text-xs text-muted-foreground">Fertilizantes, semillas y más</span>
              </div>
            </Button>
            <Button
              variant="outline"
              className="h-auto py-8 flex-col gap-3 hover-lift border-2 border-green-200 hover:border-green-400 hover:bg-green-50"
            >
              <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-blue-500 to-cyan-500 flex items-center justify-center shadow-lg">
                <Calendar className="h-8 w-8 text-white" />
              </div>
              <div className="text-center">
                <span className="font-bold block">Mis Compras</span>
                <span className="text-xs text-muted-foreground">Historial y próximos retiros</span>
              </div>
            </Button>
          </div>
        </Card>
      </div>

      {/* Modal de crear campaña */}
      {showCreateForm && (
        <CreateCampaignForm
          onClose={() => setShowCreateForm(false)}
          onSubmit={(campaignData) => {
            console.log("Nueva campaña creada:", campaignData);
            setShowCreateForm(false);
            alert("¡Compra grupal creada exitosamente! Los agricultores cercanos podrán unirse.");
          }}
        />
      )}
    </div>
  );
};

export default Dashboard;
