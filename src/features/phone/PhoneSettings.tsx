import { Palette, Smartphone, ShieldCheck, Wifi, Battery, HardDrive, Info, ChevronRight, Lock, Bell, Moon } from "lucide-react";
import { motion } from "motion/react";
import { useScrollDrag } from "./useScrollDrag";
import { PHONE_MODELS, PHONE_WALLPAPERS } from "./phoneMockData";
import { PHONE_THEMES } from "./phoneTheme";
import type { PhoneModelDefinition, PhoneThemeId, PhoneWallpaper } from "./phoneTypes";

export function PhoneSettings({
  model,
  theme,
  wallpaper,
  isMasterMode,
  onModelChange,
  onThemeChange,
  onWallpaperChange,
  onMasterModeChange,
}: {
  model: PhoneModelDefinition;
  theme: PhoneThemeId;
  wallpaper: PhoneWallpaper;
  isMasterMode?: boolean;
  onModelChange: (modelId: string) => void;
  onThemeChange: (themeId: PhoneThemeId) => void;
  onWallpaperChange: (wallId: string) => void;
  onMasterModeChange: (val: boolean) => void;
}) {
  const { ref: scrollRef, props: scrollProps } = useScrollDrag("vertical");
  const { ref: wallRef, props: wallProps } = useScrollDrag("horizontal");

  return (
    <div 
      ref={scrollRef}
      {...scrollProps}
      className="flex h-full flex-col bg-zinc-950 text-white overflow-auto no-scrollbar pb-12 cursor-grab active:cursor-grabbing phone-app-scroll"
    >
      {/* System Header */}
      <div className="p-8 pb-4 flex flex-col items-center text-center space-y-4">
         <div className="h-24 w-24 rounded-full bg-zinc-900 border-4 border-zinc-800 flex items-center justify-center shadow-2xl">
            <Smartphone className="h-10 w-10 text-white/40" />
         </div>
         <div>
            <h1 className="text-2xl font-black italic tracking-tighter uppercase">{model.brand} {model.model}</h1>
            <p className="text-[10px] font-bold text-white/20 uppercase tracking-[0.2em]">Éter OS v12.4.0</p>
         </div>
      </div>

      <div className="px-6 space-y-8 mt-4">
        {/* Hardware Status */}
        <div className="grid grid-cols-2 gap-4">
           <div className="p-4 rounded-3xl bg-white/5 ring-1 ring-white/5 space-y-2">
              <div className="flex items-center gap-2 text-blue-400">
                 <Battery className="h-3 w-3" />
                 <span className="text-[8px] font-black uppercase tracking-widest">Saúde Bateria</span>
              </div>
              <div className="text-lg font-black italic tracking-tighter">98%</div>
           </div>
           <div className="p-4 rounded-3xl bg-white/5 ring-1 ring-white/5 space-y-2">
              <div className="flex items-center gap-2 text-emerald-400">
                 <HardDrive className="h-3 w-3" />
                 <span className="text-[8px] font-black uppercase tracking-widest">Espaço Livre</span>
              </div>
              <div className="text-lg font-black italic tracking-tighter">12 GB</div>
           </div>
        </div>

        {/* Master Mode Section */}
        <section className={`p-4 rounded-[2rem] border-2 transition-all ${isMasterMode ? "border-amber-500 bg-amber-500/10 shadow-lg shadow-amber-500/20" : "border-white/5 bg-white/5"}`}>
           <div className="flex items-center justify-between mb-2">
              <div className="flex items-center gap-3">
                 <div className={`h-8 w-8 rounded-xl flex items-center justify-center ${isMasterMode ? "bg-amber-500 text-black" : "bg-zinc-800 text-white/40"}`}>
                    <ShieldCheck className="h-4 w-4" />
                 </div>
                 <div>
                    <h3 className="text-xs font-black uppercase tracking-widest">Administração (Mestra)</h3>
                    <p className="text-[8px] text-white/30 font-bold">Acesso Root ao Núcleo do Sistema</p>
                 </div>
              </div>
              <button
                onClick={() => onMasterModeChange(!isMasterMode)}
                className={`relative h-6 w-12 rounded-full transition-all border-2 ${isMasterMode ? "bg-amber-500 border-amber-400" : "bg-zinc-800 border-zinc-700"}`}
              >
                <div className={`absolute top-0.5 h-4 w-4 rounded-full bg-white shadow-md transition-all ${isMasterMode ? "left-6" : "left-0.5"}`} />
              </button>
           </div>
        </section>

        {/* General Settings */}
        <div className="space-y-4">
           <h3 className="text-[10px] font-black uppercase tracking-[0.2em] text-white/20 ml-2">Personalização</h3>
           
           <div className="space-y-1 bg-white/5 rounded-[2rem] p-4 ring-1 ring-white/5 divide-y divide-white/5 uppercase">
              <div className="py-3 flex items-center justify-between group cursor-pointer">
                 <div className="flex items-center gap-4">
                    <div className="p-2 bg-blue-500/20 rounded-xl text-blue-500"><Palette className="h-4 w-4" /></div>
                    <span className="text-[10px] font-black tracking-widest">Aparência Global</span>
                 </div>
                 <div className="flex items-center gap-2">
                    <span className="text-[9px] font-bold text-white/30">{theme}</span>
                    <ChevronRight className="h-4 w-4 text-white/10" />
                 </div>
              </div>

              <div className="py-6 space-y-4">
                 <div className="text-[10px] font-black text-white/20 mb-3 ml-2">Papéis de Parede</div>
                 <div 
                  ref={wallRef}
                  {...wallProps}
                  className="flex gap-4 overflow-x-auto no-scrollbar pb-2 cursor-grab active:cursor-grabbing phone-app-scroll"
                 >
                    {PHONE_WALLPAPERS.map(w => (
                      <button 
                        key={w.id} 
                        onClick={() => onWallpaperChange(w.id)}
                        className={`flex-shrink-0 h-32 w-20 rounded-2xl overflow-hidden ring-2 transition-all ${wallpaper.id === w.id ? "ring-blue-500 scale-105" : "ring-transparent opacity-40"}`}
                      >
                        <div className="h-full w-full" style={{ background: w.cssBackground }} />
                      </button>
                    ))}
                 </div>
              </div>
           </div>
        </div>

        {/* Connectivity & Device */}
        <div className="space-y-4">
           <h3 className="text-[10px] font-black uppercase tracking-[0.2em] text-white/20 ml-2">Conectividade & Segurança</h3>
           <div className="bg-white/5 rounded-[2rem] p-4 ring-1 ring-white/5 divide-y divide-white/5 uppercase">
              {[
                { icon: Wifi, label: "Rede Aurora 5G", color: "text-emerald-500", bg: "bg-emerald-500/20" },
                { icon: Lock, label: "Biometria Ativa", color: "text-rose-500", bg: "bg-rose-500/20" },
                { icon: Bell, label: "Notificações", color: "text-amber-500", bg: "bg-amber-500/20" },
                { icon: Moon, label: "Modo Foco", color: "text-violet-500", bg: "bg-violet-500/20" }
              ].map(item => (
                <div key={item.label} className="py-4 flex items-center justify-between cursor-pointer">
                   <div className="flex items-center gap-4">
                      <div className={`p-2 ${item.bg} ${item.color} rounded-xl`}><item.icon className="h-4 w-4" /></div>
                      <span className="text-[10px] font-black tracking-widest">{item.label}</span>
                   </div>
                   <ChevronRight className="h-4 w-4 text-white/10" />
                </div>
              ))}
           </div>
        </div>

        {/* Footer Info */}
        <div className="text-center pb-8 space-y-1">
           <div className="text-[9px] font-black text-white/10 italic">UID: AUR-771-KPR-093</div>
           <div className="text-[9px] font-black text-white/5 uppercase tracking-[0.3em]">Criptografia ponta-a-ponta ativa</div>
        </div>
      </div>
    </div>
  );
}
