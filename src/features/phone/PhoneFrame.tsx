import type { ReactNode } from "react";
import type { PhoneModelDefinition } from "./phoneTypes";

function frameToneClass(model: PhoneModelDefinition) {
  if (model.frameTone === "gold") return "from-amber-100/30 via-yellow-600/20 to-amber-900/40 border-yellow-500/50";
  if (model.frameTone === "carbon") return "from-zinc-100/20 via-neutral-700/10 to-stone-900/50 border-neutral-600/40";
  if (model.frameTone === "violet") return "from-purple-100/20 via-violet-800/10 to-indigo-900/50 border-violet-500/40";
  return "from-slate-100/20 via-slate-600/10 to-slate-900/50 border-slate-500/40";
}

export function PhoneFrame({
  model,
  children,
}: {
  model: PhoneModelDefinition;
  children: ReactNode;
}) {
  return (
    <div className={`relative mx-auto w-[340px] max-w-[92vw] rounded-[3.2rem] border-[10px] bg-gradient-to-b p-0 shadow-2xl transition-all duration-700 ${frameToneClass(model)}`}>
      {/* Physical Buttons */}
      <div className="absolute -left-[12px] top-24 h-12 w-[3px] rounded-r-md bg-inherit opacity-80" />
      <div className="absolute -left-[12px] top-40 h-16 w-[3px] rounded-r-md bg-inherit opacity-80" />
      <div className="absolute -right-[12px] top-32 h-20 w-[3px] rounded-l-md bg-inherit opacity-80" />

      <div className="relative overflow-hidden rounded-[2.6rem] bg-black shadow-inner">
        {/* Dynamic Island / Notch */}
        <div className="pointer-events-none absolute left-1/2 top-4 z-40 h-6 w-28 -translate-x-1/2 rounded-full bg-black shadow-lg ring-1 ring-inset ring-white/5" />
        
        {/* Content Container */}
        <div className="h-[680px] w-full">{children}</div>
        
        {/* Home Indicator */}
        <div className="pointer-events-none absolute bottom-1.5 left-1/2 z-40 h-1 w-32 -translate-x-1/2 rounded-full bg-white/30 backdrop-blur-md" />
      </div>

      {/* Screen Glare Refraction */}
      <div className="pointer-events-none absolute inset-0 rounded-[3.2rem] bg-gradient-to-tr from-transparent via-white/5 to-transparent opacity-30" />
    </div>
  );
}

