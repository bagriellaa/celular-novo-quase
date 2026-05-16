import type { PhoneThemeId } from "./phoneTypes";

export interface PhoneThemeTokens {
  id: PhoneThemeId;
  label: string;
  shellClass: string;
  panelClass: string;
  textClass: string;
  iconGlowClass: string;
}

export const PHONE_THEMES: PhoneThemeTokens[] = [
  {
    id: "obsidian",
    label: "Obsidian",
    shellClass: "from-[#080b14] via-[#0a0f1d] to-[#040812]",
    panelClass: "bg-black/60 backdrop-blur-xl border-white/10 shadow-[0_0_40px_rgba(34,211,238,0.1)]",
    textClass: "text-white/95",
    iconGlowClass: "shadow-[0_4px_12px_rgba(34,211,238,0.2)]",
  },
  {
    id: "veylight",
    label: "Skyline",
    shellClass: "from-[#0f172a] via-[#1e293b] to-[#020617]",
    panelClass: "bg-slate-900/60 backdrop-blur-xl border-white/10 shadow-[0_0_40px_rgba(59,130,246,0.1)]",
    textClass: "text-blue-50/95",
    iconGlowClass: "shadow-[0_4px_12px_rgba(59,130,246,0.2)]",
  },
  {
    id: "toxic",
    label: "Emerald",
    shellClass: "from-[#061a12] via-[#0b2b1e] to-[#020d0a]",
    panelClass: "bg-emerald-950/60 backdrop-blur-xl border-white/10 shadow-[0_0_40px_rgba(16,185,129,0.1)]",
    textClass: "text-emerald-50/95",
    iconGlowClass: "shadow-[0_4px_12px_rgba(16,185,129,0.2)]",
  },
  {
    id: "arconte",
    label: "Royal",
    shellClass: "from-[#1e1030] via-[#2d1b4d] to-[#0f081a]",
    panelClass: "bg-indigo-950/60 backdrop-blur-xl border-white/10 shadow-[0_0_40px_rgba(250,204,21,0.1)]",
    textClass: "text-violet-50/95",
    iconGlowClass: "shadow-[0_4px_12px_rgba(250,204,21,0.2)]",
  },
];

export function findPhoneTheme(themeId: PhoneThemeId) {
  return PHONE_THEMES.find((x) => x.id === themeId) ?? PHONE_THEMES[0];
}
