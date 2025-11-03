import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useApp } from "@/context/AppContext";
import {
    Sprout,
    Bell,
    Settings,
    Sparkles,
    Plus,
    Users,
    Package,
    Clock,
    CheckCircle,
    TrendingDown,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import { CampaignCard } from "@/components/CampaignCard";
import CreateCampaignForm from "@/components/CreateCampaignForm";

const MyCampaigns = () => {
    const navigate = useNavigate();
    const { campaigns, userCampaigns, usdcBalance } = useApp();
    const [filter, setFilter] = useState<"all" | "active" | "voting" | "ready">("all");
    const [showCreateForm, setShowCreateForm] = useState(false);

    // Filtrar solo las campañas del usuario
    const myCampaigns = campaigns.filter(c => userCampaigns.includes(c.id));

    // Aplicar filtros adicionales
    const filteredCampaigns = myCampaigns.filter(campaign => {
        if (filter === "active") return campaign.status === "active";
        if (filter === "voting") return campaign.status === "voting-location" || campaign.status === "voting-provider";
        if (filter === "ready") return campaign.status === "delivery";
        return true;
    });

    // Calcular estadísticas
    const totalInvested = myCampaigns.reduce((sum, c) => {
        return sum + (c.myQuantity || 0) * c.priceTarget;
    }, 0);

    const totalSaved = myCampaigns.reduce((sum, c) => {
        return sum + (c.myQuantity || 0) * (c.priceRetail - c.priceTarget);
    }, 0);

    const activeCampaigns = myCampaigns.filter(c => c.status === "active").length;
    const readyCampaigns = myCampaigns.filter(c => c.status === "delivery").length;

    const handleCreateCampaign = (campaignData: any) => {
        console.log("Nueva campaña creada:", campaignData);
        // Aquí integrarías con tu backend/context
        setShowCreateForm(false);
        // Mostrar mensaje de éxito
        alert("¡Compra grupal creada exitosamente! Los agricultores cercanos podrán unirse.");
    };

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
                                <button className="text-foreground font-semibold border-b-2 border-green-600 pb-1 hover-scale">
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

            <div className="container mx-auto px-4 py-8">
                {/* Hero Section */}
                <div className="mb-8">
                    <h1 className="text-4xl font-bold mb-2 flex items-center gap-3">
                        <Users className="h-10 w-10 text-green-600" />
                        Mis Campañas
                    </h1>
                    <p className="text-muted-foreground text-lg">
                        Gestiona todas las compras grupales en las que participas o has creado.
                    </p>
                </div>

                {/* Stats Cards */}
                <div className="grid md:grid-cols-4 gap-6 mb-8">
                    <Card className="p-6 bg-gradient-to-br from-green-50 to-emerald-50 border-green-200">
                        <div className="flex items-center justify-between mb-2">
                            <div className="text-sm font-medium text-muted-foreground">Total Invertido</div>
                            <Package className="h-5 w-5 text-green-600" />
                        </div>
                        <div className="text-3xl font-bold text-green-700">S/{totalInvested.toFixed(0)}</div>
                        <div className="text-xs text-muted-foreground mt-1">En {myCampaigns.length} campañas</div>
                    </Card>

                    <Card className="p-6 bg-gradient-to-br from-blue-50 to-cyan-50 border-blue-200">
                        <div className="flex items-center justify-between mb-2">
                            <div className="text-sm font-medium text-muted-foreground">Total Ahorrado</div>
                            <TrendingDown className="h-5 w-5 text-blue-600" />
                        </div>
                        <div className="text-3xl font-bold text-blue-700">S/{totalSaved.toFixed(0)}</div>
                        <div className="text-xs text-muted-foreground mt-1">
                            {totalInvested > 0 ? Math.round((totalSaved / (totalInvested + totalSaved)) * 100) : 0}% de descuento
                        </div>
                    </Card>

                    <Card className="p-6 bg-gradient-to-br from-amber-50 to-orange-50 border-amber-200">
                        <div className="flex items-center justify-between mb-2">
                            <div className="text-sm font-medium text-muted-foreground">Campañas Activas</div>
                            <Clock className="h-5 w-5 text-amber-600" />
                        </div>
                        <div className="text-3xl font-bold text-amber-700">{activeCampaigns}</div>
                        <div className="text-xs text-muted-foreground mt-1">En progreso</div>
                    </Card>

                    <Card className="p-6 bg-gradient-to-br from-emerald-50 to-green-50 border-emerald-200">
                        <div className="flex items-center justify-between mb-2">
                            <div className="text-sm font-medium text-muted-foreground">Listas para Retiro</div>
                            <CheckCircle className="h-5 w-5 text-emerald-600" />
                        </div>
                        <div className="text-3xl font-bold text-emerald-700">{readyCampaigns}</div>
                        <div className="text-xs text-muted-foreground mt-1">Disponibles ahora</div>
                    </Card>
                </div>

                {/* Filters */}
                <div className="mb-6">
                    <div className="flex gap-3 flex-wrap">
                        <Badge
                            variant={filter === "all" ? "default" : "outline"}
                            className={`cursor-pointer hover-scale px-6 py-3 text-base ${filter === "all"
                                ? "bg-gradient-to-r from-green-600 to-emerald-600 text-white border-0"
                                : ""
                                }`}
                            onClick={() => setFilter("all")}
                        >
                            Todas ({myCampaigns.length})
                        </Badge>
                        <Badge
                            variant={filter === "active" ? "default" : "outline"}
                            className={`cursor-pointer hover-scale px-6 py-3 text-base ${filter === "active"
                                ? "bg-gradient-to-r from-green-600 to-emerald-600 text-white border-0"
                                : ""
                                }`}
                            onClick={() => setFilter("active")}
                        >
                            🔄 Activas ({activeCampaigns})
                        </Badge>
                        <Badge
                            variant={filter === "voting" ? "default" : "outline"}
                            className={`cursor-pointer hover-scale px-6 py-3 text-base ${filter === "voting"
                                ? "bg-gradient-to-r from-green-600 to-emerald-600 text-white border-0"
                                : ""
                                }`}
                            onClick={() => setFilter("voting")}
                        >
                            🗳️ En Votación ({myCampaigns.filter(c => c.status === "voting-location" || c.status === "voting-provider").length})
                        </Badge>
                        <Badge
                            variant={filter === "ready" ? "default" : "outline"}
                            className={`cursor-pointer hover-scale px-6 py-3 text-base ${filter === "ready"
                                ? "bg-gradient-to-r from-green-600 to-emerald-600 text-white border-0"
                                : ""
                                }`}
                            onClick={() => setFilter("ready")}
                        >
                            📦 Listas ({readyCampaigns})
                        </Badge>
                    </div>
                </div>

                {/* Campaigns Grid */}
                {filteredCampaigns.length > 0 ? (
                    <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                        {filteredCampaigns.map((campaign, index) => (
                            <div
                                key={campaign.id}
                                className="animate-fade-in cursor-pointer"
                                style={{ animationDelay: `${index * 0.05}s` }}
                                onClick={() => navigate(`/campaign/${campaign.id}`)}
                            >
                                <CampaignCard
                                    {...campaign}
                                    onJoin={() => navigate(`/campaign/${campaign.id}`)}
                                />
                            </div>
                        ))}
                    </div>
                ) : (
                    <Card className="p-12 text-center bg-gradient-card">
                        <div className="text-6xl mb-4">🌾</div>
                        <h3 className="text-xl font-bold mb-2">
                            {filter === "all"
                                ? "No tienes campañas aún"
                                : `No tienes campañas ${filter === "active" ? "activas" : filter === "voting" ? "en votación" : "listas"}`}
                        </h3>
                        <p className="text-muted-foreground mb-6">
                            {filter === "all"
                                ? "Únete a una compra grupal o crea una nueva para empezar a ahorrar"
                                : "Cambia el filtro para ver otras campañas"}
                        </p>
                        <div className="flex gap-3 justify-center">
                            {filter === "all" ? (
                                <>
                                    <Button
                                        variant="outline"
                                        onClick={() => navigate("/explore")}
                                    >
                                        Explorar Campañas
                                    </Button>
                                    <Button
                                        className="bg-gradient-to-r from-green-600 to-emerald-600"
                                        onClick={() => navigate("/create-campaign")}
                                    >
                                        <Plus className="h-4 w-4 mr-2" />
                                        Crear Campaña
                                    </Button>
                                </>
                            ) : (
                                <Button
                                    variant="outline"
                                    onClick={() => setFilter("all")}
                                >
                                    Ver Todas
                                </Button>
                            )}
                        </div>
                    </Card>
                )}
            </div>

            {/* Modal de crear campaña */}
            {showCreateForm && (
                <CreateCampaignForm
                    onClose={() => setShowCreateForm(false)}
                    onSubmit={handleCreateCampaign}
                />
            )}
        </div>
    );
};

export default MyCampaigns;
