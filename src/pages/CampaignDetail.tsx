import { useParams, useNavigate } from "react-router-dom";
import { ArrowLeft, MapPin, Clock, Users, Shield, Share2, Minus, Plus, CheckCircle2, TrendingUp, Sparkles, Vote, Package, Info, Calendar, MessageSquare, Send, ThumbsUp, User, CheckCircle, Circle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { Card } from "@/components/ui/card";
import { useState } from "react";
import { toast } from "sonner";
import { Textarea } from "@/components/ui/textarea";
import { useApp } from "@/context/AppContext";
import QRCode from "@/components/QRCode";

const CampaignDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { campaigns, userCampaigns, joinCampaign, voteLocation, voteProvider } = useApp();
  const [quantity, setQuantity] = useState(2);
  const [newComment, setNewComment] = useState("");

  // Encontrar la campaña actual
  const campaign = campaigns.find(c => c.id === id);
  
  if (!campaign) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-2xl font-bold mb-2">Campaña no encontrada</h2>
          <Button onClick={() => navigate("/dashboard")}>Volver al Dashboard</Button>
        </div>
      </div>
    );
  }

  const isParticipating = userCampaigns.includes(campaign.id);

  const progress = (campaign.current / campaign.total) * 100;
  const savings = Math.round(((campaign.priceRetail - campaign.priceTarget) / campaign.priceRetail) * 100);
  const subtotal = campaign.priceTarget * quantity;
  const fee = subtotal * 0.015;
  const total = subtotal + fee;

  const handleJoin = () => {
    if (!campaign) return;
    joinCampaign(campaign.id, quantity);
  };

  return (
    <div className="min-h-screen bg-gradient-subtle">
      {/* Header */}
      <header className="bg-card border-b sticky top-0 z-50 shadow-sm">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <Button
              variant="ghost"
              onClick={() => navigate(-1)}
              className="gap-2"
            >
              <ArrowLeft className="h-4 w-4" />
              Volver
            </Button>
            <h1 className="text-xl font-bold text-primary">Colectiva</h1>
            <Button variant="ghost" size="icon">
              <Share2 className="h-5 w-5" />
            </Button>
          </div>
        </div>
      </header>

      <div className="container mx-auto px-4 py-8">
        {/* Status Banner - Votación Centro de Acopio */}
        {campaign.status === "voting-location" && (
          <Card className="p-6 mb-6 bg-gradient-to-r from-blue-500 to-cyan-500 text-white animate-fade-in">
            <div className="flex items-center gap-4">
              <div className="w-16 h-16 bg-white/20 rounded-2xl flex items-center justify-center backdrop-blur-sm">
                <MapPin className="h-8 w-8" />
              </div>
              <div className="flex-1">
                <h3 className="text-2xl font-bold mb-1">¡Meta alcanzada! Fase 1: Centro de Acopio 📍</h3>
                <p className="text-white/90">Vota por el centro de acopio más conveniente para retirar tu pedido.</p>
              </div>
              <Button
                size="lg"
                className="bg-white text-blue-600 hover:bg-white/90 font-bold"
                onClick={() => document.getElementById('voting-section')?.scrollIntoView({ behavior: 'smooth' })}
              >
                Ir a votar
              </Button>
            </div>
          </Card>
        )}

        {/* Status Banner - Votación Proveedor */}
        {campaign.status === "voting-provider" && (
          <Card className="p-6 mb-6 bg-gradient-to-r from-purple-500 to-pink-500 text-white animate-fade-in">
            <div className="flex items-center gap-4">
              <div className="w-16 h-16 bg-white/20 rounded-2xl flex items-center justify-center backdrop-blur-sm">
                <Vote className="h-8 w-8" />
              </div>
              <div className="flex-1">
                <h3 className="text-2xl font-bold mb-1">Fase 2: Escoger Proveedor 🗳️</h3>
                <p className="text-white/90">Centro seleccionado ✓ Ahora vota por el proveedor con mejor precio y calidad.</p>
              </div>
              <Button
                size="lg"
                className="bg-white text-purple-600 hover:bg-white/90 font-bold"
                onClick={() => document.getElementById('voting-section')?.scrollIntoView({ behavior: 'smooth' })}
              >
                Ir a votar
              </Button>
            </div>
          </Card>
        )}

        {campaign.status === "delivery" && (
          <Card className="p-6 mb-6 bg-gradient-to-r from-emerald-500 to-teal-500 text-white animate-fade-in">
            <div className="flex items-center gap-4">
              <div className="w-16 h-16 bg-white/20 rounded-2xl flex items-center justify-center backdrop-blur-sm">
                <Package className="h-8 w-8" />
              </div>
              <div className="flex-1">
                <h3 className="text-2xl font-bold mb-1">¡Listo para retirar! 📦</h3>
                <p className="text-white/90">Tu pedido está en el centro de acopio esperándote.</p>
              </div>
              <Button
                size="lg"
                className="bg-white text-emerald-600 hover:bg-white/90 font-bold"
                onClick={() => document.getElementById('delivery-section')?.scrollIntoView({ behavior: 'smooth' })}
              >
                Ver detalles
              </Button>
            </div>
          </Card>
        )}

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-6">
            {/* Image & Title */}
            <Card className="overflow-hidden animate-fade-in">
              <div className="relative h-80">
                <img
                  src={campaign.imageUrl}
                  alt={campaign.product}
                  className="w-full h-full object-cover"
                />
                <div className="absolute top-4 left-4 flex gap-2">
                  {campaign.status === "active" && (
                    <Badge className="bg-blue-500 text-white text-base px-4 py-2">
                    Activa
                  </Badge>
                  )}
                  {campaign.status === "voting-location" && (
                    <Badge className="bg-blue-500 text-white text-base px-4 py-2">
                      📍 Votación Fase 1
                    </Badge>
                  )}
                  {campaign.status === "voting-provider" && (
                    <Badge className="bg-purple-500 text-white text-base px-4 py-2">
                      🗳️ Votación Fase 2
                    </Badge>
                  )}
                  {campaign.status === "delivery" && (
                    <Badge className="bg-emerald-500 text-white text-base px-4 py-2">
                      📦 Lista para retirar
                    </Badge>
                  )}
                  {campaign.status === "completed" && (
                    <Badge className="bg-gray-500 text-white text-base px-4 py-2">
                      ✅ Completada
                    </Badge>
                  )}
                </div>
              </div>
              <div className="p-6">
                <div className="flex items-center justify-between mb-2">
                  <div className="flex items-center gap-2 text-sm text-muted-foreground">
                    <div className="w-8 h-8 rounded-full bg-gradient-to-br from-purple-500 to-pink-500 flex items-center justify-center text-white font-bold text-xs">
                      {campaign.createdBy.split(" ").map(n => n[0]).join("")}
                    </div>
                  <span>Iniciado por {campaign.createdBy}</span>
                  </div>
                  {isParticipating && (
                    <Badge className="bg-emerald-500 text-white">
                      <CheckCircle2 className="h-3 w-3 mr-1" />
                      Ya participas
                    </Badge>
                  )}
                </div>
                <h1 className="text-3xl font-bold mb-4">{campaign.product}</h1>
                <p className="text-muted-foreground">{campaign.description}</p>
              </div>
            </Card>

            {/* Progress */}
            <Card className="p-6 animate-slide-up">
              <div className="space-y-4">
                <Progress value={progress} className="h-3" />
                <div className="flex justify-between items-center">
                  <div>
                    <div className="text-2xl font-bold">
                      {campaign.current}/{campaign.total} sacos
                    </div>
                    <div className="text-sm text-muted-foreground">
                      S/{(campaign.current * campaign.priceTarget).toLocaleString()} de S/{(campaign.total * campaign.priceTarget).toLocaleString()}
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="flex items-center gap-2 text-error font-semibold">
                      <Clock className="h-5 w-5" />
                      {campaign.daysLeft}d {campaign.hoursLeft}h
                    </div>
                    <div className="text-sm text-muted-foreground">restantes</div>
                  </div>
                </div>
              </div>
            </Card>

            {/* Participants */}
            <Card className="p-6">
              <div className="flex items-center justify-between mb-4">
                <h3 className="font-bold flex items-center gap-2">
                <Users className="h-5 w-5" />
                {campaign.participants} bodegueros participando
              </h3>
                {campaign.status === "active" && (
                  <Badge variant="outline" className="text-xs">
                    {campaign.minParticipants} mín • {campaign.maxParticipants} máx
                  </Badge>
                )}
              </div>
              <div className="flex items-center gap-2 flex-wrap">
                {[...Array(Math.min(12, campaign.participants))].map((_, i) => (
                  <div
                    key={i}
                    className="w-10 h-10 rounded-full bg-gradient-to-br from-blue-400 to-cyan-400 flex items-center justify-center font-bold text-white text-sm shadow-md"
                    title={`Bodeguero ${String.fromCharCode(65 + i)}`}
                  >
                    {String.fromCharCode(65 + i)}
                  </div>
                ))}
                {campaign.participants > 12 && (
                  <div className="text-sm text-muted-foreground font-medium">
                    +{campaign.participants - 12} más
                  </div>
                )}
              </div>
              {campaign.status === "active" && campaign.current < campaign.minParticipants && (
                <div className="mt-4 p-3 bg-orange-50 rounded-lg border border-orange-200">
                  <div className="text-sm text-orange-700">
                    Faltan <span className="font-bold">{campaign.minParticipants - campaign.current} participantes más</span> para alcanzar el mínimo
                  </div>
                </div>
              )}
            </Card>

            {/* Price Comparison */}
            <Card className="p-6">
              <h3 className="font-bold mb-4">Comparativa de Precios</h3>
              <div className="space-y-4">
                <div className="flex justify-between items-center">
                  <span className="text-muted-foreground">Precio retail:</span>
                  <span className="text-xl line-through text-muted-foreground">
                    S/{campaign.priceRetail}
                  </span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="font-semibold">Precio esta campaña:</span>
                  <span className="text-3xl font-bold text-primary">
                    S/{campaign.priceTarget}
                  </span>
                </div>
                <div className="pt-4 border-t">
                  <Badge variant="success" className="text-lg px-4 py-2">
                    Ahorro: {savings}% (S/{campaign.priceRetail - campaign.priceTarget} por saco)
                  </Badge>
                </div>
              </div>
            </Card>

            {/* Voting Section FASE 1 - Centro de Acopio */}
            {campaign.status === "voting-location" && (
              <Card id="voting-section" className="p-8 border-4 border-blue-200 shadow-2xl">
                <div className="text-center mb-6">
                  <div className="inline-flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-blue-500 to-cyan-500 text-white rounded-full text-sm font-semibold mb-4">
                    <MapPin className="h-4 w-4" />
                    Votación DAO Fase 1
                  </div>
                  <h2 className="text-3xl font-bold mb-2">Vota por el Centro de Acopio</h2>
                  <p className="text-muted-foreground text-lg">
                    Tu poder de voto: <span className="font-bold text-blue-600">{campaign.myVotingPower} votos</span> (basado en tus {campaign.myVotingPower} sacos)
                  </p>
                </div>

                <div className="space-y-4">
                  {[
                    {
                      name: "Almacén Pedro",
                      coordinator: "Pedro Martínez",
                      rating: 4.9,
                      location: "Jr. Las Flores 456, San Juan de Lurigancho",
                      votes: 35,
                      distance: "1.2km",
                      capacity: "200 sacos",
                      schedule: "Lun-Vie 9am-6pm"
                    },
                    {
                      name: "Centro Rosa",
                      coordinator: "Rosa Paredes",
                      rating: 4.7,
                      location: "Av. Central 789, San Juan de Lurigancho",
                      votes: 12,
                      distance: "2.8km",
                      capacity: "150 sacos",
                      schedule: "Lun-Sáb 8am-5pm"
                    },
                    {
                      name: "Depósito Carlos",
                      coordinator: "Carlos Mendoza",
                      rating: 4.8,
                      location: "Jr. Los Pinos 234, San Juan de Lurigancho",
                      votes: 3,
                      distance: "3.5km",
                      capacity: "180 sacos",
                      schedule: "Lun-Vie 10am-7pm"
                    }
                  ].map((location, idx) => (
                    <Card key={idx} className={`p-6 cursor-pointer hover-lift transition-all ${
                      idx === 0 ? "ring-4 ring-blue-400 bg-blue-50" : "hover:ring-2 hover:ring-blue-200"
                    }`}>
                      <div className="flex items-start justify-between mb-4">
                        <div className="flex items-center gap-4">
                          <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-blue-500 to-cyan-500 flex items-center justify-center text-white font-bold text-2xl shadow-lg">
                            📍
                          </div>
                          <div>
                            <h3 className="font-bold text-xl">{location.name}</h3>
                            <div className="flex items-center gap-3 text-sm text-muted-foreground mt-1">
                              <span>⭐ {location.rating}/5.0</span>
                              <span>📍 {location.distance}</span>
                              <span>📦 Capacidad: {location.capacity}</span>
                            </div>
                          </div>
                        </div>
                      </div>

              <div className="space-y-3">
                        <div className="grid grid-cols-2 gap-3">
                          <div>
                            <div className="text-sm font-medium mb-1 flex items-center gap-2">
                              <MapPin className="h-4 w-4 text-gray-500" />
                              Dirección
                            </div>
                            <div className="text-sm text-muted-foreground">{location.location}</div>
                          </div>
                          <div>
                            <div className="text-sm font-medium mb-1 flex items-center gap-2">
                              <Clock className="h-4 w-4 text-gray-500" />
                              Horario
                            </div>
                            <div className="text-sm text-muted-foreground">{location.schedule}</div>
                          </div>
                        </div>
                        
                        <div>
                          <div className="text-sm font-medium mb-1 flex items-center gap-2">
                            <Users className="h-4 w-4 text-gray-500" />
                            Coordinador
                          </div>
                          <div className="text-sm text-muted-foreground">{location.coordinator}</div>
                        </div>

                        <div className="flex items-center justify-between pt-3 border-t">
                          <div>
                            <div className="text-sm text-muted-foreground mb-1">Votos actuales</div>
                            <div className="flex items-center gap-2">
                              <Progress value={(location.votes / 50) * 100} className="h-2 w-32" />
                              <span className="font-bold text-blue-600">{location.votes} votos</span>
                            </div>
                          </div>
                          <Button
                            size="lg"
                            className={`${
                              idx === 0
                                ? "bg-gradient-to-r from-blue-500 to-cyan-500 text-white"
                                : "bg-gray-100 text-gray-700 hover:bg-gray-200"
                            }`}
                            onClick={() => {
                              if (campaign.userVotedLocation) return;
                              voteLocation(campaign.id, location.name);
                            }}
                            disabled={campaign.userVotedLocation}
                          >
                            {idx === 0 ? <CheckCircle2 className="h-4 w-4 mr-2" /> : null}
                            {idx === 0 ? "Votado" : "Votar"}
                          </Button>
                        </div>
                      </div>
                    </Card>
                  ))}
                </div>

                <div className="mt-6 p-4 bg-blue-50 rounded-xl border border-blue-200">
                  <div className="flex items-start gap-3">
                    <Info className="h-5 w-5 text-blue-600 flex-shrink-0 mt-0.5" />
                    <div className="text-sm text-blue-900">
                      <p className="font-semibold mb-1">¿Cómo funciona la votación?</p>
                      <ul className="space-y-1 text-blue-800">
                        <li>• Cada saco que compraste = 1 voto</li>
                        <li>• La opción con más votos gana</li>
                        <li>• Tienes 24 horas para votar</li>
                        <li>• Después pasaremos a la FASE 2: Votación de proveedor</li>
                      </ul>
                    </div>
                  </div>
                </div>
              </Card>
            )}

            {/* Voting Section FASE 2 - Proveedor */}
            {campaign.status === "voting-provider" && (
              <Card id="voting-section" className="p-8 border-4 border-purple-200 shadow-2xl">
                {/* Centro ya seleccionado */}
                <div className="mb-6 p-4 bg-gradient-to-r from-emerald-50 to-teal-50 rounded-2xl border-2 border-emerald-200">
                <div className="flex items-center gap-3">
                    <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-emerald-500 to-teal-500 flex items-center justify-center text-white font-bold text-xl shadow-lg">
                      ✓
                    </div>
                    <div>
                      <div className="text-sm text-emerald-700 font-medium">Centro de acopio seleccionado:</div>
                      <div className="font-bold text-lg text-emerald-900">{campaign.selectedLocation}</div>
                    </div>
                  </div>
                </div>

                <div className="text-center mb-6">
                  <div className="inline-flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-purple-500 to-pink-500 text-white rounded-full text-sm font-semibold mb-4">
                    <Vote className="h-4 w-4" />
                    Votación DAO Fase 2
                  </div>
                  <h2 className="text-3xl font-bold mb-2">Vota por el Proveedor</h2>
                  <p className="text-muted-foreground text-lg">
                    Tu poder de voto: <span className="font-bold text-purple-600">{campaign.myVotingPower} votos</span> (basado en tus {campaign.myVotingPower} sacos)
                  </p>
                </div>

                <div className="space-y-4">
                  {[
                    {
                      name: "Juan Distribuidora S.A.",
                      price: 80,
                      rating: 4.9,
                      deliveries: 245,
                      votes: 35,
                      description: "Proveedor certificado, 5 años en el mercado"
                    },
                    {
                      name: "Rosa Mayorista",
                      price: 82,
                      rating: 4.7,
                      deliveries: 178,
                      votes: 12,
                      description: "Calidad garantizada, delivery puntual"
                    },
                    {
                      name: "Carlos Importaciones",
                      price: 83,
                      rating: 4.8,
                      deliveries: 198,
                      votes: 3,
                      description: "Importación directa, mejores precios"
                    }
                  ].map((provider, idx) => (
                    <Card key={idx} className={`p-6 cursor-pointer hover-lift transition-all ${
                      idx === 0 ? "ring-4 ring-purple-400 bg-purple-50" : "hover:ring-2 hover:ring-purple-200"
                    }`}>
                      <div className="flex items-start justify-between mb-4">
                        <div className="flex items-center gap-4">
                          <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-purple-500 to-pink-500 flex items-center justify-center text-white font-bold text-2xl shadow-lg">
                            {provider.name[0]}
                          </div>
                          <div>
                            <h3 className="font-bold text-xl">{provider.name}</h3>
                            <div className="flex items-center gap-3 text-sm text-muted-foreground mt-1">
                              <span>⭐ {provider.rating}/5.0</span>
                              <span>📦 {provider.deliveries} entregas</span>
                            </div>
                            <p className="text-sm text-muted-foreground mt-1">{provider.description}</p>
                          </div>
                        </div>
                        <div className="text-right">
                          <div className="text-3xl font-bold text-emerald-600">S/{provider.price}</div>
                          <div className="text-xs text-muted-foreground">por saco</div>
                        </div>
                      </div>

                      <div className="flex items-center justify-between pt-3 border-t">
                  <div>
                          <div className="text-sm text-muted-foreground mb-1">Votos actuales</div>
                          <div className="flex items-center gap-2">
                            <Progress value={(provider.votes / 50) * 100} className="h-2 w-32" />
                            <span className="font-bold text-purple-600">{provider.votes} votos</span>
                          </div>
                        </div>
                        <Button
                          size="lg"
                          className={`${
                            idx === 0
                              ? "bg-gradient-to-r from-purple-500 to-pink-500 text-white"
                              : "bg-gray-100 text-gray-700 hover:bg-gray-200"
                          }`}
                          onClick={() => {
                            if (campaign.userVotedProvider) return;
                            voteProvider(campaign.id, provider.name);
                          }}
                          disabled={campaign.userVotedProvider}
                        >
                          {idx === 0 ? <CheckCircle2 className="h-4 w-4 mr-2" /> : null}
                          {idx === 0 ? "Votado" : "Votar"}
                        </Button>
                      </div>
                    </Card>
                  ))}
                </div>

                <div className="mt-6 p-4 bg-purple-50 rounded-xl border border-purple-200">
                  <div className="flex items-start gap-3">
                    <Info className="h-5 w-5 text-purple-600 flex-shrink-0 mt-0.5" />
                    <div className="text-sm text-purple-900">
                      <p className="font-semibold mb-1">Fase 2: Selección de Proveedor</p>
                      <ul className="space-y-1 text-purple-800">
                        <li>• La IA negoció con estos 3 proveedores</li>
                        <li>• Cada saco que compraste = 1 voto</li>
                        <li>• El proveedor con más votos será el ganador</li>
                        <li>• Después de esta votación, se realizará el pedido</li>
                      </ul>
                    </div>
                  </div>
                </div>
              </Card>
            )}

            {/* Delivery Section - Only when status is "delivery" */}
            {campaign.status === "delivery" && campaign.deliveryPoint && (
              <Card id="delivery-section" className="p-8 border-4 border-emerald-200 shadow-2xl">
                <div className="text-center mb-6">
                  <div className="inline-flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-emerald-500 to-teal-500 text-white rounded-full text-sm font-semibold mb-4">
                    <Package className="h-4 w-4" />
                    Listo para retirar
                  </div>
                  <h2 className="text-3xl font-bold mb-2">Tu pedido te espera</h2>
                  <p className="text-muted-foreground text-lg">
                    Retira tus {campaign.myVotingPower} sacos en el centro de acopio
                  </p>
                </div>

                <div className="space-y-6">
                  {/* Centro de acopio ganador */}
                  <div className="p-6 bg-gradient-to-r from-emerald-50 to-teal-50 rounded-2xl border-2 border-emerald-200">
                    <div className="flex items-center gap-4 mb-4">
                      <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-emerald-500 to-teal-500 flex items-center justify-center text-white font-bold text-2xl shadow-lg">
                        📍
                      </div>
                      <div>
                        <div className="font-bold text-xl">{campaign.deliveryPoint}</div>
                        <div className="text-sm text-muted-foreground">Coordinador: {campaign.deliveryCoordinator}</div>
                      </div>
                    </div>
                    <Button size="lg" variant="outline" className="w-full">
                      <MapPin className="h-5 w-5 mr-2" />
                      Ver en Google Maps
                    </Button>
                  </div>

                  {/* Código QR */}
                  <div className="p-6 bg-white rounded-2xl border-2 border-gray-200 text-center">
                    <h3 className="font-bold text-lg mb-4">Tu código QR de retiro</h3>
                    <div className="w-52 h-52 bg-white rounded-xl mx-auto mb-4 flex items-center justify-center p-2 border border-gray-200">
                      <QRCode 
                        value={`COLECTIVA-RETIRO:${campaign.id}:${campaign.myQuantity || 0}:${campaign.selectedLocation || 'N/A'}`} 
                        size={180}
                        className="rounded-lg"
                      />
                    </div>
                    <p className="text-sm text-muted-foreground mb-4">
                      Muestra este código al coordinador para retirar tu pedido
                    </p>
                    <div className="text-2xl font-mono font-bold text-purple-600">
                      #COL-{campaign.id}-{campaign.myQuantity}S
                    </div>
                  </div>

                  {/* Horarios */}
                  <div className="grid md:grid-cols-2 gap-4">
                    <div className="p-4 bg-blue-50 rounded-xl border border-blue-200">
                      <div className="flex items-center gap-2 mb-2">
                        <Calendar className="h-5 w-5 text-blue-600" />
                        <div className="font-bold">Horarios de retiro</div>
                      </div>
                      <div className="text-sm text-gray-700">
                        <p>Lunes a Viernes: 9am - 6pm</p>
                        <p>Sábados: 9am - 1pm</p>
                      </div>
                    </div>
                    <div className="p-4 bg-purple-50 rounded-xl border border-purple-200">
                      <div className="flex items-center gap-2 mb-2">
                        <Clock className="h-5 w-5 text-purple-600" />
                        <div className="font-bold">Plazo de retiro</div>
                      </div>
                      <div className="text-sm text-gray-700">
                        <p>Tienes 7 días para retirar</p>
                        <p>Hasta el 15 de noviembre</p>
                      </div>
                    </div>
                  </div>

                  <Button
                    size="lg"
                    className="w-full bg-gradient-to-r from-emerald-500 to-teal-500 text-white hover-scale"
                    onClick={() => {
                      toast.success("¡Pedido confirmado! ✅", {
                        description: "Gracias por confirmar el retiro de tu pedido"
                      });
                    }}
                  >
                    <CheckCircle2 className="h-5 w-5 mr-2" />
                    Confirmar que retiré mi pedido
                </Button>
              </div>
            </Card>
            )}

            {/* Delivery Point - Only active campaigns */}
            {campaign.status === "active" && (
              <Card className="p-6">
                <h3 className="font-bold mb-4 flex items-center gap-2">
                  <Info className="h-5 w-5" />
                  Sobre la entrega
                </h3>
                <div className="space-y-3 text-sm text-muted-foreground">
                  <p>• El centro de acopio se decidirá por votación DAO cuando se alcance la meta</p>
                  <p>• Tendrás múltiples opciones cerca de tu zona (max 3km)</p>
                  <p>• Cada saco que compres te da un voto en la decisión</p>
                </div>
              </Card>
            )}
          </div>

          {/* Sidebar */}
          <div className="lg:col-span-1">
            <Card className="p-6 sticky top-24 space-y-6 animate-fade-in">
              <div>
                <div className="text-sm text-muted-foreground mb-1">Precio por saco</div>
                <div className="text-4xl font-bold text-primary">S/{campaign.priceTarget}</div>
                <div className="text-sm text-muted-foreground mt-1">
                  vs retail: <span className="line-through">S/{campaign.priceRetail}</span>
                  <Badge variant="success" className="ml-2">
                    {savings}% ahorro
                  </Badge>
                </div>
              </div>

              <div>
                <label className="text-sm font-medium mb-2 block">Cantidad</label>
                <div className="flex items-center gap-3">
                  <Button
                    variant="outline"
                    size="icon"
                    onClick={() => setQuantity(Math.max(1, quantity - 1))}
                  >
                    <Minus className="h-4 w-4" />
                  </Button>
                  <div className="flex-1 text-center">
                    <div className="text-3xl font-bold">{quantity}</div>
                    <div className="text-xs text-muted-foreground">sacos</div>
                  </div>
                  <Button
                    variant="outline"
                    size="icon"
                    onClick={() => setQuantity(quantity + 1)}
                  >
                    <Plus className="h-4 w-4" />
                  </Button>
                </div>
              </div>

              <div className="space-y-2 pt-4 border-t">
                <div className="flex justify-between text-sm">
                  <span>Subtotal:</span>
                  <span>S/{subtotal.toFixed(2)}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span>Fee plataforma (1.5%):</span>
                  <span>S/{fee.toFixed(2)}</span>
                </div>
                <div className="flex justify-between font-bold text-lg pt-2 border-t">
                  <span>Total:</span>
                  <span>S/{total.toFixed(2)}</span>
                </div>
              </div>

              {campaign.status === "active" && !isParticipating && (
                <Button 
                  className="w-full h-12 text-lg hover-scale bg-gradient-to-r from-orange-500 to-pink-500 text-white"
                  onClick={handleJoin}
                >
                Unirme ahora
              </Button>
              )}
              
              {campaign.status === "active" && isParticipating && (
                <Button 
                  className="w-full h-12 text-lg bg-emerald-500 text-white cursor-not-allowed"
                  disabled
                >
                  <CheckCircle2 className="h-5 w-5 mr-2" />
                  Ya estás participando
                </Button>
              )}

              {campaign.status === "voting-location" && (
                <Button 
                  className="w-full h-12 text-lg hover-scale bg-gradient-to-r from-blue-500 to-cyan-500 text-white"
                  onClick={() => document.getElementById('voting-section')?.scrollIntoView({ behavior: 'smooth' })}
                >
                  <MapPin className="h-5 w-5 mr-2" />
                  Votar Centro de Acopio
                </Button>
              )}

              {campaign.status === "voting-provider" && (
                <Button 
                  className="w-full h-12 text-lg hover-scale bg-gradient-to-r from-purple-500 to-pink-500 text-white"
                  onClick={() => document.getElementById('voting-section')?.scrollIntoView({ behavior: 'smooth' })}
                >
                  <Vote className="h-5 w-5 mr-2" />
                  Votar Proveedor
                </Button>
              )}

              {campaign.status === "delivery" && (
                <Button 
                  className="w-full h-12 text-lg hover-scale bg-gradient-to-r from-emerald-500 to-teal-500 text-white"
                  onClick={() => document.getElementById('delivery-section')?.scrollIntoView({ behavior: 'smooth' })}
                >
                  <Package className="h-5 w-5 mr-2" />
                  Ver info de retiro
                </Button>
              )}

              {campaign.status === "completed" && (
                <Button 
                  className="w-full h-12 text-lg bg-gray-400 text-white cursor-not-allowed"
                  disabled
                >
                  <CheckCircle2 className="h-5 w-5 mr-2" />
                  Campaña completada
                </Button>
              )}

              <div className="space-y-2 text-sm text-muted-foreground">
                <div className="flex items-start gap-2">
                  <Shield className="h-4 w-4 flex-shrink-0 mt-0.5 text-primary" />
                  <span>Pago protegido por smart contract</span>
                </div>
                <div className="flex items-start gap-2">
                  <Shield className="h-4 w-4 flex-shrink-0 mt-0.5 text-primary" />
                  <span>Reembolso automático si no se alcanza la meta</span>
                </div>
                <div className="flex items-start gap-2">
                  <Shield className="h-4 w-4 flex-shrink-0 mt-0.5 text-primary" />
                  <span>Entrega garantizada en tu zona</span>
                </div>
              </div>

              <div className="pt-4 border-t text-center text-sm text-muted-foreground">
                🔒 287 campañas exitosas • ⭐ 4.9/5 satisfacción
              </div>
            </Card>
          </div>
        </div>

        {/* Timeline Section */}
        <Card className="p-8 mt-8 animate-fade-in">
          <h2 className="text-2xl font-bold mb-6 flex items-center gap-2">
            <Calendar className="h-6 w-6 text-primary" />
            Línea de Tiempo de la Campaña
          </h2>
          <div className="relative">
            {/* Vertical Line */}
            <div className="absolute left-6 top-0 bottom-0 w-0.5 bg-gradient-to-b from-blue-500 via-purple-500 to-emerald-500"></div>
            
            {/* Timeline Items */}
            <div className="space-y-8">
              {/* Step 1: Creación */}
              <div className="flex gap-4 relative">
                <div className={`w-12 h-12 rounded-full flex items-center justify-center z-10 ${
                  campaign.status === "active" || campaign.status === "voting-location" || campaign.status === "voting-provider" || campaign.status === "delivery" || campaign.status === "completed"
                    ? "bg-gradient-to-br from-blue-500 to-cyan-500 text-white shadow-lg"
                    : "bg-gray-200 text-gray-400"
                }`}>
                  <CheckCircle className="h-6 w-6" />
                </div>
                <div className="flex-1 pb-8">
                  <div className="bg-blue-50 rounded-xl p-4 border-2 border-blue-200">
                    <h3 className="font-bold text-lg mb-1">1. Campaña Creada</h3>
                    <p className="text-sm text-muted-foreground mb-2">Iniciado por {campaign.createdBy}</p>
                    <Badge className="bg-blue-500 text-white">Completado ✓</Badge>
                    <p className="text-xs text-muted-foreground mt-2">23 de octubre, 2024</p>
                  </div>
                </div>
              </div>

              {/* Step 2: Alcanzar meta */}
              <div className="flex gap-4 relative">
                <div className={`w-12 h-12 rounded-full flex items-center justify-center z-10 ${
                  campaign.status === "voting-location" || campaign.status === "voting-provider" || campaign.status === "delivery" || campaign.status === "completed"
                    ? "bg-gradient-to-br from-emerald-500 to-teal-500 text-white shadow-lg"
                    : campaign.status === "active"
                    ? "bg-blue-100 text-blue-600 border-4 border-blue-500 animate-pulse"
                    : "bg-gray-200 text-gray-400"
                }`}>
                  <Users className="h-6 w-6" />
                </div>
                <div className="flex-1 pb-8">
                  <div className={`rounded-xl p-4 border-2 ${
                    campaign.status === "voting-location" || campaign.status === "voting-provider" || campaign.status === "delivery" || campaign.status === "completed"
                      ? "bg-emerald-50 border-emerald-200"
                      : campaign.status === "active"
                      ? "bg-blue-50 border-blue-200 ring-2 ring-blue-400"
                      : "bg-gray-50 border-gray-200"
                  }`}>
                    <h3 className="font-bold text-lg mb-1">2. Meta Alcanzada (50 sacos)</h3>
                    <p className="text-sm text-muted-foreground mb-2">28 participantes se unieron</p>
                    {(campaign.status === "voting-location" || campaign.status === "voting-provider" || campaign.status === "delivery" || campaign.status === "completed") ? (
                      <>
                        <Badge className="bg-emerald-500 text-white">Completado ✓</Badge>
                        <p className="text-xs text-muted-foreground mt-2">26 de octubre, 2024</p>
                      </>
                    ) : campaign.status === "active" ? (
                      <>
                        <Badge className="bg-blue-500 text-white animate-pulse">En progreso... {campaign.current}/{campaign.total}</Badge>
                        <Progress value={(campaign.current / campaign.total) * 100} className="h-2 mt-2" />
                      </>
                    ) : (
                      <Badge className="bg-gray-400 text-white">Pendiente</Badge>
                    )}
                  </div>
                </div>
              </div>

              {/* Step 3: Votación Centro de Acopio */}
              <div className="flex gap-4 relative">
                <div className={`w-12 h-12 rounded-full flex items-center justify-center z-10 ${
                  campaign.status === "voting-provider" || campaign.status === "delivery" || campaign.status === "completed"
                    ? "bg-gradient-to-br from-blue-500 to-cyan-500 text-white shadow-lg"
                    : campaign.status === "voting-location"
                    ? "bg-purple-100 text-purple-600 border-4 border-purple-500 animate-pulse"
                    : "bg-gray-200 text-gray-400"
                }`}>
                  <MapPin className="h-6 w-6" />
                </div>
                <div className="flex-1 pb-8">
                  <div className={`rounded-xl p-4 border-2 ${
                    campaign.status === "voting-provider" || campaign.status === "delivery" || campaign.status === "completed"
                      ? "bg-blue-50 border-blue-200"
                      : campaign.status === "voting-location"
                      ? "bg-purple-50 border-purple-200 ring-2 ring-purple-400"
                      : "bg-gray-50 border-gray-200"
                  }`}>
                    <h3 className="font-bold text-lg mb-1">3. Votación: Centro de Acopio</h3>
                    <p className="text-sm text-muted-foreground mb-2">La comunidad decide dónde retirar</p>
                    {(campaign.status === "voting-provider" || campaign.status === "delivery" || campaign.status === "completed") ? (
                      <>
                        <Badge className="bg-blue-500 text-white">Completado ✓</Badge>
                        <p className="text-xs text-emerald-700 mt-2 font-medium">
                          🏆 Ganador: {campaign.selectedLocation || "Almacén Pedro"}
                        </p>
                        <p className="text-xs text-muted-foreground">27 de octubre, 2024</p>
                      </>
                    ) : campaign.status === "voting-location" ? (
                      <>
                        <Badge className="bg-purple-500 text-white animate-pulse">Votación activa 🗳️</Badge>
                        <Button 
                          size="sm" 
                          className="mt-2 bg-gradient-to-r from-blue-500 to-cyan-500"
                          onClick={() => document.getElementById('voting-section')?.scrollIntoView({ behavior: 'smooth' })}
                        >
                          Ir a votar
                        </Button>
                      </>
                    ) : (
                      <Badge className="bg-gray-400 text-white">Pendiente</Badge>
                    )}
                  </div>
                </div>
              </div>

              {/* Step 4: Votación Proveedor */}
              <div className="flex gap-4 relative">
                <div className={`w-12 h-12 rounded-full flex items-center justify-center z-10 ${
                  campaign.status === "delivery" || campaign.status === "completed"
                    ? "bg-gradient-to-br from-purple-500 to-pink-500 text-white shadow-lg"
                    : campaign.status === "voting-provider"
                    ? "bg-purple-100 text-purple-600 border-4 border-purple-500 animate-pulse"
                    : "bg-gray-200 text-gray-400"
                }`}>
                  <Vote className="h-6 w-6" />
                </div>
                <div className="flex-1 pb-8">
                  <div className={`rounded-xl p-4 border-2 ${
                    campaign.status === "delivery" || campaign.status === "completed"
                      ? "bg-purple-50 border-purple-200"
                      : campaign.status === "voting-provider"
                      ? "bg-purple-50 border-purple-200 ring-2 ring-purple-400"
                      : "bg-gray-50 border-gray-200"
                  }`}>
                    <h3 className="font-bold text-lg mb-1">4. Votación: Proveedor</h3>
                    <p className="text-sm text-muted-foreground mb-2">IA negoció, la comunidad elige</p>
                    {(campaign.status === "delivery" || campaign.status === "completed") ? (
                      <>
                        <Badge className="bg-purple-500 text-white">Completado ✓</Badge>
                        <p className="text-xs text-emerald-700 mt-2 font-medium">
                          🏆 Ganador: Juan Distribuidora S.A. - S/80/saco
                        </p>
                        <p className="text-xs text-muted-foreground">28 de octubre, 2024</p>
                      </>
                    ) : campaign.status === "voting-provider" ? (
                      <>
                        <Badge className="bg-purple-500 text-white animate-pulse">Votación activa 🗳️</Badge>
                        <Button 
                          size="sm" 
                          className="mt-2 bg-gradient-to-r from-purple-500 to-pink-500"
                          onClick={() => document.getElementById('voting-section')?.scrollIntoView({ behavior: 'smooth' })}
                        >
                          Ir a votar
                        </Button>
                      </>
                    ) : (
                      <Badge className="bg-gray-400 text-white">Pendiente</Badge>
                    )}
                  </div>
                </div>
              </div>

              {/* Step 5: Entrega */}
              <div className="flex gap-4 relative">
                <div className={`w-12 h-12 rounded-full flex items-center justify-center z-10 ${
                  campaign.status === "completed"
                    ? "bg-gradient-to-br from-emerald-500 to-teal-500 text-white shadow-lg"
                    : campaign.status === "delivery"
                    ? "bg-emerald-100 text-emerald-600 border-4 border-emerald-500 animate-pulse"
                    : "bg-gray-200 text-gray-400"
                }`}>
                  <Package className="h-6 w-6" />
                </div>
                <div className="flex-1">
                  <div className={`rounded-xl p-4 border-2 ${
                    campaign.status === "completed"
                      ? "bg-emerald-50 border-emerald-200"
                      : campaign.status === "delivery"
                      ? "bg-emerald-50 border-emerald-200 ring-2 ring-emerald-400"
                      : "bg-gray-50 border-gray-200"
                  }`}>
                    <h3 className="font-bold text-lg mb-1">5. Retiro del Pedido</h3>
                    <p className="text-sm text-muted-foreground mb-2">Retira tus productos en el centro</p>
                    {campaign.status === "completed" ? (
                      <>
                        <Badge className="bg-emerald-500 text-white">Completado ✓</Badge>
                        <p className="text-xs text-muted-foreground mt-2">Campaña finalizada - 1 de noviembre, 2024</p>
                      </>
                    ) : campaign.status === "delivery" ? (
                      <>
                        <Badge className="bg-emerald-500 text-white animate-pulse">Listo para retirar 📦</Badge>
                        <Button 
                          size="sm" 
                          className="mt-2 bg-gradient-to-r from-emerald-500 to-teal-500"
                          onClick={() => document.getElementById('delivery-section')?.scrollIntoView({ behavior: 'smooth' })}
                        >
                          Ver info de retiro
                        </Button>
                      </>
                    ) : (
                      <Badge className="bg-gray-400 text-white">Pendiente</Badge>
                    )}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </Card>

        {/* Comments Section */}
        <Card className="p-8 mt-8 animate-fade-in">
          <h2 className="text-2xl font-bold mb-6 flex items-center gap-2">
            <MessageSquare className="h-6 w-6 text-primary" />
            Comentarios de la Comunidad
            <Badge className="ml-2">18</Badge>
          </h2>

          {/* New Comment */}
          <div className="mb-8 p-4 bg-gradient-to-r from-blue-50 to-purple-50 rounded-xl border-2 border-blue-200">
            <div className="flex gap-3">
              <div className="w-10 h-10 rounded-full bg-gradient-to-br from-purple-500 to-pink-500 flex items-center justify-center text-white font-bold">
                TÚ
              </div>
              <div className="flex-1">
                <Textarea
                  placeholder="Escribe un comentario o pregunta..."
                  value={newComment}
                  onChange={(e) => setNewComment(e.target.value)}
                  className="mb-2 min-h-[80px]"
                />
                <div className="flex gap-2">
                  <Button 
                    size="sm" 
                    className="bg-gradient-to-r from-purple-500 to-pink-500"
                    onClick={() => {
                      if (newComment.trim()) {
                        toast.success("Comentario publicado", {
                          description: "Tu comentario ha sido agregado a la campaña"
                        });
                        setNewComment("");
                      }
                    }}
                  >
                    <Send className="h-4 w-4 mr-1" />
                    Publicar
                  </Button>
                  <Button size="sm" variant="outline" onClick={() => setNewComment("")}>
                    Cancelar
                  </Button>
                </div>
              </div>
            </div>
          </div>

          {/* Comments List */}
          <div className="space-y-4">
            {[
              {
                author: "María López",
                initials: "ML",
                role: "Creadora",
                comment: "¡Gracias a todos por unirse! Ya casi alcanzamos la meta. Recuerden que podrán votar por el centro de acopio más cercano 🎉",
                likes: 12,
                time: "Hace 2 horas"
              },
              {
                author: "Carlos Mendoza",
                initials: "CM",
                role: "Participante",
                comment: "Excelente iniciativa. Espero que el centro de acopio esté cerca de San Juan de Lurigancho.",
                likes: 8,
                time: "Hace 5 horas"
              },
              {
                author: "Rosa Paredes",
                initials: "RP",
                role: "Coordinadora",
                comment: "Como coordinadora local, me comprometo a verificar la calidad de cada saco. Pueden confiar en el proceso 💪",
                likes: 15,
                time: "Hace 1 día"
              },
              {
                author: "Pedro Martínez",
                initials: "PM",
                role: "Participante",
                comment: "¿Alguien sabe si aceptan pagos en efectivo o solo USDC?",
                likes: 3,
                time: "Hace 1 día",
                hasReply: true
              },
              {
                author: "Juan Distribuidora",
                initials: "JD",
                role: "Proveedor",
                comment: "Estamos listos para cumplir con el pedido. Garantizamos arroz de primera calidad 🌾",
                likes: 10,
                time: "Hace 2 días"
              }
            ].map((comment, idx) => (
              <div key={idx} className="p-4 bg-white rounded-xl border hover:shadow-md transition-shadow">
                <div className="flex gap-3">
                  <div className="w-10 h-10 rounded-full bg-gradient-to-br from-blue-500 to-cyan-500 flex items-center justify-center text-white font-bold flex-shrink-0">
                    {comment.initials}
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-1">
                      <span className="font-bold">{comment.author}</span>
                      <Badge variant="outline" className="text-xs">
                        {comment.role}
                      </Badge>
                      <span className="text-xs text-muted-foreground ml-auto">{comment.time}</span>
                    </div>
                    <p className="text-sm mb-2">{comment.comment}</p>
                    <div className="flex items-center gap-4 text-sm">
                      <Button 
                        size="sm" 
                        variant="ghost" 
                        className="h-8 px-2 text-muted-foreground hover:text-primary"
                        onClick={() => toast.success("👍 Te gusta este comentario")}
                      >
                        <ThumbsUp className="h-4 w-4 mr-1" />
                        {comment.likes}
                      </Button>
                      <Button size="sm" variant="ghost" className="h-8 px-2 text-muted-foreground hover:text-primary">
                        <MessageSquare className="h-4 w-4 mr-1" />
                        Responder
                      </Button>
                    </div>
                    {comment.hasReply && (
                      <div className="mt-3 ml-4 p-3 bg-blue-50 rounded-lg border-l-2 border-blue-500">
                        <div className="flex items-center gap-2 mb-1">
                          <div className="w-6 h-6 rounded-full bg-gradient-to-br from-purple-500 to-pink-500 flex items-center justify-center text-white font-bold text-xs">
                            ML
                          </div>
                          <span className="font-bold text-sm">María López</span>
                          <Badge variant="outline" className="text-xs">Creadora</Badge>
                        </div>
                        <p className="text-sm">Solo aceptamos USDC por ahora para garantizar seguridad con el smart contract. Puedes comprar USDC fácilmente desde la app 😊</p>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-6 text-center">
            <Button variant="outline">
              Ver más comentarios (10+)
            </Button>
          </div>
        </Card>
      </div>
    </div>
  );
};

export default CampaignDetail;
