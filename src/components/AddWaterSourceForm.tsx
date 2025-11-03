import { useState } from "react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { X } from "lucide-react";

interface AddWaterSourceFormProps {
  onSubmit: (data: any) => void;
  onCancel: () => void;
}

export const AddWaterSourceForm = ({ onSubmit, onCancel }: AddWaterSourceFormProps) => {
  const [formData, setFormData] = useState({
    type: "",
    name: "",
    capacity: "",
    reliability: "permanent",
    quality: "good",
    notes: "",
  });

  const waterTypes = [
    { value: "river", label: "Río", icon: "🏞️", description: "Río o arroyo cercano" },
    { value: "well", label: "Pozo", icon: "🕳️", description: "Pozo de agua subterránea" },
    { value: "reservoir", label: "Reservorio", icon: "🏊", description: "Estanque o reservorio" },
    { value: "rain", label: "Lluvia", icon: "🌧️", description: "Captación de agua de lluvia" },
    { value: "irrigation-canal", label: "Canal de Riego", icon: "🚰", description: "Canal o acequia" },
    { value: "spring", label: "Manantial", icon: "💧", description: "Manantial natural" },
    { value: "other", label: "Otro", icon: "💦", description: "Otra fuente de agua" },
  ];

  const reliabilityOptions = [
    { value: "permanent", label: "Permanente", description: "Todo el año", color: "bg-green-100" },
    { value: "seasonal", label: "Estacional", description: "Solo en temporada", color: "bg-yellow-100" },
    { value: "occasional", label: "Ocasional", description: "Irregular", color: "bg-orange-100" },
  ];

  const qualityOptions = [
    { value: "excellent", label: "Excelente", icon: "⭐⭐⭐" },
    { value: "good", label: "Buena", icon: "⭐⭐" },
    { value: "fair", label: "Regular", icon: "⭐" },
    { value: "poor", label: "Pobre", icon: "⚠️" },
  ];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmit({
      ...formData,
      capacity: formData.capacity ? parseFloat(formData.capacity) : undefined,
    });
  };

  return (
    <Card className="p-6 animate-fade-in">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h3 className="text-xl font-bold">Agregar Fuente de Agua</h3>
          <p className="text-sm text-muted-foreground">Registra tus fuentes de agua disponibles</p>
        </div>
        <Button variant="ghost" size="icon" onClick={onCancel}>
          <X className="h-5 w-5" />
        </Button>
      </div>

      <form onSubmit={handleSubmit} className="space-y-5">
        {/* Water Type Selection */}
        <div className="space-y-3">
          <Label>Tipo de Fuente de Agua *</Label>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3">
            {waterTypes.map((type) => (
              <button
                key={type.value}
                type="button"
                onClick={() => setFormData({ ...formData, type: type.value })}
                className={`p-4 rounded-lg border-2 transition-all text-center ${
                  formData.type === type.value
                    ? "border-cyan-600 bg-cyan-50 shadow-md"
                    : "border-gray-200 hover:border-cyan-300 hover:bg-cyan-50/50"
                }`}
              >
                <div className="text-3xl mb-2">{type.icon}</div>
                <div className="font-semibold text-sm mb-1">{type.label}</div>
                <div className="text-xs text-muted-foreground">{type.description}</div>
              </button>
            ))}
          </div>
        </div>

        {/* Name */}
        <div className="space-y-2">
          <Label htmlFor="name">Nombre o Ubicación *</Label>
          <Input
            id="name"
            placeholder="Ej: Río Mantaro, Pozo Norte, Reservorio Principal..."
            value={formData.name}
            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
            required
          />
        </div>

        {/* Capacity */}
        <div className="space-y-2">
          <Label htmlFor="capacity">Capacidad (litros o m³)</Label>
          <Input
            id="capacity"
            type="number"
            placeholder="Ej: 5000"
            value={formData.capacity}
            onChange={(e) => setFormData({ ...formData, capacity: e.target.value })}
          />
          <p className="text-xs text-muted-foreground">
            Opcional: capacidad estimada o caudal disponible
          </p>
        </div>

        {/* Reliability */}
        <div className="space-y-3">
          <Label>Confiabilidad *</Label>
          <div className="grid md:grid-cols-3 gap-3">
            {reliabilityOptions.map((option) => (
              <button
                key={option.value}
                type="button"
                onClick={() => setFormData({ ...formData, reliability: option.value })}
                className={`p-4 rounded-lg border-2 transition-all ${
                  formData.reliability === option.value
                    ? "border-cyan-600 bg-cyan-50"
                    : "border-gray-200 hover:border-cyan-300"
                } ${option.color}`}
              >
                <div className="font-semibold text-sm mb-1">{option.label}</div>
                <div className="text-xs text-muted-foreground">{option.description}</div>
              </button>
            ))}
          </div>
        </div>

        {/* Quality */}
        <div className="space-y-3">
          <Label>Calidad del Agua *</Label>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
            {qualityOptions.map((option) => (
              <button
                key={option.value}
                type="button"
                onClick={() => setFormData({ ...formData, quality: option.value })}
                className={`p-3 rounded-lg border-2 transition-all text-center ${
                  formData.quality === option.value
                    ? "border-cyan-600 bg-cyan-50"
                    : "border-gray-200 hover:border-cyan-300"
                }`}
              >
                <div className="text-lg mb-1">{option.icon}</div>
                <div className="font-semibold text-xs">{option.label}</div>
              </button>
            ))}
          </div>
        </div>

        {/* Notes */}
        <div className="space-y-2">
          <Label htmlFor="notes">Notas Adicionales</Label>
          <Textarea
            id="notes"
            placeholder="Ej: Requiere bomba, acceso difícil en invierno, compartida con vecinos..."
            value={formData.notes}
            onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
            rows={3}
          />
        </div>

        {/* Actions */}
        <div className="flex gap-3 pt-4">
          <Button
            type="submit"
            className="flex-1 bg-gradient-to-r from-cyan-600 to-blue-600"
            disabled={!formData.type || !formData.name}
          >
            Agregar Fuente de Agua
          </Button>
          <Button type="button" variant="outline" onClick={onCancel}>
            Cancelar
          </Button>
        </div>
      </form>
    </Card>
  );
};
