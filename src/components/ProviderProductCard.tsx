import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Star, MapPin, Package, ShieldCheck, TrendingDown } from "lucide-react";

interface ProviderProductCardProps {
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
  onClick?: () => void;
}

export const ProviderProductCard = ({
  product,
  category,
  imageUrl,
  price,
  priceRetail,
  stock,
  minOrder,
  provider,
  distance,
  description,
  specifications,
  onClick
}: ProviderProductCardProps) => {
  const discount = Math.round(((priceRetail - price) / priceRetail) * 100);

  return (
    <Card className="overflow-hidden hover-lift cursor-pointer bg-gradient-card" onClick={onClick}>
      <div className="relative h-48 overflow-hidden">
        <img
          src={imageUrl}
          alt={product}
          className="w-full h-full object-cover transition-transform hover:scale-110"
        />
        <div className="absolute top-3 right-3">
          <Badge className="bg-green-600 text-white border-0 shadow-lg">
            <TrendingDown className="h-3 w-3 mr-1" />
            {discount}% OFF
          </Badge>
        </div>
        <div className="absolute top-3 left-3">
          <Badge variant="secondary" className="bg-white/90 backdrop-blur-sm">
            {category}
          </Badge>
        </div>
      </div>

      <div className="p-5 space-y-3">
        <div>
          <h3 className="font-bold text-lg mb-1 line-clamp-2">{product}</h3>
          <p className="text-sm text-muted-foreground line-clamp-2">{description}</p>
        </div>

        {/* Provider Info */}
        <div className="flex items-center gap-2 p-3 bg-accent/50 rounded-lg">
          <div className="flex-1">
            <div className="flex items-center gap-1 mb-1">
              <span className="font-semibold text-sm">{provider.name}</span>
              {provider.verified && (
                <ShieldCheck className="h-4 w-4 text-green-600" />
              )}
            </div>
            <div className="flex items-center gap-3 text-xs text-muted-foreground">
              <div className="flex items-center gap-1">
                <Star className="h-3 w-3 fill-yellow-400 text-yellow-400" />
                <span className="font-semibold">{provider.rating}</span>
              </div>
              <div>{provider.totalSales.toLocaleString()} ventas</div>
            </div>
          </div>
        </div>

        {/* Specifications */}
        {specifications && specifications.length > 0 && (
          <div className="flex flex-wrap gap-1">
            {specifications.slice(0, 2).map((spec, index) => (
              <Badge key={index} variant="outline" className="text-xs">
                {spec}
              </Badge>
            ))}
            {specifications.length > 2 && (
              <Badge variant="outline" className="text-xs">
                +{specifications.length - 2}
              </Badge>
            )}
          </div>
        )}

        {/* Stock and Distance */}
        <div className="flex items-center justify-between text-sm">
          <div className="flex items-center gap-1 text-muted-foreground">
            <Package className="h-4 w-4" />
            <span>Stock: {stock}</span>
          </div>
          <div className="flex items-center gap-1 text-muted-foreground">
            <MapPin className="h-4 w-4" />
            <span>{distance}</span>
          </div>
        </div>

        {/* Price */}
        <div className="flex items-end justify-between pt-2 border-t">
          <div>
            <div className="text-xs text-muted-foreground line-through">
              S/{priceRetail}
            </div>
            <div className="text-2xl font-bold text-green-600">
              S/{price}
            </div>
            <div className="text-xs text-muted-foreground">
              Mín. {minOrder} unidades
            </div>
          </div>
          <Button className="bg-gradient-to-r from-green-600 to-emerald-600 hover:from-green-700 hover:to-emerald-700">
            Ver Detalles
          </Button>
        </div>
      </div>
    </Card>
  );
};
