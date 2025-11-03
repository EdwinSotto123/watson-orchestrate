import { useEffect, useState } from "react";
import { MapContainer, TileLayer, Marker, useMapEvents } from "react-leaflet";
import { Icon } from "leaflet";
import "leaflet/dist/leaflet.css";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { MapPin, Navigation } from "lucide-react";

// Fix for default marker icon
import markerIcon2x from 'leaflet/dist/images/marker-icon-2x.png';
import markerIcon from 'leaflet/dist/images/marker-icon.png';
import markerShadow from 'leaflet/dist/images/marker-shadow.png';

// @ts-ignore
delete Icon.Default.prototype._getIconUrl;
Icon.Default.mergeOptions({
  iconUrl: markerIcon,
  iconRetinaUrl: markerIcon2x,
  shadowUrl: markerShadow,
});

interface LocationPickerProps {
  onLocationSelect: (location: { lat: number; lng: number; address: string }) => void;
  initialPosition?: { lat: number; lng: number };
}

function LocationMarker({ onLocationSelect }: { onLocationSelect: (lat: number, lng: number) => void }) {
  const [position, setPosition] = useState<[number, number] | null>(null);

  const map = useMapEvents({
    click(e) {
      const { lat, lng } = e.latlng;
      setPosition([lat, lng]);
      onLocationSelect(lat, lng);
    },
  });

  return position === null ? null : <Marker position={position} />;
}

export const LocationPicker = ({ onLocationSelect, initialPosition }: LocationPickerProps) => {
  const [selectedLocation, setSelectedLocation] = useState<{ lat: number; lng: number } | null>(
    initialPosition || null
  );
  const [address, setAddress] = useState("");
  const [isLoadingAddress, setIsLoadingAddress] = useState(false);

  // Default to Peru (Huancayo)
  const defaultCenter: [number, number] = initialPosition 
    ? [initialPosition.lat, initialPosition.lng]
    : [-12.0653, -75.2049];

  const handleLocationClick = async (lat: number, lng: number) => {
    setSelectedLocation({ lat, lng });
    setIsLoadingAddress(true);

    try {
      // Reverse geocoding using Nominatim (OpenStreetMap)
      const response = await fetch(
        `https://nominatim.openstreetmap.org/reverse?format=json&lat=${lat}&lon=${lng}&zoom=18&addressdetails=1`
      );
      const data = await response.json();
      const formattedAddress = data.display_name || `${lat.toFixed(4)}, ${lng.toFixed(4)}`;
      setAddress(formattedAddress);
    } catch (error) {
      console.error("Error fetching address:", error);
      setAddress(`${lat.toFixed(4)}, ${lng.toFixed(4)}`);
    } finally {
      setIsLoadingAddress(false);
    }
  };

  const handleGetCurrentLocation = () => {
    if ("geolocation" in navigator) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          const { latitude, longitude } = position.coords;
          handleLocationClick(latitude, longitude);
        },
        (error) => {
          console.error("Error getting location:", error);
          alert("No se pudo obtener tu ubicación. Por favor, haz clic en el mapa.");
        }
      );
    } else {
      alert("Tu navegador no soporta geolocalización.");
    }
  };

  const handleConfirm = () => {
    if (selectedLocation && address) {
      onLocationSelect({
        lat: selectedLocation.lat,
        lng: selectedLocation.lng,
        address,
      });
    }
  };

  return (
    <Card className="overflow-hidden">
      <div className="p-4 bg-gradient-to-r from-green-50 to-emerald-50 border-b">
        <div className="flex items-center justify-between mb-2">
          <div className="flex items-center gap-2">
            <MapPin className="h-5 w-5 text-green-600" />
            <span className="font-semibold">Selecciona tu ubicación</span>
          </div>
          <Button
            variant="outline"
            size="sm"
            onClick={handleGetCurrentLocation}
            className="gap-2"
          >
            <Navigation className="h-4 w-4" />
            Usar mi ubicación
          </Button>
        </div>
        <p className="text-sm text-muted-foreground">
          Haz clic en el mapa para marcar la ubicación de tu chacra
        </p>
      </div>

      <div className="relative h-[400px]">
        <MapContainer
          center={defaultCenter}
          zoom={13}
          style={{ height: "100%", width: "100%" }}
          scrollWheelZoom={true}
        >
          <TileLayer
            attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
            url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
          />
          <LocationMarker onLocationSelect={handleLocationClick} />
        </MapContainer>
      </div>

      {selectedLocation && (
        <div className="p-4 bg-accent/50 border-t">
          <div className="mb-2">
            <span className="text-sm font-semibold">Ubicación seleccionada:</span>
          </div>
          {isLoadingAddress ? (
            <div className="text-sm text-muted-foreground">Cargando dirección...</div>
          ) : (
            <div className="text-sm mb-3">{address}</div>
          )}
          <Button
            onClick={handleConfirm}
            className="w-full bg-gradient-to-r from-green-600 to-emerald-600"
            disabled={!address}
          >
            Confirmar Ubicación
          </Button>
        </div>
      )}
    </Card>
  );
};
