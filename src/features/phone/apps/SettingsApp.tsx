import { PhoneSettings } from "../PhoneSettings";
import type { PhoneModelDefinition, PhoneThemeId, PhoneWallpaper } from "../phoneTypes";

export function SettingsApp({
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
  return (
    <PhoneSettings
      model={model}
      theme={theme}
      wallpaper={wallpaper}
      isMasterMode={isMasterMode}
      onModelChange={onModelChange}
      onThemeChange={onThemeChange}
      onWallpaperChange={onWallpaperChange}
      onMasterModeChange={onMasterModeChange}
    />
  );
}

