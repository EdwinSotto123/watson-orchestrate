import { useState } from "react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { X } from "lucide-react";

interface AddKnowledgeFormProps {
  onSubmit: (data: any) => void;
  onCancel: () => void;
}

export const AddKnowledgeForm = ({ onSubmit, onCancel }: AddKnowledgeFormProps) => {
  const [formData, setFormData] = useState({
    title: "",
    category: "technique",
    description: "",
    dateAcquired: new Date().toISOString().split('T')[0],
    source: "",
  });

  const categories = [
    { value: "technique", label: "🔧 Técnica", description: "Método o práctica agrícola" },
    { value: "training", label: "📚 Capacitación", description: "Curso o taller recibido" },
    { value: "experience", label: "💡 Experiencia", description: "Aprendizaje práctico" },
    { value: "certification", label: "🏆 Certificación", description: "Título o certificado oficial" },
  ];

  const suggestedKnowledge = [
    { title: "Riego por goteo", category: "technique" },
    { title: "Compostaje orgánico", category: "technique" },
    { title: "Control biológico de plagas", category: "technique" },
    { title: "Rotación de cultivos", category: "technique" },
    { title: "Agricultura orgánica", category: "training" },
    { title: "Manejo integrado de plagas", category: "training" },
  ];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmit(formData);
  };

  return (
    <Card className="p-6 animate-fade-in">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h3 className="text-xl font-bold">Agregar Conocimiento</h3>
          <p className="text-sm text-muted-foreground">Registra tus técnicas, capacitaciones y experiencia</p>
        </div>
        <Button variant="ghost" size="icon" onClick={onCancel}>
          <X className="h-5 w-5" />
        </Button>
      </div>

      <form onSubmit={handleSubmit} className="space-y-4">
        {/* Category */}
        <div className="space-y-2">
          <Label>Tipo de Conocimiento *</Label>
          <div className="grid md:grid-cols-2 gap-3">
            {categories.map((cat) => (
              <button
                key={cat.value}
                type="button"
                onClick={() => setFormData({ ...formData, category: cat.value })}
                className={`p-4 rounded-lg border-2 transition-all text-left ${
                  formData.category === cat.value
                    ? "border-green-600 bg-green-50"
                    : "border-gray-200 hover:border-green-300"
                }`}
              >
                <div className="font-semibold mb-1">{cat.label}</div>
                <div className="text-xs text-muted-foreground">{cat.description}</div>
              </button>
            ))}
          </div>
        </div>

        {/* Title */}
        <div className="space-y-2">
          <Label htmlFor="title">Título o Nombre *</Label>
          <Input
            id="title"
            placeholder="Ej: Riego por goteo, Curso de agricultura orgánica..."
            value={formData.title}
            onChange={(e) => setFormData({ ...formData, title: e.target.value })}
            required
          />
          <div className="flex flex-wrap gap-2 mt-2">
            <span className="text-xs text-muted-foreground">Sugerencias:</span>
            {suggestedKnowledge.slice(0, 3).map((item, index) => (
              <Button
                key={index}
                type="button"
                variant="outline"
                size="sm"
                onClick={() => setFormData({ ...formData, title: item.title, category: item.category })}
                className="text-xs"
              >
                {item.title}
              </Button>
            ))}
          </div>
        </div>

        {/* Description */}
        <div className="space-y-2">
          <Label htmlFor="description">Descripción *</Label>
          <Textarea
            id="description"
            placeholder="Describe qué aprendiste, cómo lo aplicas, resultados obtenidos..."
            value={formData.description}
            onChange={(e) => setFormData({ ...formData, description: e.target.value })}
            rows={4}
            required
          />
          <p className="text-xs text-muted-foreground">
            Mientras más detalles proporciones, mejor podrá la IA ayudarte
          </p>
        </div>

        {/* Date and Source */}
        <div className="grid md:grid-cols-2 gap-4">
          <div className="space-y-2">
            <Label htmlFor="dateAcquired">Fecha de Adquisición *</Label>
            <Input
              id="dateAcquired"
              type="date"
              value={formData.dateAcquired}
              onChange={(e) => setFormData({ ...formData, dateAcquired: e.target.value })}
              required
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="source">Fuente (Opcional)</Label>
            <Input
              id="source"
              placeholder="Ej: INIA, SENASA, Universidad..."
              value={formData.source}
              onChange={(e) => setFormData({ ...formData, source: e.target.value })}
            />
          </div>
        </div>

        {/* Actions */}
        <div className="flex gap-3 pt-4">
          <Button
            type="submit"
            className="flex-1 bg-gradient-to-r from-blue-600 to-cyan-600"
          >
            Agregar Conocimiento
          </Button>
          <Button type="button" variant="outline" onClick={onCancel}>
            Cancelar
          </Button>
        </div>
      </form>
    </Card>
  );
};
