import { BellRing, Check, Trash2, X } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import { appById } from "./phoneMockData";
import { useScrollDrag } from "./useScrollDrag";
import type { PhoneNotification } from "./phoneTypes";

export function PhoneNotificationCenter({
  notifications,
  onClose,
  onMarkAllRead,
}: {
  notifications: PhoneNotification[];
  onClose: () => void;
  onMarkAllRead: () => void;
}) {
  const { ref: scrollRef, props: scrollProps } = useScrollDrag();

  return (
    <motion.div 
      initial={{ x: -400, opacity: 0 }}
      animate={{ x: 0, opacity: 1 }}
      exit={{ x: -400, opacity: 0 }}
      transition={{ type: "spring", damping: 25, stiffness: 200 }}
      className="absolute inset-0 z-[120] bg-black/40 backdrop-blur-md select-none"
    >
      <button type="button" aria-label="Fechar notificacoes" onClick={onClose} className="absolute inset-0" />
      
      <div className="absolute inset-x-4 top-16 bottom-20 flex flex-col gap-6 p-4">
        <div className="flex items-center justify-between pointer-events-auto">
          <div className="flex items-center gap-3">
             <div className="h-10 w-10 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center">
                <BellRing className="h-5 w-5 text-white/50" />
             </div>
             <h2 className="text-xl font-black italic tracking-tighter uppercase">Notificações</h2>
          </div>
          <button 
            onClick={onMarkAllRead}
            className="h-10 w-10 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-white/40 hover:text-white"
          >
            <Check className="h-5 w-5" />
          </button>
        </div>

        <div 
          ref={scrollRef}
          {...scrollProps}
          className="flex-1 overflow-auto no-scrollbar space-y-3 pointer-events-auto cursor-grab active:cursor-grabbing phone-app-scroll"
        >
          <AnimatePresence mode="popLayout">
            {notifications.map((n) => {
              const app = appById(n.appId);
              const Icon = app.icon;
              return (
                <motion.div 
                  key={n.id} 
                  layout
                  initial={{ opacity: 0, scale: 0.9, y: 20 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.9, x: -50 }}
                  className={`rounded-[2rem] bg-zinc-900/80 p-5 shadow-xl border relative overflow-hidden ${n.unread ? "border-white/20" : "border-white/5"}`}
                >
                  {n.unread && <div className="absolute top-0 right-0 h-10 w-10 bg-blue-500/10 rounded-bl-full border-b border-l border-blue-500/20" />}
                  
                  <div className="flex items-center justify-between mb-2">
                    <div className="flex items-center gap-2">
                       <Icon className={`h-4 w-4 ${app.accent}`} />
                       <span className="text-[9px] font-black uppercase tracking-widest text-white/40">{app.name}</span>
                    </div>
                    <span className="text-[8px] text-white/20 font-black uppercase">
                       {new Date(n.atISO).toLocaleTimeString("pt-BR", { hour: "2-digit", minute: "2-digit" })}
                    </span>
                  </div>
                  
                  <div className="text-sm font-black italic tracking-tighter uppercase mb-1">{n.title}</div>
                  <div className="text-xs text-white/60 italic leading-relaxed">{n.body}</div>
                </motion.div>
              );
            })}
          </AnimatePresence>

          {notifications.length === 0 && (
            <div className="py-20 text-center opacity-20">
               <span className="text-[10px] font-black uppercase tracking-widest">Tudo limpo por aqui</span>
            </div>
          )}
        </div>

        <button 
          onClick={onClose}
          className="w-full py-4 bg-white/5 rounded-2xl text-[10px] font-black uppercase tracking-widest text-white/20 pointer-events-auto"
        >
          Toque para fechar
        </button>
      </div>
    </motion.div>
  );
}
