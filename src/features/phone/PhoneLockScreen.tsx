import { Lock, Flashlight, Camera, MessageSquare, ShieldCheck } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import type { PhoneNotification } from "./phoneTypes";

export function PhoneLockScreen({
  timeLabel,
  dateLabel,
  notifications,
  onUnlock,
}: {
  timeLabel: string;
  dateLabel: string;
  notifications: PhoneNotification[];
  onUnlock: () => void;
}) {
  return (
    <div className="flex h-full flex-col justify-between px-6 pb-12 pt-24 text-white overflow-hidden select-none">
      {/* Clock Area */}
      <motion.div 
        initial={{ y: -30, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ type: "spring", stiffness: 100 }}
        className="text-center"
      >
        <h1 className="text-8xl font-black italic tracking-tighter drop-shadow-[0_10px_20px_rgba(0,0,0,0.5)] leading-tight uppercase tabular-nums">
          {timeLabel}
        </h1>
        <div className="mt-1 text-[10px] font-black uppercase tracking-[0.4em] opacity-60 drop-shadow-md">
          {dateLabel}
        </div>
      </motion.div>

      {/* Notifications Area */}
      <div className="flex-1 mt-12 overflow-hidden">
        <div className="space-y-3 px-2">
          <AnimatePresence>
            {notifications.slice(0, 2).map((n, idx) => (
              <motion.div 
                key={n.id}
                initial={{ x: -50, opacity: 0, scale: 0.9 }}
                animate={{ x: 0, opacity: 1, scale: 1 }}
                transition={{ delay: idx * 0.1, type: "spring" }}
                className="rounded-[2rem] bg-black/30 p-5 shadow-2xl backdrop-blur-2xl border border-white/10 ring-1 ring-black/50"
              >
                <div className="flex items-center justify-between mb-2">
                  <div className="flex items-center gap-2">
                     <div className="h-5 w-5 bg-white/10 rounded-lg flex items-center justify-center">
                        <MessageSquare className="h-3 w-3 text-white/40" />
                     </div>
                     <span className="text-[9px] font-black uppercase tracking-widest text-white/40">{n.title}</span>
                  </div>
                  <span className="text-[8px] text-white/20 font-black uppercase">Agora</span>
                </div>
                <div className="text-xs font-bold leading-relaxed text-white/90 italic line-clamp-2">
                  {n.body}
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
      </div>

      {/* Footer Controls */}
      <motion.div 
        initial={{ y: 50, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        className="space-y-8"
      >
        <div className="flex items-center justify-between px-4">
           <button className="h-12 w-12 rounded-full bg-white/10 backdrop-blur-3xl border border-white/10 flex items-center justify-center active:scale-90 transition-transform active:bg-white text-white active:text-black">
              <Flashlight className="h-5 w-5" strokeWidth={2.5} />
           </button>
           <button className="h-12 w-12 rounded-full bg-white/10 backdrop-blur-3xl border border-white/10 flex items-center justify-center active:scale-90 transition-transform active:bg-white text-white active:text-black">
              <Camera className="h-5 w-5" strokeWidth={2.5} />
           </button>
        </div>

        <div className="flex flex-col items-center gap-4">
          <button
            type="button"
            onClick={onUnlock}
            className="group relative flex h-20 w-20 items-center justify-center rounded-full bg-white/5 border border-white/10 shadow-2xl backdrop-blur-md active:scale-90 transition-all overflow-hidden"
          >
            <div className="absolute inset-0 bg-gradient-to-t from-white/10 to-transparent opacity-0 group-active:opacity-100 transition-opacity" />
            <motion.div
              animate={{ y: [0, -5, 0] }}
              transition={{ repeat: Infinity, duration: 2 }}
            >
              <Lock className="h-8 w-8 text-white drop-shadow-[0_0_10px_rgba(255,255,255,0.3)]" strokeWidth={2.5} />
            </motion.div>
          </button>
          
          <div className="flex items-center gap-2">
             <div className="h-px w-8 bg-gradient-to-r from-transparent to-white/20" />
             <span className="text-[9px] font-black uppercase tracking-[0.3em] text-white/30 animate-pulse">Deslize para abrir</span>
             <div className="h-px w-8 bg-gradient-to-l from-transparent to-white/20" />
          </div>
        </div>
      </motion.div>
    </div>
  );
}
