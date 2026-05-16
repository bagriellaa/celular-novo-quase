import { Bell, Bluetooth, Flashlight, Moon, Signal, Wifi, Battery, Volume2, Sun } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

export function PhoneControlCenter({
  onClose,
  isWifiOn,
  isBluetoothOn,
  isSignalOn,
  isFlashlightOn,
  isSilentOn,
  onToggle,
}: {
  onClose: () => void;
  isWifiOn: boolean;
  isBluetoothOn: boolean;
  isSignalOn: boolean;
  isFlashlightOn: boolean;
  isSilentOn: boolean;
  onToggle: (id: string) => void;
}) {
  return (
    <motion.div 
      initial={{ y: -400, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      exit={{ y: -400, opacity: 0 }}
      transition={{ type: "spring", damping: 25, stiffness: 200 }}
      className="absolute inset-0 z-[120] bg-black/40 backdrop-blur-md"
    >
      <button type="button" aria-label="Fechar controle rapido" onClick={onClose} className="absolute inset-0" />
      
      <div className="absolute inset-x-4 top-16 rounded-[2.5rem] bg-zinc-900/90 border border-white/10 p-6 shadow-2xl ring-1 ring-black/50">
        <div className="mb-6 flex items-center justify-between">
           <div className="text-[10px] font-black uppercase tracking-[0.2em] text-white/30 italic">Painel de Sistema</div>
           <div className="h-1 w-12 rounded-full bg-white/20" />
        </div>

        <div className="grid grid-cols-2 gap-4 h-full">
           {/* Connectivity Group */}
           <div className="grid grid-cols-2 gap-2 bg-white/5 p-2 rounded-3xl">
              {[
                { id: "wifi", icon: Wifi, active: isWifiOn },
                { id: "bluetooth", icon: Bluetooth, active: isBluetoothOn },
                { id: "signal", icon: Signal, active: isSignalOn },
                { id: "flashlight", icon: Flashlight, active: isFlashlightOn },
              ].map(item => (
                <button
                  key={item.id}
                  onClick={() => onToggle(item.id)}
                  className={`flex items-center justify-center h-12 rounded-2xl transition-all ${item.active ? "bg-blue-600 text-white shadow-lg shadow-blue-600/30" : "bg-white/5 text-white/30"}`}
                >
                  <item.icon className="h-5 w-5" />
                </button>
              ))}
           </div>

           {/* Audio & Focus */}
           <div className="space-y-2">
              <button 
                onClick={() => onToggle("silent")}
                className={`flex items-center gap-3 w-full p-3 rounded-2xl transition-all ${isSilentOn ? "bg-amber-500 text-black" : "bg-white/5 text-white/30"}`}
              >
                 <Bell className="h-4 w-4" />
                 <span className="text-[10px] font-black uppercase tracking-widest">{isSilentOn ? "Silencioso" : "Toque"}</span>
              </button>
              <div className="flex-1 bg-white/5 rounded-2xl p-3 flex flex-col justify-between">
                 <div className="flex justify-between items-center opacity-30">
                    <Moon className="h-4 w-4" />
                    <span className="text-[8px] font-black uppercase">Não Perturbe</span>
                 </div>
                 <div className="h-1.5 w-full bg-white/10 rounded-full overflow-hidden mt-4">
                    <div className="h-full w-1/2 bg-white/40" />
                 </div>
              </div>
           </div>

           {/* Sliders Area */}
           <div className="col-span-2 grid grid-cols-2 gap-4 mt-2">
              <div className="bg-white/5 h-32 rounded-3xl p-4 flex flex-col justify-end gap-3 relative overflow-hidden">
                 <div className="absolute inset-x-0 bottom-0 top-1/2 bg-white/10" />
                 <Sun className="h-5 w-5 text-white/40 z-10" />
                 <span className="text-[9px] font-black uppercase tracking-widest text-white/30 z-10">Brilho</span>
              </div>
              <div className="bg-white/5 h-32 rounded-3xl p-4 flex flex-col justify-end gap-3 relative overflow-hidden">
                 <div className="absolute inset-x-0 bottom-0 top-1/3 bg-white/10" />
                 <Volume2 className="h-5 w-5 text-white/40 z-10" />
                 <span className="text-[9px] font-black uppercase tracking-widest text-white/30 z-10">Volume</span>
              </div>
           </div>
        </div>

        <button 
          onClick={onClose}
          className="mt-8 w-full py-4 text-[10px] font-black uppercase tracking-[0.3em] text-white/20 hover:text-white transition-colors"
        >
          Fechar Painel
        </button>
      </div>
    </motion.div>
  );
}

