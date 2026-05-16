import { CheckCircle2, Palette, Smartphone, Wallpaper } from "lucide-react";
import { PHONE_MODELS, PHONE_WALLPAPERS } from "./phoneMockData";
import { PHONE_THEMES } from "./phoneTheme";
import type { PhoneModelDefinition, PhoneThemeId, PhoneWallpaper } from "./phoneTypes";

export function PhoneSetupScreen({
  model,
  theme,
  wallpaper,
  onModelChange,
  onThemeChange,
  onWallpaperChange,
  onFinish,
}: {
  model: PhoneModelDefinition;
  theme: PhoneThemeId;
  wallpaper: PhoneWallpaper;
  onModelChange: (modelId: string) => void;
  onThemeChange: (themeId: PhoneThemeId) => void;
  onWallpaperChange: (wallId: string) => void;
  onFinish: () => void;
}) {
  return (
    <div className="flex h-full flex-col px-4 pb-4 pt-8 text-slate-100">
      <div className="mb-4 text-center">
        <div className="mx-auto mb-2 inline-flex h-12 w-12 items-center justify-center rounded-2xl border border-cyan-300/35 bg-cyan-500/10">
          <Smartphone className="h-6 w-6 text-cyan-100" />
        </div>
        <h2 className="text-lg font-semibold">Configurar novo aparelho</h2>
        <p className="text-xs text-slate-300">Escolha as configuracoes iniciais do seu celular.</p>
      </div>

      <div className="space-y-3 overflow-auto pr-1">
        <div className="rounded-xl border border-white/15 bg-black/25 p-3">
          <div className="mb-2 flex items-center gap-2 text-xs font-mono uppercase tracking-widest text-cyan-200">
            <Smartphone className="h-3.5 w-3.5" />
            Modelo
          </div>
          <select
            value={model.id}
            onChange={(e) => onModelChange(e.target.value)}
            className="w-full rounded-lg border border-white/15 bg-[#0a1323] px-2 py-2 text-sm text-slate-100"
          >
            {PHONE_MODELS.map((m) => (
              <option key={m.id} value={m.id}>
                {m.brand} {m.model}
              </option>
            ))}
          </select>
        </div>

        <div className="rounded-xl border border-white/15 bg-black/25 p-3">
          <div className="mb-2 flex items-center gap-2 text-xs font-mono uppercase tracking-widest text-cyan-200">
            <Palette className="h-3.5 w-3.5" />
            Tema
          </div>
          <div className="grid grid-cols-2 gap-2">
            {PHONE_THEMES.map((t) => (
              <button
                key={t.id}
                type="button"
                onClick={() => onThemeChange(t.id)}
                className={`rounded-lg border px-2 py-2 text-xs ${
                  theme === t.id
                    ? "border-cyan-300/45 bg-cyan-500/15 text-cyan-100"
                    : "border-white/15 bg-black/25 text-slate-300"
                }`}
              >
                {t.label}
              </button>
            ))}
          </div>
        </div>

        <div className="rounded-xl border border-white/15 bg-black/25 p-3">
          <div className="mb-2 flex items-center gap-2 text-xs font-mono uppercase tracking-widest text-cyan-200">
            <Wallpaper className="h-3.5 w-3.5" />
            Wallpaper
          </div>
          <div className="grid grid-cols-3 gap-2">
            {PHONE_WALLPAPERS.map((w) => (
              <button
                key={w.id}
                type="button"
                onClick={() => onWallpaperChange(w.id)}
                className={`overflow-hidden rounded-lg border text-left text-[10px] ${
                  wallpaper.id === w.id ? "border-cyan-300/45" : "border-white/20"
                }`}
              >
                <span className="block h-10" style={{ background: w.cssBackground }} />
                <span className="block truncate px-1.5 py-1 text-slate-300">{w.name}</span>
              </button>
            ))}
          </div>
        </div>
      </div>

      <button
        type="button"
        onClick={onFinish}
        className="mt-4 rounded-xl border border-emerald-300/35 bg-emerald-500/15 px-3 py-2 text-sm font-semibold text-emerald-100"
      >
        <CheckCircle2 className="mr-1 inline h-4 w-4" />
        Finalizar configuracao
      </button>
    </div>
  );
}

