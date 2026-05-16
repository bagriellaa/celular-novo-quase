import { motion } from "motion/react";
import { useScrollDrag } from "./useScrollDrag";
import type { PhoneAppDefinition } from "./phoneTypes";

export function PhoneAppGrid({
  apps,
  onOpen,
}: {
  apps: PhoneAppDefinition[];
  onOpen: (id: PhoneAppDefinition["id"]) => void;
}) {
  const { ref: scrollRef, props: scrollProps } = useScrollDrag();

  return (
    <div 
      ref={scrollRef}
      {...scrollProps}
      className="grid grid-cols-4 gap-y-7 gap-x-4 px-6 py-4 flex-1 overflow-y-auto no-scrollbar cursor-grab active:cursor-grabbing select-none phone-app-scroll"
    >
      {apps.map((app, idx) => {
        const Icon = app.icon;
        // Simple logic for unread badges - in a real app this would come from state
        const hasUnread = ["messenger", "calls", "social"].includes(app.id);

        return (
          <motion.button
            key={app.id}
            initial={{ opacity: 0, y: 20, scale: 0.5 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ 
              delay: idx * 0.03, 
              type: "spring", 
              stiffness: 260, 
              damping: 20 
            }}
            whileTap={{ scale: 0.9, rotate: -2 }}
            type="button"
            onClick={() => onOpen(app.id)}
            className="group flex flex-col items-center gap-2 focus:outline-none relative"
          >
            <div className="relative">
              {/* Icon Container */}
              <div 
                className={`relative grid h-14 w-14 place-items-center rounded-[1.25rem] bg-zinc-900/40 backdrop-blur-xl border border-white/10 shadow-2xl transition-all duration-300 group-hover:border-white/30 group-hover:translate-y-[-2px]`}
              >
                {/* Glow Background */}
                <div className={`absolute inset-2 blur-xl opacity-20 ${app.accent} rounded-full group-hover:opacity-40 transition-opacity`} />
                
                <Icon className={`h-7 w-7 drop-shadow-md z-10 ${app.accent} transition-transform group-hover:scale-110`} strokeWidth={2.5} />
              </div>

              {/* Notification Badge */}
              {hasUnread && (
                <motion.div 
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  className="absolute -top-1 -right-1 h-4 w-4 bg-red-600 rounded-full border-2 border-white shadow-lg z-20 flex items-center justify-center"
                >
                   <div className="h-1 w-1 bg-white rounded-full animate-ping" />
                </motion.div>
              )}
            </div>

            {/* App Name */}
            <span className="max-w-[72px] truncate text-[9px] font-black uppercase tracking-widest text-white drop-shadow-[0_2px_4px_rgba(0,0,0,0.8)] opacity-70 group-hover:opacity-100 transition-opacity">
              {app.name}
            </span>
          </motion.button>
        );
      })}
    </div>
  );
}
