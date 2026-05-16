import { Battery, Signal, Wifi, ShieldAlert, Cpu } from "lucide-react";
import { motion } from "motion/react";

export function PhoneStatusBar({
  timeLabel,
  battery,
  signal,
  notifications,
  isMasterMode,
}: {
  timeLabel: string;
  carrier: string;
  battery: number;
  signal: number;
  notifications: number;
  isMasterMode?: boolean;
}) {
  return (
    <div className="z-[100] flex h-10 items-center justify-between px-6 pt-2 backdrop-blur-md bg-transparent transition-all">
      {/* Left: Time & Notif Indicator */}
      <div className="flex items-center gap-2">
        <span className="text-[11px] font-black tracking-tighter tabular-nums drop-shadow-sm text-white">{timeLabel}</span>
        {notifications > 0 && (
          <motion.div 
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            className="h-1 w-1 rounded-full bg-red-500 shadow-[0_0_8px_rgba(239,68,68,0.8)]" 
          />
        )}
        {isMasterMode && (
          <div className="flex items-center gap-1 ml-1 opacity-60">
             <Cpu className="h-3 w-3 text-amber-400" />
          </div>
        )}
      </div>

      {/* Center: Top Notch / Camera Area (Visual only) */}
      <div className="absolute left-1/2 top-1.5 -translate-x-1/2 h-4 w-20 rounded-full bg-black/20 backdrop-blur-xl border border-white/5" />

      {/* Right: Connectivity & Battery */}
      <div className="flex items-center gap-2.5">
        <div className="flex items-end gap-[1.5px] h-3.5 pb-[2px]">
          {[1, 2, 3, 4].map((i) => (
            <div 
              key={i} 
              className={`w-[2.5px] rounded-full transition-all duration-500 ${i <= signal ? "bg-white" : "bg-white/20"}`} 
              style={{ height: `${i * 2.5 + 2}px` }} 
            />
          ))}
        </div>
        
        <Wifi className={`h-3.5 w-3.5 transition-colors ${signal > 0 ? "text-white" : "text-white/20"}`} strokeWidth={2.5} />
        
        <div className="flex items-center gap-1.5 pt-[1px]">
          <span className="text-[9px] font-black tracking-tighter text-white/50 tabular-nums">{battery}%</span>
          <div className="relative h-3 w-6.5 rounded-md border-[1.5px] border-white/30 p-[1px] flex items-center">
            <motion.div 
              initial={{ width: 0 }}
              animate={{ width: `${battery}%` }}
              className={`h-full rounded-[1px] transition-all duration-1000 ${battery <= 20 ? "bg-red-500" : battery <= 50 ? "bg-amber-400" : "bg-white"}`} 
            />
            <div className="absolute -right-[3px] top-1/2 h-1.5 w-[1.5px] -translate-y-1/2 rounded-r-md bg-white/30" />
          </div>
        </div>
      </div>
    </div>
  );
}
