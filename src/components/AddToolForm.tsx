import { useState } from "react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { X } from "lucide-react";

interface AddToolFormProps {
  onSubmit: (data: any) => void;
  onCancel: () => void;
}

export const AddToolForm = ({ onSubmit, onCancel }: AddToolFormProps) => {
  const [formData, setFormData] = useState({
    name: "",
    type: "",
    brand: "",
    model: "",
    yearAcquired: "",
    condition: "good",
    notes: "",
  });

  const toolTypes = [
    { value: "tractor", label: "Tractor", icon: "🚜" },
    { value: "plow", label: "Arado", icon: "🔨" },
    { value: "sprayer", label: "Fumigadora", icon: "💨" },
    { value: "harvester", label: "Cosechadora", icon: "🌾" },
    { value: "irrigation", label: "Sistema de Riego", icon: "💧" },
    { value: "other", label: "Otro", icon: "🔧" },
  ];

  const conditions = [
    { value: "excellent", label: "Excelente", color: "bg-green-100" },
    { value: "good", label: "Buena", color: "bg-blue-100" },
    { value: "fair", label: "Regular", color: "bg-yellow-100" },
    { value: "poor", label: "Mala", color: "bg-red-100" },
  ];

  return (
    <Card className="p-6 animate-fade-in">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h3 className="text-xl font-bold">Agregar Herramienta</h3>
          <p className="text-sm text-muted-foreground">Registra tu maquinaria y herramientas</p>
        </div>
        <Button variant="ghost" size="icon" onClick={onCancel}>
          <X className="h-5 w-5" />
        </Button>
      </div>

      <form onSubmit={(e) => { e.preventDefault(); onSubmit(formData); }} className="space-y-4">
        <div className="space-y-2">
          <Label>Tipo de Herramienta *</Label>
          <div className="grid grid-cols-3 gap-2">
            {toolTypes.map((type) => (
              <button
                key={type.value}
                type="button"
                onClick={() => setFormData({ ...formData, type: type.value })}
                className={`p-3 rounded-lg border-2 transition-all ${
                  formData.type === type.value
                    ? "border-purple-600 bg-purple-50"
                    : "border-gray-200 hover:border-purple-300"
                }`}
              >
                <div className="text-2xl mb-1">{type.icon}</div>
                <div className="text-xs font-semibold">{type.label}</div>
              </button>
            ))}
          </div>
        </div>

        <div className="space-y-2">
          <Label htmlFor="name">Nombre *</Label>
          <Input
            id="name"
            placeholder="Ej: Tractor John Deere, Arado de disco..."
            value={formData.name}
            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
            required
          />
        </div>

        <div className="grid md:grid-cols-2 gap-4">
          <div className="space-y-2">
            <Label htmlFor="brand">Marca</Label>
            <Input
              id="brand"
              placeholder="Ej: John Deere, Massey Ferguson..."
              value={formData.brand}
              onChange={(e) => setFormData({ ...formData, brand: e.target.value })}
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="model">Modelo</Label>
            <Input
              id="model"
              placeholder="Ej: 5075E"
              value={formData.model}
              onChange={(e) => setFormData({ ...formData, model: e.target.value })}
            />
          </div>
        </div>

        <div className="space-y-2">
          <Label htmlFor="yearAcquired">Año de Adquisición</Label>
          <Input
            id="yearAcquired"
            type="number"
            placeholder="Ej: 2020"
            value={formData.yearAcquired}
            onChange={(e) => setFormData({ ...formData, yearAcquired: e.target.value })}
          />
        </div>

        <div className="space-y-2">
          <Label>Condición *</Label>
          <div className="grid grid-cols-4 gap-2">
            {conditions.map((cond) => (
              <button
                key={cond.value}
                type="button"
                onClick={() => setFormData({ ...formData, condition: cond.value })}
                className={`p-3 rounded-lg border-2 transition-all text-xs font-semibold ${
                  formData.condition === cond.value
                    ? "border-purple-600"
                    : "border-gray-200"
                } ${cond.color}`}
              >
                {cond.label}
              </button>
            ))}
          </div>
        </div>

        <div className="space-y-2">
          <Label htmlFor="notes">Notas</Label>
          <Textarea
            id="notes"
            placeholder="Mantenimiento, reparaciones necesarias..."
            value={formData.notes}
            onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
            rows={2}
          />
        </div>

        <div className="flex gap-3 pt-4">
          <Button
            type="submit"
            className="flex-1 bg-gradient-to-r from-purple-600 to-pink-600"
            disabled={!formData.type || !formData.name}
          >
            Agregar Herramienta
          </Button>
          <Button type="button" variant="outline" onClick={onCancel}>
            Cancelar
          </Button>
        </div>
      </form>
    </Card>
  );
};
