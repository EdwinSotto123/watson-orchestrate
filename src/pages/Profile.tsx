import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { ArrowLeft, Wallet, TrendingUp, ShoppingBag, Award, Copy, ExternalLink, Plus, Send, Download, Settings, LogOut, CheckCircle2, Clock, Package, Shield } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { Input } from "@/components/ui/input";
import { toast } from "sonner";
import { useApp } from "@/context/AppContext";

const Profile = () => {
  const navigate = useNavigate();
  const { usdcBalance, penBalance, isWalletConnected, connectWallet, depositUSDC, campaigns, userCampaigns } = useApp();
  const [showBuyModal, setShowBuyModal] = useState(false);
  const [buyAmount, setBuyAmount] = useState("50");
  const [selectedMethod, setSelectedMethod] = useState<"card" | "bank" | "crypto" | "yape" | null>(null);
  const [showStarknetGuide, setShowStarknetGuide] = useState(false);

  // Mock user data
  const user = {
    name: "María López",
    username: "@marialopez",
    walletAddress: "0x742d35Cc6634C0532925a3b844Bc9e7595f0bEb",
    walletShort: "0x742d...0bEb",
    network: "Starknet (Ethereum L2)",
    reputation: 98,
    totalSaved: 1840,
    campaignsCompleted: campaigns.filter(c => c.status === "completed" && userCampaigns.includes(c.id)).length,
    campaignsActive: campaigns.filter(c => c.status !== "completed" && userCampaigns.includes(c.id)).length,
    memberSince: "Enero 2024",
    avatar: "ML"
  };

  const transactions = [
    {
      id: "1",
      type: "deposit",
      description: "Compra de USDC",
      amount: "+$50.00",
      date: "Hace 2 horas",
      status: "completed",
      txHash: "0xabc123...def456"
    },
    {
      id: "2",
      type: "campaign",
      description: "Unión a campaña: Arroz Paisana 50kg",
      amount: "-$166.00",
      date: "Hace 1 día",
      status: "completed",
      txHash: "0x123abc...456def"
    },
    {
      id: "3",
      type: "refund",
      description: "Reembolso: Azúcar Premium",
      amount: "+$75.00",
      date: "Hace 3 días",
      status: "completed",
      txHash: "0x789ghi...012jkl"
    },
    {
      id: "4",
      type: "campaign",
      description: "Unión a campaña: Aceite Primor",
      amount: "-$92.00",
      date: "Hace 5 días",
      status: "completed",
      txHash: "0x345mno...678pqr"
    }
  ];

  const handleCopyAddress = () => {
    navigator.clipboard.writeText(user.walletAddress);
    toast.success("Dirección copiada", {
      description: "La dirección de tu wallet ha sido copiada al portapapeles"
    });
  };

  const handleBuyUSDC = () => {
    if (!selectedMethod) {
      toast.error("Selecciona un método de pago");
      return;
    }
    const amount = parseFloat(buyAmount);
    if (isNaN(amount) || amount <= 0) {
      toast.error("Ingresa un monto válido");
      return;
    }
    
    depositUSDC(amount);
    setShowBuyModal(false);
    setBuyAmount("50");
    setSelectedMethod(null);
  };

  return (
    <div className="min-h-screen bg-gradient-subtle">
      {/* Header */}
      <header className="bg-card/80 backdrop-blur-lg border-b sticky top-0 z-50 shadow-lg">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <Button
              variant="ghost"
              onClick={() => navigate("/dashboard")}
              className="gap-2"
            >
              <ArrowLeft className="h-5 w-5" />
              Volver
            </Button>
            <div className="flex items-center gap-3">
              <Button variant="outline" size="icon">
                <Settings className="h-5 w-5" />
              </Button>
              <Button variant="outline" className="gap-2">
                <LogOut className="h-5 w-5" />
                Salir
              </Button>
            </div>
          </div>
        </div>
      </header>

      <div className="container mx-auto px-4 py-8">
        <div className="grid lg:grid-cols-3 gap-8">
          {/* Left Column - Profile Info */}
          <div className="lg:col-span-1 space-y-6">
            {/* Profile Card */}
            <Card className="p-6 text-center animate-fade-in">
              <div className="w-24 h-24 rounded-full bg-gradient-to-br from-purple-500 to-pink-500 flex items-center justify-center text-white font-bold text-3xl mx-auto mb-4 shadow-lg">
                {user.avatar}
              </div>
              <h2 className="text-2xl font-bold mb-1">{user.name}</h2>
              <p className="text-muted-foreground mb-4">{user.username}</p>
              
              <div className="flex items-center justify-center gap-2 mb-4">
                <Badge className="bg-gradient-to-r from-emerald-500 to-teal-500 text-white">
                  <Award className="h-3 w-3 mr-1" />
                  Top 5% usuarios
                </Badge>
              </div>

              <div className="space-y-3 text-sm">
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Reputación:</span>
                  <span className="font-bold">{user.reputation}/100</span>
                </div>
                <Progress value={user.reputation} className="h-2" />
                
                <div className="flex justify-between pt-2 border-t">
                  <span className="text-muted-foreground">Miembro desde:</span>
                  <span className="font-medium">{user.memberSince}</span>
                </div>
              </div>
            </Card>

            {/* Stats Cards */}
            <Card className="p-6 animate-slide-up">
              <h3 className="font-bold mb-4 flex items-center gap-2">
                <TrendingUp className="h-5 w-5 text-primary" />
                Estadísticas
              </h3>
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <div className="w-10 h-10 rounded-lg bg-emerald-100 flex items-center justify-center">
                      <TrendingUp className="h-5 w-5 text-emerald-600" />
                    </div>
                    <div>
                      <div className="text-xs text-muted-foreground">Ahorrado total</div>
                      <div className="font-bold">S/{user.totalSaved}</div>
                    </div>
                  </div>
                </div>

                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <div className="w-10 h-10 rounded-lg bg-blue-100 flex items-center justify-center">
                      <CheckCircle2 className="h-5 w-5 text-blue-600" />
                    </div>
                    <div>
                      <div className="text-xs text-muted-foreground">Completadas</div>
                      <div className="font-bold">{user.campaignsCompleted} campañas</div>
                    </div>
                  </div>
                </div>

                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <div className="w-10 h-10 rounded-lg bg-purple-100 flex items-center justify-center">
                      <ShoppingBag className="h-5 w-5 text-purple-600" />
                    </div>
                    <div>
                      <div className="text-xs text-muted-foreground">En progreso</div>
                      <div className="font-bold">{user.campaignsActive} campañas</div>
                    </div>
                  </div>
                </div>
              </div>
            </Card>
          </div>

          {/* Right Column - Wallet & Transactions */}
          <div className="lg:col-span-2 space-y-6">
            {/* Wallet Card */}
            <Card className="p-6 bg-gradient-to-br from-blue-50 to-purple-50 border-2 border-blue-200 animate-fade-in">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-2xl font-bold flex items-center gap-2">
                  <Wallet className="h-6 w-6 text-primary" />
                  Tu Billetera Digital
                </h2>
                <Badge className="bg-emerald-500 text-white">
                  <CheckCircle2 className="h-3 w-3 mr-1" />
                  Protegida
                </Badge>
              </div>

              {/* Custodial Wallet Info */}
              <div className="mb-6 p-4 bg-gradient-to-r from-green-50 to-emerald-50 rounded-xl border-2 border-green-200">
                <div className="flex items-start gap-3">
                  <div className="w-10 h-10 rounded-full bg-green-600 flex items-center justify-center flex-shrink-0">
                    <Shield className="h-5 w-5 text-white" />
                  </div>
                  <div className="flex-1">
                    <h3 className="font-bold mb-2">🔒 Billetera Segura y Fácil</h3>
                    <p className="text-sm text-muted-foreground mb-3">
                      Tu dinero está protegido por tecnología blockchain, pero <strong>no necesitas entender nada técnico</strong>. 
                      Nosotros manejamos todo de forma segura por ti.
                    </p>
                    <div className="space-y-2 text-sm">
                      <div className="flex items-center gap-2">
                        <CheckCircle2 className="h-4 w-4 text-green-600" />
                        <span>Sin claves privadas que recordar</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <CheckCircle2 className="h-4 w-4 text-green-600" />
                        <span>Recuperación fácil con tu email</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <CheckCircle2 className="h-4 w-4 text-green-600" />
                        <span>Fondos asegurados y auditados</span>
                      </div>
                    </div>
                    <Button 
                      size="sm" 
                      variant="outline" 
                      className="mt-3"
                      onClick={() => setShowStarknetGuide(true)}
                    >
                      ¿Cómo funciona? 📖
                    </Button>
                  </div>
                </div>
              </div>

              {/* Balances */}
              <div className="grid md:grid-cols-2 gap-4 mb-6">
                <div className="p-4 bg-white rounded-xl border-2 border-blue-200">
                  <div className="flex items-center justify-between mb-2">
                    <div className="text-sm text-muted-foreground">USDC Balance</div>
                    <div className="w-8 h-8 rounded-full bg-blue-100 flex items-center justify-center">
                      <span className="text-lg">💵</span>
                    </div>
                  </div>
                  <div className="text-3xl font-bold text-blue-600">${usdcBalance.toFixed(2)}</div>
                  <div className="text-xs text-muted-foreground mt-1">≈ S/{(usdcBalance * 3.75).toFixed(2)}</div>
                </div>

                <div className="p-4 bg-white rounded-xl border-2 border-purple-200">
                  <div className="flex items-center justify-between mb-2">
                    <div className="text-sm text-muted-foreground">Soles (PEN)</div>
                    <div className="w-8 h-8 rounded-full bg-purple-100 flex items-center justify-center">
                      <span className="text-lg">🇵🇪</span>
                    </div>
                  </div>
                  <div className="text-3xl font-bold text-purple-600">S/{penBalance.toFixed(2)}</div>
                  <div className="text-xs text-muted-foreground mt-1">Disponible para convertir</div>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="grid grid-cols-3 gap-3">
                <Button 
                  className="bg-gradient-to-r from-emerald-500 to-teal-500 text-white hover-scale"
                  onClick={() => setShowBuyModal(true)}
                >
                  <Plus className="h-4 w-4 mr-1" />
                  Comprar USDC
                </Button>
                <Button variant="outline" className="hover-scale">
                  <Send className="h-4 w-4 mr-1" />
                  Enviar
                </Button>
                <Button variant="outline" className="hover-scale">
                  <Download className="h-4 w-4 mr-1" />
                  Retirar
                </Button>
              </div>

              {/* Info */}
              <div className="mt-4 p-3 bg-blue-50 rounded-lg border border-blue-200">
                <div className="flex items-start gap-2">
                  <Shield className="h-4 w-4 text-blue-600 flex-shrink-0 mt-0.5" />
                  <div className="text-xs text-blue-900">
                    <p className="font-semibold mb-1">🔐 Seguridad Blockchain</p>
                    <p>Tus fondos están respaldados por contratos inteligentes auditados en blockchain. 
                    Usamos tecnología de custodia institucional con cifrado de nivel bancario.</p>
                  </div>
                </div>
              </div>
              
              {/* Advanced Options */}
              <div className="mt-4 p-3 bg-purple-50 rounded-lg border border-purple-200">
                <div className="flex items-start gap-2">
                  <Settings className="h-4 w-4 text-purple-600 flex-shrink-0 mt-0.5" />
                  <div className="text-xs text-purple-900">
                    <p className="font-semibold mb-1">¿Quieres más control?</p>
                    <p className="mb-2">Si eres usuario avanzado, puedes exportar tu wallet a una wallet no-custodial.</p>
                    <Button size="sm" variant="outline" className="text-xs h-7">
                      Contactar Soporte
                    </Button>
                  </div>
                </div>
              </div>
            </Card>

            {/* Transactions */}
            <Card className="p-6 animate-slide-up">
              <h2 className="text-2xl font-bold mb-6 flex items-center gap-2">
                <Clock className="h-6 w-6 text-primary" />
                Historial de Transacciones
              </h2>

              <div className="space-y-3">
                {transactions.map((tx) => (
                  <div key={tx.id} className="flex items-center gap-4 p-4 bg-white rounded-xl border hover:shadow-md transition-shadow">
                    <div className={`w-12 h-12 rounded-xl flex items-center justify-center ${
                      tx.type === 'deposit' ? 'bg-emerald-100' :
                      tx.type === 'refund' ? 'bg-blue-100' :
                      'bg-purple-100'
                    }`}>
                      {tx.type === 'deposit' ? <Plus className="h-6 w-6 text-emerald-600" /> :
                       tx.type === 'refund' ? <Download className="h-6 w-6 text-blue-600" /> :
                       <Package className="h-6 w-6 text-purple-600" />}
                    </div>
                    <div className="flex-1">
                      <div className="font-bold">{tx.description}</div>
                      <div className="text-sm text-muted-foreground">{tx.date}</div>
                      <div className="flex items-center gap-2 mt-1">
                        <Badge variant="outline" className="text-xs">
                          {tx.status === 'completed' ? 'Completado' : 'Pendiente'}
                        </Badge>
                        <button 
                          className="text-xs text-blue-600 hover:underline flex items-center gap-1"
                          onClick={() => window.open(`https://starkscan.co/tx/${tx.txHash}`, '_blank')}
                        >
                          Ver en Starkscan
                          <ExternalLink className="h-3 w-3" />
                        </button>
                      </div>
                    </div>
                    <div className={`text-lg font-bold ${
                      tx.amount.startsWith('+') ? 'text-emerald-600' : 'text-red-600'
                    }`}>
                      {tx.amount}
                    </div>
                  </div>
                ))}
              </div>

              <div className="mt-6 text-center">
                <Button variant="outline">Ver todas las transacciones</Button>
              </div>
            </Card>
          </div>
        </div>
      </div>

      {/* Buy USDC Modal */}
      {showBuyModal && !showStarknetGuide && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4 overflow-y-auto" onClick={() => setShowBuyModal(false)}>
          <Card className="max-w-2xl w-full p-8 animate-fade-in my-8" onClick={(e) => e.stopPropagation()}>
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-2xl font-bold">Comprar USDC en Starknet</h2>
              <Button variant="ghost" size="icon" onClick={() => setShowBuyModal(false)}>
                ✕
              </Button>
            </div>

            {/* Amount Input */}
            <div className="mb-6">
              <label className="text-sm font-medium mb-2 block">Monto a comprar (USDC)</label>
              <div className="relative">
                <Input 
                  type="number" 
                  value={buyAmount}
                  onChange={(e) => setBuyAmount(e.target.value)}
                  placeholder="50"
                  className="text-2xl font-bold h-16 pr-16"
                />
                <div className="absolute right-4 top-1/2 -translate-y-1/2 text-muted-foreground">USDC</div>
              </div>
              <div className="mt-2 text-sm text-muted-foreground">
                ≈ S/{(parseFloat(buyAmount || "0") * 3.75).toFixed(2)} PEN
              </div>
            </div>

            {/* Payment Methods */}
            <div className="mb-6">
              <label className="text-sm font-medium mb-3 block">Método de pago</label>
              <div className="space-y-3">
                <div 
                  onClick={() => setSelectedMethod("yape")}
                  className={`p-4 border-2 rounded-xl cursor-pointer transition-all ${
                    selectedMethod === "yape" ? "border-emerald-500 bg-emerald-50 ring-2 ring-emerald-200" : "border-gray-200 hover:bg-gray-50"
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-emerald-500 to-teal-500 flex items-center justify-center text-white text-xl">
                      📱
                    </div>
                    <div className="flex-1">
                      <div className="font-bold">Yape / Plin</div>
                      <div className="text-sm text-muted-foreground">Instantáneo - Fee 1.5%</div>
                    </div>
                    <Badge className="bg-blue-500 text-white">Más rápido</Badge>
                  </div>
                </div>

                <div 
                  onClick={() => setSelectedMethod("card")}
                  className={`p-4 border-2 rounded-xl cursor-pointer transition-all ${
                    selectedMethod === "card" ? "border-blue-500 bg-blue-50 ring-2 ring-blue-200" : "border-gray-200 hover:bg-gray-50"
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-blue-500 to-cyan-500 flex items-center justify-center text-white text-xl">
                      💳
                    </div>
                    <div className="flex-1">
                      <div className="font-bold">Tarjeta Visa/Mastercard</div>
                      <div className="text-sm text-muted-foreground">Instantáneo - Fee 2.9%</div>
                    </div>
                    <Badge className="bg-emerald-500 text-white">Recomendado</Badge>
                  </div>
                </div>

                <div 
                  onClick={() => setSelectedMethod("bank")}
                  className={`p-4 border-2 rounded-xl cursor-pointer transition-all ${
                    selectedMethod === "bank" ? "border-purple-500 bg-purple-50 ring-2 ring-purple-200" : "border-gray-200 hover:bg-gray-50"
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-purple-500 to-pink-500 flex items-center justify-center text-white text-xl">
                      🏦
                    </div>
                    <div className="flex-1">
                      <div className="font-bold">Transferencia Bancaria</div>
                      <div className="text-sm text-muted-foreground">1-2 días - Fee 0.5%</div>
                    </div>
                  </div>
                </div>

                <div 
                  onClick={() => setSelectedMethod("crypto")}
                  className={`p-4 border-2 rounded-xl cursor-pointer transition-all ${
                    selectedMethod === "crypto" ? "border-orange-500 bg-orange-50 ring-2 ring-orange-200" : "border-gray-200 hover:bg-gray-50"
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-orange-500 to-red-500 flex items-center justify-center text-white text-xl">
                      ₿
                    </div>
                    <div className="flex-1">
                      <div className="font-bold">Swap desde ETH/BTC</div>
                      <div className="text-sm text-muted-foreground">Instantáneo - Fee 0.3%</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Info */}
            <div className="p-4 bg-blue-50 rounded-xl border border-blue-200 mb-6">
              <div className="flex items-start gap-2">
                <Shield className="h-5 w-5 text-blue-600 flex-shrink-0 mt-0.5" />
                <div className="text-sm text-blue-900">
                  <p className="font-semibold mb-1">🔒 Proceso 100% Seguro</p>
                  <ul className="space-y-1">
                    <li>• Los fondos se acreditan instantáneamente en tu cuenta</li>
                    <li>• Tasa: 1 USDC = 3.75 PEN (actualizada en tiempo real)</li>
                    <li>• Respaldado por blockchain sin complicaciones técnicas</li>
                    <li>• Procesadores certificados PCI-DSS</li>
                    <li>• Puedes retirar a tu banco cuando quieras</li>
                  </ul>
                </div>
              </div>
            </div>

            {/* Actions */}
            <div className="flex gap-3">
              <Button 
                variant="outline"
                className="flex-1"
                onClick={() => setShowStarknetGuide(true)}
              >
                📖 ¿Cómo funciona?
              </Button>
              <Button 
                className="flex-1 bg-gradient-to-r from-emerald-500 to-teal-500 text-white h-12 text-lg"
                onClick={handleBuyUSDC}
              >
                Comprar ${buyAmount} USDC
              </Button>
            </div>
          </Card>
        </div>
      )}

      {/* How It Works Guide Modal */}
      {showStarknetGuide && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4 overflow-y-auto" onClick={() => setShowStarknetGuide(false)}>
          <Card className="max-w-3xl w-full p-8 animate-fade-in my-8" onClick={(e) => e.stopPropagation()}>
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-2xl font-bold">🔒 Cómo Funciona Tu Billetera</h2>
              <Button variant="ghost" size="icon" onClick={() => setShowStarknetGuide(false)}>
                ✕
              </Button>
            </div>

            <div className="space-y-6">
              {/* What is it */}
              <div className="p-6 bg-gradient-to-r from-blue-50 to-purple-50 rounded-xl border-2 border-blue-200">
                <h3 className="text-xl font-bold mb-3 flex items-center gap-2">
                  <span className="text-2xl">💡</span>
                  Simple y Seguro
                </h3>
                <p className="text-muted-foreground mb-3">
                  Tu billetera en AgriPool funciona como tu <strong>cuenta bancaria digital</strong>, pero con la seguridad 
                  de blockchain. No necesitas entender tecnología, nosotros nos encargamos de todo.
                </p>
                <div className="grid grid-cols-3 gap-3 mt-4">
                  <div className="text-center p-3 bg-white rounded-lg">
                    <div className="text-2xl mb-1">😊</div>
                    <div className="font-bold text-sm">Súper fácil</div>
                    <div className="text-xs text-muted-foreground">Sin complicaciones</div>
                  </div>
                  <div className="text-center p-3 bg-white rounded-lg">
                    <div className="text-2xl mb-1">⚡</div>
                    <div className="font-bold text-sm">Instantáneo</div>
                    <div className="text-xs text-muted-foreground">Segundos</div>
                  </div>
                  <div className="text-center p-3 bg-white rounded-lg">
                    <div className="text-2xl mb-1">🛡️</div>
                    <div className="font-bold text-sm">Protegido</div>
                    <div className="text-xs text-muted-foreground">Blockchain</div>
                  </div>
                </div>
              </div>

              {/* Step by Step */}
              <div>
                <h3 className="text-xl font-bold mb-4">📝 Cómo Usar Tu Billetera</h3>
                <div className="space-y-4">
                  <div className="flex gap-4">
                    <div className="w-10 h-10 rounded-full bg-gradient-to-br from-green-500 to-emerald-500 flex items-center justify-center text-white font-bold flex-shrink-0">
                      1
                    </div>
                    <div>
                      <div className="font-bold mb-1">Regístrate en AgriPool</div>
                      <p className="text-sm text-muted-foreground">
                        Al crear tu cuenta, <strong>automáticamente creamos tu billetera segura</strong>. 
                        No necesitas instalar nada ni recordar claves complicadas.
                      </p>
                    </div>
                  </div>

                  <div className="flex gap-4">
                    <div className="w-10 h-10 rounded-full bg-gradient-to-br from-green-500 to-emerald-500 flex items-center justify-center text-white font-bold flex-shrink-0">
                      2
                    </div>
                    <div>
                      <div className="font-bold mb-1">Agrega Fondos</div>
                      <p className="text-sm text-muted-foreground">
                        Deposita con Yape, tarjeta o transferencia bancaria. Los fondos se acreditan 
                        <strong> instantáneamente</strong> en tu cuenta.
                      </p>
                    </div>
                  </div>

                  <div className="flex gap-4">
                    <div className="w-10 h-10 rounded-full bg-gradient-to-br from-green-500 to-emerald-500 flex items-center justify-center text-white font-bold flex-shrink-0">
                      3
                    </div>
                    <div>
                      <div className="font-bold mb-1">Compra en Campañas</div>
                      <p className="text-sm text-muted-foreground">
                        Únete a compras grupales y ahorra hasta 40%. El pago se procesa automáticamente 
                        desde tu billetera.
                      </p>
                    </div>
                  </div>

                  <div className="flex gap-4">
                    <div className="w-10 h-10 rounded-full bg-gradient-to-br from-green-500 to-emerald-500 flex items-center justify-center text-white font-bold flex-shrink-0">
                      4
                    </div>
                    <div>
                      <div className="font-bold mb-1">Retira Cuando Quieras</div>
                      <p className="text-sm text-muted-foreground">
                        Puedes retirar tu saldo a tu cuenta bancaria en cualquier momento. 
                        Procesamos retiros en 24-48 horas.
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Security Info */}
              <div className="p-6 bg-gradient-to-r from-green-50 to-emerald-50 rounded-xl border-2 border-green-200">
                <h3 className="text-lg font-bold mb-2 flex items-center gap-2">
                  <span className="text-2xl">🔐</span>
                  ¿Cómo Protegemos Tu Dinero?
                </h3>
                <div className="space-y-2 text-sm text-muted-foreground">
                  <div className="flex items-start gap-2">
                    <CheckCircle2 className="h-4 w-4 text-green-600 flex-shrink-0 mt-0.5" />
                    <span><strong>Contratos Inteligentes Auditados:</strong> Tu dinero está en blockchain, no en una cuenta bancaria tradicional</span>
                  </div>
                  <div className="flex items-start gap-2">
                    <CheckCircle2 className="h-4 w-4 text-green-600 flex-shrink-0 mt-0.5" />
                    <span><strong>Cifrado de Nivel Bancario:</strong> Tus claves están cifradas con estándares institucionales</span>
                  </div>
                  <div className="flex items-start gap-2">
                    <CheckCircle2 className="h-4 w-4 text-green-600 flex-shrink-0 mt-0.5" />
                    <span><strong>Recuperación Fácil:</strong> Si olvidas tu contraseña, puedes recuperar tu cuenta con tu email</span>
                  </div>
                  <div className="flex items-start gap-2">
                    <CheckCircle2 className="h-4 w-4 text-green-600 flex-shrink-0 mt-0.5" />
                    <span><strong>Auditorías Regulares:</strong> Nuestros sistemas son auditados por empresas de seguridad independientes</span>
                  </div>
                </div>
              </div>

              {/* Advanced Users */}
              <div className="p-6 bg-gradient-to-r from-purple-50 to-pink-50 rounded-xl border-2 border-purple-200">
                <h3 className="text-lg font-bold mb-2 flex items-center gap-2">
                  <span className="text-2xl">🚀</span>
                  ¿Eres Usuario Avanzado?
                </h3>
                <p className="text-sm text-muted-foreground mb-3">
                  Si prefieres tener control total de tus claves privadas, podemos ayudarte a 
                  <strong> exportar tu billetera a una wallet no-custodial</strong> (como MetaMask o Trust Wallet).
                </p>
                <Button 
                  variant="outline"
                  onClick={() => toast.info("Contacta a soporte para opciones avanzadas")}
                >
                  <Settings className="h-4 w-4 mr-2" />
                  Contactar Soporte
                </Button>
              </div>

              {/* DAO Info */}
              <div className="p-6 bg-gradient-to-r from-blue-50 to-cyan-50 rounded-xl border-2 border-blue-200">
                <h3 className="text-lg font-bold mb-2 flex items-center gap-2">
                  <span className="text-2xl">🏛️</span>
                  Gobernanza Descentralizada (DAO)
                </h3>
                <p className="text-sm text-muted-foreground mb-3">
                  AgriPool está construido como una <strong>Organización Autónoma Descentralizada (DAO)</strong>. 
                  Esto significa que los agricultores tienen voz y voto en las decisiones importantes de la plataforma.
                </p>
                <div className="grid grid-cols-2 gap-3 mt-3">
                  <div className="p-3 bg-white rounded-lg text-center">
                    <div className="text-2xl mb-1">🗳️</div>
                    <div className="text-xs font-semibold">Vota en Propuestas</div>
                  </div>
                  <div className="p-3 bg-white rounded-lg text-center">
                    <div className="text-2xl mb-1">💰</div>
                    <div className="text-xs font-semibold">Gana Recompensas</div>
                  </div>
                </div>
              </div>

              {/* Explorer */}
              <div className="p-4 bg-blue-50 rounded-xl border border-blue-200">
                <div className="flex items-start gap-2">
                  <Info className="h-5 w-5 text-blue-600 flex-shrink-0 mt-0.5" />
                  <div className="text-sm text-blue-900">
                    <p className="font-semibold mb-1">Ver tus transacciones</p>
                    <p>Todas las operaciones en Starknet son públicas y verificables en <strong>Starkscan.co</strong></p>
                    <Button 
                      size="sm" 
                      variant="outline" 
                      className="mt-2"
                      onClick={() => window.open("https://starkscan.co/", "_blank")}
                    >
                      <ExternalLink className="h-3 w-3 mr-1" />
                      Explorar Starkscan
                    </Button>
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-6 flex gap-3">
              <Button 
                className="flex-1 bg-gradient-to-r from-purple-500 to-pink-500 text-white h-12"
                onClick={() => {
                  setShowStarknetGuide(false);
                  setShowBuyModal(true);
                }}
              >
                Entendido, volver a comprar
              </Button>
            </div>
          </Card>
        </div>
      )}
    </div>
  );
};

export default Profile;

