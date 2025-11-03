import { useState } from "react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Badge } from "@/components/ui/badge";
import { X, Camera, AlertTriangle, Bot } from "lucide-react";
import { useProblemAnalysis } from "@/hooks/useProblemAnalysis";

interface AddProblemFormProps {
  onSubmit: (data: any) => void;
  onCancel: () => void;
  crops?: any[];
}

export const AddProblemForm = ({ onSubmit, onCancel, crops = [] }: AddProblemFormProps) => {
  const [formData, setFormData] = useState({
    type: "",
    title: "",
    description: "",
    affectedCrop: "",
    severity: "medium",
    photos: [] as File[],
  });
  
  // Use the hook instead of manual state management
  const { analyze, isAnalyzing, progress, error } = useProblemAnalysis();

  const problemTypes = [
    { 
      value: "pest", 
      label: "Plagas", 
      icon: "🐛",
      description: "Insectos, gusanos, ácaros",
      needsPhoto: true
    },
    { 
      value: "disease", 
      label: "Enfermedades", 
      icon: "🦠",
      description: "Hongos, bacterias, virus",
      needsPhoto: true
    },
    { 
      value: "nutrient", 
      label: "Falta de Nutrientes", 
      icon: "🌿",
      description: "Hojas amarillas, crecimiento lento",
      needsPhoto: true
    },
    { 
      value: "drought", 
      label: "Sequía", 
      icon: "☀️",
      description: "Falta de agua",
      needsPhoto: false
    },
    { 
      value: "flood", 
      label: "Exceso de Agua", 
      icon: "💧",
      description: "Inundación, encharcamiento",
      needsPhoto: false
    },
    { 
      value: "other", 
      label: "Otro Problema", 
      icon: "❓",
      description: "Otro tipo de problema",
      needsPhoto: false
    },
  ];

  const severityLevels = [
    { value: "low", label: "Leve", color: "bg-blue-100 border-blue-300", icon: "ℹ️" },
    { value: "medium", label: "Moderado", color: "bg-yellow-100 border-yellow-300", icon: "⚠️" },
    { value: "high", label: "Grave", color: "bg-orange-100 border-orange-300", icon: "🔥" },
    { value: "critical", label: "Crítico", color: "bg-red-100 border-red-300", icon: "🚨" },
  ];

  const selectedProblemType = problemTypes.find(p => p.value === formData.type);

  const handlePhotoChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files) {
      const newPhotos = Array.from(e.target.files);
      setFormData({ ...formData, photos: [...formData.photos, ...newPhotos] });
    }
  };

  const removePhoto = (index: number) => {
    setFormData({
      ...formData,
      photos: formData.photos.filter((_, i) => i !== index)
    });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    let aiAnalysis = null;
    
    // Analyze with AI if there are photos
    if (formData.photos.length > 0) {
      // Call the analysis service
      aiAnalysis = await analyze({
        type: formData.type as 'pest' | 'disease' | 'nutrient' | 'drought' | 'flood' | 'other',
        title: formData.title,
        description: formData.description,
        affectedCrop: formData.affectedCrop,
        severity: formData.severity as 'low' | 'medium' | 'high' | 'critical',
        photos: formData.photos,
      });
      
      // Handle error if analysis failed
      if (error) {
        console.error('Error analyzing problem:', error);
        // You can show a toast notification here
        return;
      }
    }
    
    // Submit the form with AI analysis
    onSubmit({
      ...formData,
      dateReported: new Date().toISOString(),
      status: "open",
      aiAnalysis,
    });
  };

  return (
    <>
      {/* AI Analyzing Modal */}
      {isAnalyzing && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center">
          <Card className="p-8 max-w-md w-full mx-4 animate-fade-in">
            <div className="text-center">
              <div className="w-20 h-20 mx-auto mb-6 rounded-full bg-gradient-to-br from-purple-600 to-pink-600 flex items-center justify-center animate-pulse">
                <Bot className="h-10 w-10 text-white" />
              </div>
              
              <h3 className="text-2xl font-bold mb-2 bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">
                🤖 IA Analizando Foto
              </h3>
              
              <p className="text-muted-foreground mb-6">
                {analysisProgress < 30 && "Procesando imagen..."}
                {analysisProgress >= 30 && analysisProgress < 60 && "Identificando problema..."}
                {analysisProgress >= 60 && analysisProgress < 90 && "Buscando tratamientos..."}
                {analysisProgress >= 90 && "Generando recomendaciones..."}
              </p>
              
              {/* Progress Bar */}
              <div className="w-full h-3 bg-gray-200 rounded-full overflow-hidden mb-2">
                <div 
                  className="h-full bg-gradient-to-r from-purple-600 to-pink-600 transition-all duration-500 ease-out"
                  style={{ width: `${analysisProgress}%` }}
                />
              </div>
              
              <p className="text-sm font-semibold text-purple-600">
                {analysisProgress}%
              </p>
              
              {/* Animated dots */}
              <div className="flex justify-center gap-2 mt-6">
                <div className="w-2 h-2 bg-purple-600 rounded-full animate-bounce" style={{ animationDelay: '0ms' }}></div>
                <div className="w-2 h-2 bg-purple-600 rounded-full animate-bounce" style={{ animationDelay: '150ms' }}></div>
                <div className="w-2 h-2 bg-purple-600 rounded-full animate-bounce" style={{ animationDelay: '300ms' }}></div>
              </div>
            </div>
          </Card>
        </div>
      )}

      <Card className="p-6 animate-fade-in">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h3 className="text-xl font-bold flex items-center gap-2">
              <AlertTriangle className="h-6 w-6 text-red-600" />
              Reportar Problema
            </h3>
            <p className="text-sm text-muted-foreground">La IA analizará tu problema y te dará recomendaciones</p>
          </div>
          <Button variant="ghost" size="icon" onClick={onCancel}>
            <X className="h-5 w-5" />
          </Button>
        </div>

      <form onSubmit={handleSubmit} className="space-y-5">
        {/* Problem Type */}
        <div className="space-y-3">
          <Label>¿Qué tipo de problema tienes? *</Label>
          <div className="grid md:grid-cols-3 gap-3">
            {problemTypes.map((type) => (
              <button
                key={type.value}
                type="button"
                onClick={() => setFormData({ ...formData, type: type.value })}
                className={`p-4 rounded-lg border-2 transition-all text-left ${
                  formData.type === type.value
                    ? "border-red-600 bg-red-50 shadow-md"
                    : "border-gray-200 hover:border-red-300 hover:bg-red-50/50"
                }`}
              >
                <div className="text-3xl mb-2">{type.icon}</div>
                <div className="font-semibold text-sm mb-1">{type.label}</div>
                <div className="text-xs text-muted-foreground">{type.description}</div>
                {type.needsPhoto && (
                  <Badge variant="outline" className="mt-2 text-xs">
                    <Camera className="h-3 w-3 mr-1" />
                    Foto recomendada
                  </Badge>
                )}
              </button>
            ))}
          </div>
        </div>

        {formData.type && (
          <>
            {/* Title */}
            <div className="space-y-2">
              <Label htmlFor="title">Título del Problema *</Label>
              <Input
                id="title"
                placeholder="Ej: Gusanos en hojas de papa, Manchas amarillas en maíz..."
                value={formData.title}
                onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                required
              />
            </div>

            {/* Affected Crop */}
            {crops && crops.length > 0 && (
              <div className="space-y-2">
                <Label htmlFor="affectedCrop">Cultivo Afectado (opcional)</Label>
                <select
                  id="affectedCrop"
                  value={formData.affectedCrop}
                  onChange={(e) => setFormData({ ...formData, affectedCrop: e.target.value })}
                  className="w-full h-10 px-3 rounded-md border"
                >
                  <option value="">Selecciona un cultivo</option>
                  {crops.map((crop) => (
                    <option key={crop.id} value={crop.name}>
                      {crop.name} {crop.variety && `- ${crop.variety}`}
                    </option>
                  ))}
                </select>
              </div>
            )}

            {/* Description */}
            <div className="space-y-2">
              <Label htmlFor="description">Describe el Problema *</Label>
              <Textarea
                id="description"
                placeholder="Ej: Las hojas tienen agujeros pequeños, hay insectos verdes debajo de las hojas, empezó hace 3 días..."
                value={formData.description}
                onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                rows={4}
                required
              />
              <p className="text-xs text-muted-foreground">
                Mientras más detalles des, mejor podrá ayudarte la IA
              </p>
            </div>

            {/* Photos */}
            {selectedProblemType?.needsPhoto && (
              <div className="space-y-3">
                <Label>📸 Fotos del Problema {selectedProblemType.needsPhoto && "*"}</Label>
                <div className="border-2 border-dashed border-gray-300 rounded-lg p-6 text-center hover:border-red-400 transition-colors">
                  <input
                    id="problemPhotos"
                    type="file"
                    accept="image/*"
                    capture="environment"
                    multiple
                    onChange={handlePhotoChange}
                    className="hidden"
                  />
                  <label htmlFor="problemPhotos" className="cursor-pointer">
                    <div className="space-y-2">
                      <Camera className="h-12 w-12 mx-auto text-gray-400" />
                      <p className="text-sm font-semibold">Toca para tomar fotos</p>
                      <p className="text-xs text-muted-foreground">
                        Toma fotos claras del problema desde diferentes ángulos
                      </p>
                      <Button type="button" size="sm" variant="outline">
                        Seleccionar Fotos
                      </Button>
                    </div>
                  </label>
                </div>

                {formData.photos.length > 0 && (
                  <div className="grid grid-cols-3 gap-2">
                    {formData.photos.map((photo, index) => (
                      <div key={index} className="relative group">
                        <img
                          src={URL.createObjectURL(photo)}
                          alt={`Foto ${index + 1}`}
                          className="w-full h-24 object-cover rounded-lg"
                        />
                        <button
                          type="button"
                          onClick={() => removePhoto(index)}
                          className="absolute top-1 right-1 w-6 h-6 bg-red-600 text-white rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity"
                        >
                          ×
                        </button>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            )}

            {/* Severity */}
            <div className="space-y-3">
              <Label>Gravedad del Problema *</Label>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-2">
                {severityLevels.map((level) => (
                  <button
                    key={level.value}
                    type="button"
                    onClick={() => setFormData({ ...formData, severity: level.value })}
                    className={`p-3 rounded-lg border-2 transition-all ${
                      formData.severity === level.value
                        ? `${level.color} border-2`
                        : "border-gray-200 hover:bg-gray-50"
                    }`}
                  >
                    <div className="text-2xl mb-1">{level.icon}</div>
                    <div className="font-semibold text-xs">{level.label}</div>
                  </button>
                ))}
              </div>
            </div>

            {/* AI Info */}
            <div className="p-4 bg-purple-50 rounded-lg border-2 border-purple-200">
              <div className="flex items-start gap-3">
                <div className="text-2xl">🤖</div>
                <div className="flex-1 text-sm">
                  <p className="font-semibold text-purple-900 mb-1">La IA Analizará Tu Problema</p>
                  <p className="text-purple-800">
                    Nuestro asistente inteligente analizará las fotos y descripción para:
                  </p>
                  <ul className="mt-2 space-y-1 text-purple-800">
                    <li>• Identificar la plaga o enfermedad específica</li>
                    <li>• Recomendar tratamientos efectivos</li>
                    <li>• Sugerir productos disponibles en el marketplace</li>
                    <li>• Prevenir que se propague a otros cultivos</li>
                  </ul>
                </div>
              </div>
            </div>

            {/* Submit */}
            <div className="flex gap-3 pt-4">
              <Button
                type="submit"
                className="flex-1 bg-gradient-to-r from-red-600 to-orange-600 h-12"
                disabled={!formData.type || !formData.title || !formData.description || (selectedProblemType?.needsPhoto && formData.photos.length === 0)}
              >
                <AlertTriangle className="h-4 w-4 mr-2" />
                Reportar Problema
              </Button>
              <Button type="button" variant="outline" onClick={onCancel}>
                Cancelar
              </Button>
            </div>
          </>
        )}
      </form>
    </Card>
    </>
  );
};
