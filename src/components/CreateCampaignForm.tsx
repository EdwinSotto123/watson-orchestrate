import { useState } from "react";
import {
  X,
  Package,
  Users,
  Calendar,
  MapPin,
  DollarSign,
  Tag,
  Info,
  Store,
  Star,
  CheckCircle,
  TrendingDown,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { LocationPicker } from "./LocationPicker";
import { useApp } from "@/context/AppContext";

interface CreateCampaignFormProps {
  onClose: () => void;
  onSubmit: (campaignData: any) => void;
}

const PRODUCT_CATEGORIES = [
  { id: "Fertilizantes", name: "Fertilizantes", icon: "🌱" },
  { id: "Semillas", name: "Semillas", icon: "🌾" },
  { id: "Pesticidas", name: "Pesticidas", icon: "🐛" },
  { id: "Herramientas", name: "Herramientas", icon: "🔨" },
  { id: "Equipos", name: "Equipos", icon: "🚜" },
];

export default function CreateCampaignForm({
  onClose,
  onSubmit,
}: CreateCampaignFormProps) {
  const { providerProducts } = useApp();
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
    category: "",
    selectedProductId: "",
    targetPrice: "",
    minParticipants: "10",
    deadline: "",
    deliveryLocation: null as any,
    description: "",
  });

  const handleCategorySelect = (categoryId: string) => {
    setFormData({ ...formData, category: categoryId, selectedProductId: "" });
    setStep(2);
  };

  const handleProductSelect = (productId: string) => {
    setFormData({ ...formData, selectedProductId: productId });
    setStep(3);
  };

  const selectedProduct = providerProducts.find(
    (p) => p.id === formData.selectedProductId
  );

  const calculateSavings = () => {
    if (!selectedProduct) return { savings: 0, percentage: 0 };
    const target = parseFloat(formData.targetPrice) || 0;
    const retail = selectedProduct.priceRetail;
    const savings = retail - target;
    const percentage = retail > 0 ? (savings / retail) * 100 : 0;
    return { savings, percentage };
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedProduct) return;

    const { savings, percentage } = calculateSavings();

    const campaignData = {
      ...formData,
      product: selectedProduct.product,
      category: selectedProduct.category,
      imageUrl: selectedProduct.imageUrl,
      priceRetail: selectedProduct.priceRetail,
      provider: selectedProduct.provider,
      estimatedSavings: savings,
      discountPercentage: percentage,
      status: "active",
      currentParticipants: 1,
      createdAt: new Date().toISOString(),
    };

    onSubmit(campaignData);
  };

  const { savings, percentage } = calculateSavings();
  const selectedCategory = PRODUCT_CATEGORIES.find(
    (c) => c.id === formData.category
  );

  // Filtrar productos por categoría
  const filteredProducts = providerProducts.filter(
    (p) => p.category === formData.category
  );

  return (
    <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4">
      <Card className="w-full max-w-4xl max-h-[90vh] overflow-y-auto bg-white">
        {/* Header */}
        <div className="sticky top-0 bg-gradient-to-r from-green-600 to-emerald-600 text-white p-6 flex items-center justify-between z-10">
          <div>
            <h2 className="text-2xl font-bold flex items-center gap-2">
              <Package className="h-6 w-6" />
              Nueva Compra Grupal
            </h2>
            <p className="text-green-100 text-sm mt-1">
              Selecciona un producto del catálogo y organiza una compra grupal
            </p>
          </div>
          <Button
            variant="ghost"
            size="icon"
            onClick={onClose}
            className="text-white hover:bg-white/20"
          >
            <X className="h-5 w-5" />
          </Button>
        </div>

        <form onSubmit={handleSubmit} className="p-6 space-y-6">
          {/* Step 1: Categoría */}
          {step === 1 && (
            <div className="space-y-4">
              <div>
                <h3 className="text-lg font-semibold mb-2">
                  ¿Qué tipo de insumo necesitas?
                </h3>
                <p className="text-sm text-muted-foreground mb-4">
                  Selecciona la categoría para ver productos disponibles
                </p>
              </div>

              <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                {PRODUCT_CATEGORIES.map((category) => {
                  const productCount = providerProducts.filter(
                    (p) => p.category === category.id
                  ).length;
                  return (
                    <Card
                      key={category.id}
                      className={`p-4 cursor-pointer hover:shadow-lg transition-all hover-lift ${
                        formData.category === category.id
                          ? "border-green-600 border-2 bg-green-50"
                          : "hover:border-green-300"
                      }`}
                      onClick={() => handleCategorySelect(category.id)}
                    >
                      <div className="text-center">
                        <div className="text-4xl mb-2">{category.icon}</div>
                        <div className="font-medium text-sm">
                          {category.name}
                        </div>
                        <div className="text-xs text-muted-foreground mt-1">
                          {productCount} productos
                        </div>
                      </div>
                    </Card>
                  );
                })}
              </div>
            </div>
          )}

          {/* Step 2: Selección de Producto */}
          {step === 2 && (
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="text-lg font-semibold flex items-center gap-2">
                    {selectedCategory?.icon} {selectedCategory?.name}
                  </h3>
                  <p className="text-sm text-muted-foreground">
                    Selecciona el producto que quieres comprar en grupo
                  </p>
                </div>
                <Button
                  type="button"
                  variant="outline"
                  size="sm"
                  onClick={() => setStep(1)}
                >
                  Cambiar categoría
                </Button>
              </div>

              {/* Lista de productos */}
              <div className="grid md:grid-cols-2 gap-4">
                {filteredProducts.map((product) => (
                  <Card
                    key={product.id}
                    className={`p-4 cursor-pointer hover:shadow-lg transition-all hover-lift ${
                      formData.selectedProductId === product.id
                        ? "border-green-600 border-2 bg-green-50"
                        : "hover:border-green-300"
                    }`}
                    onClick={() => handleProductSelect(product.id)}
                  >
                    <div className="flex gap-3">
                      <img
                        src={product.imageUrl}
                        alt={product.product}
                        className="w-20 h-20 object-cover rounded-lg"
                      />
                      <div className="flex-1">
                        <h4 className="font-semibold text-sm mb-1">
                          {product.product}
                        </h4>
                        <div className="flex items-center gap-2 mb-2">
                          <Badge
                            variant="outline"
                            className="text-xs flex items-center gap-1"
                          >
                            <Store className="h-3 w-3" />
                            {product.provider.name}
                          </Badge>
                          {product.provider.verified && (
                            <CheckCircle className="h-4 w-4 text-green-600" />
                          )}
                        </div>
                        <div className="flex items-center justify-between">
                          <div>
                            <div className="text-xs text-muted-foreground line-through">
                              S/ {product.priceRetail}
                            </div>
                            <div className="text-lg font-bold text-green-700">
                              S/ {product.price}
                            </div>
                          </div>
                          <Badge className="bg-green-600 text-white">
                            {Math.round(
                              ((product.priceRetail - product.price) /
                                product.priceRetail) *
                                100
                            )}
                            % OFF
                          </Badge>
                        </div>
                        <div className="text-xs text-muted-foreground mt-2">
                          Min. {product.minOrder} unidades
                        </div>
                      </div>
                    </div>
                  </Card>
                ))}
              </div>

              {filteredProducts.length === 0 && (
                <Card className="p-8 text-center">
                  <div className="text-4xl mb-2">📦</div>
                  <p className="text-muted-foreground">
                    No hay productos disponibles en esta categoría
                  </p>
                </Card>
              )}
            </div>
          )}

          {/* Step 3: Detalles de la Campaña */}
          {step === 3 && selectedProduct && (
            <div className="space-y-6">
              <div className="flex items-center justify-between">
                <h3 className="text-lg font-semibold">
                  Detalles de la compra grupal
                </h3>
                <Button
                  type="button"
                  variant="outline"
                  size="sm"
                  onClick={() => setStep(2)}
                >
                  Cambiar producto
                </Button>
              </div>

              {/* Producto seleccionado */}
              <Card className="p-4 bg-gradient-to-r from-green-50 to-emerald-50 border-green-200">
                <div className="flex gap-4">
                  <img
                    src={selectedProduct.imageUrl}
                    alt={selectedProduct.product}
                    className="w-24 h-24 object-cover rounded-lg"
                  />
                  <div className="flex-1">
                    <h4 className="font-bold text-lg mb-1">
                      {selectedProduct.product}
                    </h4>
                    <div className="flex items-center gap-2 mb-2">
                      <Badge variant="outline" className="flex items-center gap-1">
                        <Store className="h-3 w-3" />
                        {selectedProduct.provider.name}
                      </Badge>
                      <Badge variant="outline" className="flex items-center gap-1">
                        <Star className="h-3 w-3 fill-yellow-400 text-yellow-400" />
                        {selectedProduct.provider.rating}
                      </Badge>
                      <Badge variant="outline">
                        {selectedProduct.distance}
                      </Badge>
                    </div>
                    <div className="flex items-center gap-4">
                      <div>
                        <div className="text-xs text-muted-foreground">
                          Precio retail
                        </div>
                        <div className="text-sm line-through">
                          S/ {selectedProduct.priceRetail}
                        </div>
                      </div>
                      <div>
                        <div className="text-xs text-muted-foreground">
                          Precio proveedor
                        </div>
                        <div className="text-lg font-bold text-green-700">
                          S/ {selectedProduct.price}
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </Card>

              {/* Precio objetivo */}
              <div>
                <Label htmlFor="targetPrice">
                  <DollarSign className="h-4 w-4 inline mr-1" />
                  Precio objetivo por unidad *
                </Label>
                <div className="relative">
                  <span className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground">
                    S/
                  </span>
                  <Input
                    id="targetPrice"
                    type="number"
                    step="0.01"
                    placeholder={selectedProduct.price.toString()}
                    className="pl-10"
                    value={formData.targetPrice}
                    onChange={(e) =>
                      setFormData({ ...formData, targetPrice: e.target.value })
                    }
                    required
                  />
                </div>
                <p className="text-xs text-muted-foreground mt-1">
                  Precio que quieres lograr con la compra grupal (debe ser menor
                  a S/ {selectedProduct.price})
                </p>
              </div>

              {/* Ahorro estimado */}
              {savings > 0 && (
                <Card className="p-4 bg-gradient-to-r from-blue-50 to-cyan-50 border-blue-200">
                  <div className="flex items-center justify-between">
                    <div>
                      <div className="text-sm text-muted-foreground flex items-center gap-1">
                        <TrendingDown className="h-4 w-4" />
                        Ahorro por unidad
                      </div>
                      <div className="text-2xl font-bold text-blue-700">
                        S/ {savings.toFixed(2)}
                      </div>
                    </div>
                    <Badge className="bg-blue-600 text-white text-lg px-4 py-2">
                      {percentage.toFixed(0)}% OFF
                    </Badge>
                  </div>
                </Card>
              )}

              {/* Participantes mínimos */}
              <div>
                <Label htmlFor="minParticipants">
                  <Users className="h-4 w-4 inline mr-1" />
                  Número mínimo de agricultores *
                </Label>
                <Input
                  id="minParticipants"
                  type="number"
                  placeholder="10"
                  value={formData.minParticipants}
                  onChange={(e) =>
                    setFormData({
                      ...formData,
                      minParticipants: e.target.value,
                    })
                  }
                  required
                />
                <p className="text-xs text-muted-foreground mt-1">
                  Cantidad mínima de agricultores para activar la compra grupal
                </p>
              </div>

              {/* Fecha límite */}
              <div>
                <Label htmlFor="deadline">
                  <Calendar className="h-4 w-4 inline mr-1" />
                  Fecha límite para unirse *
                </Label>
                <Input
                  id="deadline"
                  type="date"
                  value={formData.deadline}
                  onChange={(e) =>
                    setFormData({ ...formData, deadline: e.target.value })
                  }
                  min={new Date().toISOString().split("T")[0]}
                  required
                />
              </div>

              {/* Ubicación de entrega */}
              <div>
                <Label>
                  <MapPin className="h-4 w-4 inline mr-1" />
                  Ubicación de entrega *
                </Label>
                <LocationPicker
                  onLocationSelect={(location) =>
                    setFormData({ ...formData, deliveryLocation: location })
                  }
                  initialPosition={formData.deliveryLocation}
                />
              </div>

              {/* Descripción */}
              <div>
                <Label htmlFor="description">
                  <Info className="h-4 w-4 inline mr-1" />
                  Descripción adicional (opcional)
                </Label>
                <textarea
                  id="description"
                  className="w-full min-h-[100px] px-3 py-2 rounded-md border border-input bg-background"
                  placeholder="Ej: Necesitamos este fertilizante para la campaña de papa. Preferencia por entrega en la cooperativa."
                  value={formData.description}
                  onChange={(e) =>
                    setFormData({ ...formData, description: e.target.value })
                  }
                />
              </div>

              {/* Botones */}
              <div className="flex gap-3">
                <Button
                  type="button"
                  variant="outline"
                  className="flex-1"
                  onClick={onClose}
                >
                  Cancelar
                </Button>
                <Button
                  type="submit"
                  className="flex-1 bg-gradient-to-r from-green-600 to-emerald-600 hover:from-green-700 hover:to-emerald-700"
                  disabled={!formData.deliveryLocation || !formData.targetPrice}
                >
                  Crear Compra Grupal
                </Button>
              </div>
            </div>
          )}
        </form>
      </Card>
    </div>
  );
}
