import { PHONE_APPS, PHONE_MODELS, PHONE_WALLPAPERS } from "./phoneMockData";
import { PHONE_THEMES } from "./phoneTheme";
import type { PhoneAppId, PhoneThemeId } from "./phoneTypes";

const STORAGE_KEY = "eter-phone-v1";
const SCOPED_PREFIX = "eter-phone-prefs-v1";

function normalizeScope(scope: string) {
  return scope.trim().toLowerCase().replace(/[^a-z0-9_-]/g, "_") || "anon";
}

function scopedKey(scope?: string) {
  if (!scope) return STORAGE_KEY;
  return `${SCOPED_PREFIX}:${normalizeScope(scope)}`;
}

export interface PhoneLocalPrefs {
  modelId: string;
  theme: PhoneThemeId;
  wallpaperId: string;
  installedApps: PhoneAppId[];
  provisioned: boolean;
}

function validAppIds(ids: string[]): PhoneAppId[] {
  const appSet = new Set(PHONE_APPS.map((a) => a.id));
  return ids.filter((id): id is PhoneAppId => appSet.has(id as PhoneAppId));
}

export function loadPhonePrefs(scope?: string): PhoneLocalPrefs | null {
  if (typeof window === "undefined") return null;
  try {
    const primaryKey = scopedKey(scope);
    const raw = window.localStorage.getItem(primaryKey);
    const legacyRaw = !raw && scope ? window.localStorage.getItem(STORAGE_KEY) : null;
    const source = raw || legacyRaw;
    if (!source) return null;
    const parsed = JSON.parse(source) as Partial<PhoneLocalPrefs>;
    const modelOk = typeof parsed.modelId === "string" && PHONE_MODELS.some((m) => m.id === parsed.modelId);
    const themeOk = typeof parsed.theme === "string" && PHONE_THEMES.some((t) => t.id === parsed.theme);
    const wallpaperOk =
      typeof parsed.wallpaperId === "string" && PHONE_WALLPAPERS.some((w) => w.id === parsed.wallpaperId);
    const apps = Array.isArray(parsed.installedApps) ? validAppIds(parsed.installedApps) : [];
    if (!modelOk || !themeOk || !wallpaperOk) return null;
    return {
      modelId: parsed.modelId!,
      theme: parsed.theme as PhoneThemeId,
      wallpaperId: parsed.wallpaperId!,
      installedApps: apps,
      provisioned: typeof parsed.provisioned === "boolean" ? parsed.provisioned : true,
    };
  } catch {
    return null;
  }
}

export function savePhonePrefs(prefs: PhoneLocalPrefs) {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(prefs));
  } catch {
    // localStorage pode falhar em modo privado/quota cheia; ignorar.
  }
}

export function saveScopedPhonePrefs(prefs: PhoneLocalPrefs, scope?: string) {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.setItem(scopedKey(scope), JSON.stringify(prefs));
  } catch {
    // localStorage pode falhar em modo privado/quota cheia; ignorar.
  }
}

export function clearPhonePrefs(scope?: string) {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.removeItem(scopedKey(scope));
    if (scope) {
      window.localStorage.removeItem(STORAGE_KEY);
    }
  } catch {
    // ignore
  }
}
