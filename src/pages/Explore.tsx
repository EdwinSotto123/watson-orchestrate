import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useApp } from "@/context/AppContext";
import {
  Sprout,
  Tractor,
  MapPin,
  Bell,
  Settings,
  Sparkles,
  Plus,
  Search,
  Filter,
  SlidersHorizontal,
  Users,
  Store,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { CampaignCard } from "@/components/CampaignCard";
import { ProviderProductCard } from "@/components/ProviderProductCard";

const Explore = () => {
  const navigate = useNavigate();
  const { campaigns, providerProducts, usdcBalance } = useApp();
  const [activeTab, setActiveTab] = useState<"campaigns" | "providers">("campaigns");
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState<string>("all");
  const [sortBy, setSortBy] = useState<"ending" | "discount" | "distance">("discount");

  const dataSource = activeTab === "campaigns" ? campaigns : providerProducts;
  
  const categories = [
    { id: "all", label: "Todos", icon: "🌾", count: dataSource.length },
    { id: "Semillas", label: "Semillas", icon: "🌱", count: dataSource.filter(c => c.category === "Semillas").length },
    { id: "Fertilizantes", label: "Fertilizantes", icon: "💧", count: dataSource.filter(c => c.category === "Fertilizantes").length },
    { id: "Pesticidas", label: "Pesticidas", icon: "🛡️", count: dataSource.filter(c => c.category === "Pesticidas").length },
    { id: "Herramientas", label: "Herramientas", icon: "🔧", count: dataSource.filter(c => c.category === "Herramientas").length },
  ];

  const filteredCampaigns = campaigns
    .filter(campaign => {
      const matchesSearch = campaign.product.toLowerCase().includes(searchQuery.toLowerCase());
      const matchesCategory = selectedCategory === "all" || campaign.category === selectedCategory;
      return matchesSearch && matchesCategory;
    })
    .sort((a, b) => {
      if (sortBy === "ending") {
        return a.daysLeft - b.daysLeft;
      } else if (sortBy === "discount") {
        const discountA = ((a.priceRetail - a.priceTarget) / a.priceRetail) * 100;
        const discountB = ((b.priceRetail - b.priceTarget) / b.priceRetail) * 100;
        return discountB - discountA;
      } else {
        return parseFloat(a.distance) - parseFloat(b.distance);
      }
    });

  const filteredProviderProducts = providerProducts
    .filter(product => {
      const matchesSearch = product.product.toLowerCase().includes(searchQuery.toLowerCase());
      const matchesCategory = selectedCategory === "all" || product.category === selectedCategory;
      return matchesSearch && matchesCategory;
    })
    .sort((a, b) => {
      if (sortBy === "discount") {
        const discountA = ((a.priceRetail - a.price) / a.priceRetail) * 100;
        const discountB = ((b.priceRetail - b.price) / b.priceRetail) * 100;
        return discountB - discountA;
      } else {
        return parseFloat(a.distance) - parseFloat(b.distance);
      }
    });

  const filteredResults = activeTab === "campaigns" ? filteredCampaigns : filteredProviderProducts;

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
                <button className="text-foreground font-semibold border-b-2 border-green-600 pb-1 hover-scale">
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
                onClick={() => navigate("/create-campaign")}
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
            <Tractor className="h-10 w-10 text-green-600" />
            Explorar Insumos Agrícolas
          </h1>
          <p className="text-muted-foreground text-lg">
            Encuentra las mejores ofertas en fertilizantes, semillas y más. Únete a compras grupales o compra directo a proveedores.
          </p>
        </div>

        {/* Tabs */}
        <div className="mb-6">
          <div className="flex gap-3">
            <Button
              variant={activeTab === "campaigns" ? "default" : "outline"}
              size="lg"
              className={`flex-1 md:flex-none gap-2 ${
                activeTab === "campaigns"
                  ? "bg-gradient-to-r from-green-600 to-emerald-600 text-white"
                  : ""
              }`}
              onClick={() => {
                setActiveTab("campaigns");
                setSearchQuery("");
                setSelectedCategory("all");
              }}
            >
              <Users className="h-5 w-5" />
              Compras Grupales
              <Badge variant="secondary" className="ml-2">
                {campaigns.length}
              </Badge>
            </Button>
            <Button
              variant={activeTab === "providers" ? "default" : "outline"}
              size="lg"
              className={`flex-1 md:flex-none gap-2 ${
                activeTab === "providers"
                  ? "bg-gradient-to-r from-green-600 to-emerald-600 text-white"
                  : ""
              }`}
              onClick={() => {
                setActiveTab("providers");
                setSearchQuery("");
                setSelectedCategory("all");
              }}
            >
              <Store className="h-5 w-5" />
              Productos de Proveedores
              <Badge variant="secondary" className="ml-2">
                {providerProducts.length}
              </Badge>
            </Button>
          </div>
        </div>

        {/* Search and Filters */}
        <Card className="p-6 mb-8 bg-gradient-card">
          <div className="flex flex-col md:flex-row gap-4">
            <div className="flex-1 relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-muted-foreground" />
              <Input
                placeholder="Buscar insumos agrícolas..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10 h-12 text-lg"
              />
            </div>
            <div className="flex gap-2">
              <Button variant="outline" className="gap-2">
                <SlidersHorizontal className="h-4 w-4" />
                Filtros
              </Button>
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value as any)}
                className="px-4 py-2 rounded-lg border bg-background hover:bg-accent cursor-pointer"
              >
                <option value="discount">Mayor descuento</option>
                <option value="ending">Por cerrar</option>
                <option value="distance">Más cercano</option>
              </select>
            </div>
          </div>
        </Card>

        {/* Categories */}
        <div className="mb-8">
          <div className="flex gap-3 overflow-x-auto pb-2">
            {categories.map((category) => (
              <Badge
                key={category.id}
                variant={selectedCategory === category.id ? "default" : "outline"}
                className={`cursor-pointer hover-scale px-6 py-3 text-base whitespace-nowrap ${
                  selectedCategory === category.id
                    ? "bg-gradient-to-r from-green-600 to-emerald-600 text-white border-0"
                    : ""
                }`}
                onClick={() => setSelectedCategory(category.id)}
              >
                <span className="mr-2">{category.icon}</span>
                {category.label}
                <span className="ml-2 opacity-70">({category.count})</span>
              </Badge>
            ))}
          </div>
        </div>

        {/* Stats Bar */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
          {activeTab === "campaigns" ? (
            <>
              <Card className="p-4 bg-gradient-card">
                <div className="text-2xl font-bold text-green-600">{campaigns.length}</div>
                <div className="text-sm text-muted-foreground">Campañas Activas</div>
              </Card>
              <Card className="p-4 bg-gradient-card">
                <div className="text-2xl font-bold text-green-600">35%</div>
                <div className="text-sm text-muted-foreground">Ahorro Promedio</div>
              </Card>
              <Card className="p-4 bg-gradient-card">
                <div className="text-2xl font-bold text-green-600">1,240+</div>
                <div className="text-sm text-muted-foreground">Agricultores</div>
              </Card>
              <Card className="p-4 bg-gradient-card">
                <div className="text-2xl font-bold text-green-600">S/2.5M</div>
                <div className="text-sm text-muted-foreground">Ahorrado Total</div>
              </Card>
            </>
          ) : (
            <>
              <Card className="p-4 bg-gradient-card">
                <div className="text-2xl font-bold text-green-600">{providerProducts.length}</div>
                <div className="text-sm text-muted-foreground">Productos Disponibles</div>
              </Card>
              <Card className="p-4 bg-gradient-card">
                <div className="text-2xl font-bold text-green-600">12</div>
                <div className="text-sm text-muted-foreground">Proveedores Verificados</div>
              </Card>
              <Card className="p-4 bg-gradient-card">
                <div className="text-2xl font-bold text-green-600">4.8★</div>
                <div className="text-sm text-muted-foreground">Rating Promedio</div>
              </Card>
              <Card className="p-4 bg-gradient-card">
                <div className="text-2xl font-bold text-green-600">24h</div>
                <div className="text-sm text-muted-foreground">Entrega Rápida</div>
              </Card>
            </>
          )}
        </div>

        {/* Results */}
        <div className="mb-4 flex items-center justify-between">
          <h2 className="text-2xl font-bold">
            {filteredResults.length} {filteredResults.length === 1 ? "resultado" : "resultados"}
          </h2>
          <div className="text-sm text-muted-foreground">
            Ordenado por: <span className="font-semibold text-foreground">
              {sortBy === "discount" ? "Mayor descuento" : sortBy === "ending" ? "Por cerrar" : "Más cercano"}
            </span>
          </div>
        </div>

        {/* Results Grid */}
        {filteredResults.length > 0 ? (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {activeTab === "campaigns" ? (
              filteredCampaigns.map((campaign, index) => (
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
              ))
            ) : (
              filteredProviderProducts.map((product, index) => (
                <div
                  key={product.id}
                  className="animate-fade-in"
                  style={{ animationDelay: `${index * 0.05}s` }}
                >
                  <ProviderProductCard
                    {...product}
                    onClick={() => {
                      // TODO: Navigate to provider product detail
                      console.log("Provider product clicked:", product.id);
                    }}
                  />
                </div>
              ))
            )}
          </div>
        ) : (
          <Card className="p-12 text-center bg-gradient-card">
            <div className="text-6xl mb-4">🔍</div>
            <h3 className="text-xl font-bold mb-2">No se encontraron resultados</h3>
            <p className="text-muted-foreground mb-6">
              Intenta con otros términos de búsqueda o categorías
            </p>
            <Button
              variant="outline"
              onClick={() => {
                setSearchQuery("");
                setSelectedCategory("all");
              }}
            >
              Limpiar filtros
            </Button>
          </Card>
        )}
      </div>
    </div>
  );
};

export default Explore;
