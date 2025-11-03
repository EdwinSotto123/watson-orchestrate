import { useState } from "react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { X } from "lucide-react";

interface AddCropFormProps {
  onSubmit: (data: any) => void;
  onCancel: () => void;
}

export const AddCropForm = ({ onSubmit, onCancel }: AddCropFormProps) => {
  const [formData, setFormData] = useState({
    name: "",
    variety: "",
    area: "",
    plantingDate: "",
    harvestDate: "",
    stage: "planning",
    notes: "",
  });

  const cropStages = [
    { value: "planning", label: "🗓️ Planificando", color: "bg-gray-100" },
    { value: "planted", label: "🌱 Sembrado", color: "bg-green-100" },
    { value: "growing", label: "🌿 Creciendo", color: "bg-emerald-100" },
    { value: "flowering", label: "🌸 Floreciendo", color: "bg-pink-100" },
    { value: "harvesting", label: "🚜 Cosechando", color: "bg-amber-100" },
    { value: "harvested", label: "✅ Cosechado", color: "bg-blue-100" },
  ];

  const commonCrops = [
    "Papa", "Maíz", "Trigo", "Quinua", "Arroz", "Cebada",
    "Tomate", "Cebolla", "Zanahoria", "Lechuga", "Ají", "Frijol"
  ];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmit({
      ...formData,
      area: parseFloat(formData.area),
    });
  };

  return (
    <Card className="p-6 animate-fade-in">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h3 className="text-xl font-bold">Agregar Nuevo Cultivo</h3>
          <p className="text-sm text-muted-foreground">Registra un cultivo en tu chacra</p>
        </div>
        <Button variant="ghost" size="icon" onClick={onCancel}>
          <X className="h-5 w-5" />
        </Button>
      </div>

      <form onSubmit={handleSubmit} className="space-y-4">
        {/* Cultivo Name */}
        <div className="space-y-2">
          <Label htmlFor="name">¿Qué vas a cultivar? *</Label>
          <Input
            id="name"
            placeholder="Ej: Papa, Maíz, Quinua..."
            value={formData.name}
            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
            required
          />
          <div className="flex flex-wrap gap-2 mt-2">
            {commonCrops.map((crop) => (
              <Button
                key={crop}
                type="button"
                variant="outline"
                size="sm"
                onClick={() => setFormData({ ...formData, name: crop })}
                className="text-xs"
              >
                {crop}
              </Button>
            ))}
          </div>
        </div>

        {/* Variety */}
        <div className="space-y-2">
          <Label htmlFor="variety">Variedad</Label>
          <Input
            id="variety"
            placeholder="Ej: Canchán, Yungay, Perricholi..."
            value={formData.variety}
            onChange={(e) => setFormData({ ...formData, variety: e.target.value })}
          />
          <p className="text-xs text-muted-foreground">Opcional: especifica la variedad si la conoces</p>
        </div>

        {/* Area */}
        <div className="space-y-2">
          <Label htmlFor="area">Área (hectáreas) *</Label>
          <Input
            id="area"
            type="number"
            step="0.1"
            placeholder="Ej: 2.5"
            value={formData.area}
            onChange={(e) => setFormData({ ...formData, area: e.target.value })}
            required
          />
        </div>

        {/* Dates */}
        <div className="grid md:grid-cols-2 gap-4">
          <div className="space-y-2">
            <Label htmlFor="plantingDate">Fecha de Siembra *</Label>
            <Input
              id="plantingDate"
              type="date"
              value={formData.plantingDate}
              onChange={(e) => setFormData({ ...formData, plantingDate: e.target.value })}
              required
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="harvestDate">Fecha Estimada de Cosecha</Label>
            <Input
              id="harvestDate"
              type="date"
              value={formData.harvestDate}
              onChange={(e) => setFormData({ ...formData, harvestDate: e.target.value })}
            />
          </div>
        </div>

        {/* Stage */}
        <div className="space-y-2">
          <Label>Etapa Actual *</Label>
          <div className="grid grid-cols-2 md:grid-cols-3 gap-2">
            {cropStages.map((stage) => (
              <button
                key={stage.value}
                type="button"
                onClick={() => setFormData({ ...formData, stage: stage.value })}
                className={`p-3 rounded-lg border-2 transition-all text-sm font-medium ${
                  formData.stage === stage.value
                    ? "border-green-600 bg-green-50"
                    : "border-gray-200 hover:border-green-300"
                } ${stage.color}`}
              >
                {stage.label}
              </button>
            ))}
          </div>
        </div>

        {/* Notes */}
        <div className="space-y-2">
          <Label htmlFor="notes">Notas Adicionales</Label>
          <Textarea
            id="notes"
            placeholder="Ej: Suelo arcilloso, riego por goteo, fertilización orgánica..."
            value={formData.notes}
            onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
            rows={3}
          />
        </div>

        {/* Actions */}
        <div className="flex gap-3 pt-4">
          <Button
            type="submit"
            className="flex-1 bg-gradient-to-r from-green-600 to-emerald-600"
          >
            Agregar Cultivo
          </Button>
          <Button type="button" variant="outline" onClick={onCancel}>
            Cancelar
          </Button>
        </div>
      </form>
    </Card>
  );
};
