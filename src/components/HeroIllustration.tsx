export const HeroIllustration = () => {
  return (
    <div className="relative w-full h-full flex items-center justify-center">
      {/* Floating Cards */}
      <div className="absolute top-0 right-0 w-48 h-32 bg-white rounded-2xl shadow-2xl p-4 animate-float">
        <div className="flex items-center gap-2 mb-2">
          <div className="w-3 h-3 bg-emerald-500 rounded-full animate-pulse"></div>
          <span className="text-xs font-semibold text-gray-900">Compra Completada</span>
        </div>
        <div className="text-3xl font-bold bg-gradient-to-r from-emerald-600 to-teal-600 bg-clip-text text-transparent">S/18,000</div>
        <div className="text-xs text-gray-600">100 agricultores - Fertilizante</div>
      </div>

      <div
        className="absolute bottom-10 left-0 w-56 h-36 bg-white rounded-2xl shadow-2xl p-4 animate-float"
        style={{ animationDelay: "0.5s" }}
      >
        <div className="flex items-center justify-between mb-3">
          <span className="text-xs font-semibold text-gray-900">Ahorro vs Minorista</span>
          <div className="px-2 py-1 bg-gradient-to-r from-emerald-500 to-teal-600 rounded-full text-xs font-bold text-white">
            -35%
          </div>
        </div>
        <div className="text-4xl font-bold bg-gradient-to-r from-emerald-600 to-teal-600 bg-clip-text text-transparent mb-1">S/1,000</div>
        <div className="text-xs text-gray-600">por agricultor esta temporada</div>
        <div className="mt-2 h-2 bg-gray-200 rounded-full overflow-hidden">
          <div className="h-full w-full bg-gradient-to-r from-emerald-500 to-teal-500 rounded-full"></div>
        </div>
      </div>

      <div
        className="absolute top-1/3 right-1/4 w-40 h-28 bg-white rounded-2xl shadow-2xl p-4 animate-float"
        style={{ animationDelay: "1s" }}
      >
        <div className="text-xs font-semibold text-gray-900 mb-2">Próxima Entrega</div>
        <div className="text-2xl font-bold bg-gradient-to-r from-emerald-600 to-teal-600 bg-clip-text text-transparent">Viernes</div>
        <div className="text-xs text-gray-600">Plaza Huancayo</div>
        <div className="mt-2 flex items-center gap-1">
          <div className="w-6 h-6 rounded-full bg-gradient-to-br from-emerald-400 to-teal-400 flex items-center justify-center text-xs">
            🚚
          </div>
          <span className="text-xs text-gray-600 ml-1">3 pedidos</span>
        </div>
      </div>

      {/* Center Device Mockup */}
      <div className="relative z-10 w-72 h-[560px] bg-gray-900 rounded-[3rem] shadow-2xl p-3 animate-bounce-subtle">
        {/* Notch */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-32 h-6 bg-gray-900 rounded-b-2xl z-20"></div>
        
        <div className="w-full h-full bg-gradient-to-br from-slate-50 to-blue-50 rounded-[2.5rem] overflow-hidden">
          {/* Status Bar */}
          <div className="bg-white/80 backdrop-blur-sm px-6 py-3 flex items-center justify-between">
            <span className="text-xs font-bold text-gray-900">9:41</span>
            <div className="flex items-center gap-1">
              <div className="w-4 h-3 border border-gray-900 rounded-sm"></div>
              <div className="w-3 h-3 bg-gray-900 rounded-full"></div>
            </div>
          </div>

          <div className="p-4 space-y-3">
            {/* Header */}
            <div className="flex items-center justify-between mb-2">
              <h3 className="text-lg font-bold text-gray-900">Campañas Activas</h3>
              <div className="w-8 h-8 bg-gradient-to-br from-orange-500 to-pink-500 rounded-full"></div>
            </div>

            {/* Campaign Card 1 - Fertilizante NPK */}
            <div className="bg-white rounded-xl p-4 shadow-md border-2 border-emerald-200">
              <div className="flex items-start justify-between mb-3">
                <div className="flex items-center gap-2">
                  <div className="w-12 h-12 bg-gradient-to-br from-emerald-500 to-teal-600 rounded-lg flex items-center justify-center text-2xl">
                    🌱
                  </div>
                  <div>
                    <h4 className="font-bold text-gray-900 text-sm">Fertilizante NPK</h4>
                    <p className="text-xs text-gray-600">Saco 50kg</p>
                  </div>
                </div>
                <div className="px-2 py-1 bg-emerald-100 rounded-full">
                  <span className="text-xs font-bold text-emerald-700">87%</span>
                </div>
              </div>
              
              <div className="space-y-2">
                <div className="flex justify-between text-xs">
                  <span className="text-gray-600">87/100 agricultores</span>
                  <span className="font-bold text-gray-900">S/180</span>
                </div>
                <div className="h-2 bg-gray-200 rounded-full overflow-hidden">
                  <div className="h-full w-[87%] bg-gradient-to-r from-emerald-500 to-teal-500 rounded-full"></div>
                </div>
                <div className="flex items-center gap-1 text-xs text-gray-600">
                  <div className="w-1.5 h-1.5 bg-orange-500 rounded-full animate-pulse"></div>
                  Faltan 3 días
                </div>
              </div>
            </div>

            {/* Stats Grid */}
            <div className="grid grid-cols-2 gap-2">
              <div className="bg-gradient-to-br from-blue-500 to-cyan-500 rounded-lg p-3">
                <div className="text-xs text-white/80 mb-1">Ahorro</div>
                <div className="text-xl font-bold text-white">S/380</div>
              </div>
              <div className="bg-gradient-to-br from-purple-500 to-pink-500 rounded-lg p-3">
                <div className="text-xs text-white/80 mb-1">Campañas</div>
                <div className="text-xl font-bold text-white">3 activas</div>
              </div>
            </div>

            {/* Campaign Card 2 - Semillas Papa */}
            <div className="bg-white rounded-xl p-4 shadow-md border border-gray-200">
              <div className="flex items-start justify-between mb-2">
                <div className="flex items-center gap-2">
                  <div className="w-10 h-10 bg-gradient-to-br from-amber-500 to-orange-600 rounded-lg flex items-center justify-center text-xl">
                    🌾
                  </div>
                  <div>
                    <h4 className="font-bold text-gray-900 text-sm">Semillas Papa</h4>
                    <p className="text-xs text-gray-600">Saco 25kg</p>
                  </div>
                </div>
                <div className="px-2 py-1 bg-blue-100 rounded-full">
                  <span className="text-xs font-bold text-blue-700">62%</span>
                </div>
              </div>
              
              <div className="flex justify-between text-xs">
                <span className="text-gray-600">31/50 agricultores</span>
                <span className="font-bold text-gray-900">S/145</span>
              </div>
            </div>

            {/* Action Button */}
            <button className="w-full bg-gradient-to-r from-orange-500 to-pink-500 text-white font-bold py-3 rounded-xl shadow-lg">
              Ver Todas las Campañas
            </button>
          </div>
        </div>
      </div>

      {/* Decorative Elements */}
      <div className="absolute top-1/4 left-1/4 w-20 h-20 bg-purple-400/20 rounded-full blur-3xl animate-pulse-glow"></div>
      <div className="absolute bottom-1/4 right-1/3 w-32 h-32 bg-cyan-400/20 rounded-full blur-3xl animate-pulse-glow"></div>
    </div>
  );
};
