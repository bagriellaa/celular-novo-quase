import { motion } from "motion/react";
import type { PhoneAppDefinition, PhoneAppId } from "./phoneTypes";

export function PhoneDock({
  apps,
  dockIds,
  onOpen,
}: {
  apps: PhoneAppDefinition[];
  dockIds: PhoneAppId[];
  onOpen: (id: PhoneAppId) => void;
}) {
  const dockApps = dockIds.map((id) => apps.find((a) => a.id === id)).filter(Boolean) as PhoneAppDefinition[];

  return (
    <div className="px-5 mb-6 mt-auto">
      <motion.div 
        initial={{ y: 50, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.2, type: "spring", stiffness: 200, damping: 25 }}
        className="flex justify-around items-center rounded-[2.5rem] bg-zinc-950/30 p-2 shadow-2xl backdrop-blur-2xl border border-white/10 ring-1 ring-black/50"
      >
        {dockApps.map((app) => {
          const Icon = app.icon;
          return (
            <motion.button
              key={app.id}
              whileTap={{ scale: 0.85, y: 5 }}
              transition={{ type: "spring", stiffness: 400, damping: 25 }}
              type="button"
              onClick={() => onOpen(app.id)}
              className="group relative flex h-14 w-14 items-center justify-center rounded-[1.25rem] bg-white/5 text-white transition-all hover:bg-white/10 active:bg-white/20 overflow-hidden"
            >
              {/* Internal Glow on Hover */}
              <div className={`absolute inset-0 opacity-0 group-hover:opacity-10 transition-opacity bg-gradient-to-br ${app.accent.replace('text-', 'from-')}`} />
              
              <Icon className={`h-7 w-7 drop-shadow-[0_2px_10px_rgba(255,255,255,0.2)] ${app.accent} transition-transform group-hover:scale-110`} strokeWidth={2.5} />
              
              {/* Active Indicator Dot */}
              <div className="absolute bottom-1 h-1 w-2 rounded-full bg-white/20 group-hover:bg-white/40 transition-all group-hover:w-4" />
            </motion.button>
          );
        })}
      </motion.div>
    </div>
  );
}
