import {
  AppWindowMac,
  Banknote,
  BellDot,
  BookOpenText,
  ContactRound,
  Gamepad2,
  Globe,
  Images,
  MessageCircle,
  PhoneCall,
  ScanText,
  Settings2,
  ShoppingBag,
  Sparkles,
  Tv,
  Vault,
} from "lucide-react";
import type {
  PhoneAppDefinition,
  PhoneAppId,
  PhoneModelDefinition,
  PhoneNotification,
  PhoneWallpaper,
} from "./phoneTypes";

export const PHONE_MODELS: PhoneModelDefinition[] = [
  {
    id: "aurora-a1",
    brand: "Aurora Mobile",
    model: "A1 Pro",
    rarity: "rare",
    frameTone: "gold",
    defaultTheme: "veylight",
    defaultApps: ["messenger", "calls", "contacts", "bank", "video", "social", "news", "settings", "appStore"],
    carrier: "Aurora Telecom",
  },
  {
    id: "nimbus-m3",
    brand: "Nimbus",
    model: "M3",
    rarity: "common",
    frameTone: "carbon",
    defaultTheme: "obsidian",
    defaultApps: ["messenger", "calls", "contacts", "news", "browser", "casino", "settings", "appStore"],
    carrier: "Nimbus Mobile",
  },
  {
    id: "vertex-one",
    brand: "Vertex",
    model: "One",
    rarity: "legendary",
    frameTone: "violet",
    defaultTheme: "arconte",
    defaultApps: ["messenger", "calls", "contacts", "bank", "browser", "puzzle", "settings", "appStore"],
    carrier: "Vertex Wireless",
  },
  {
    id: "solis-lite",
    brand: "Solis",
    model: "Lite",
    rarity: "rare",
    frameTone: "slate",
    defaultTheme: "toxic",
    defaultApps: ["messenger", "calls", "contacts", "shop", "notes", "gallery", "settings", "appStore"],
    carrier: "Solis Connect",
  },
];

export const PHONE_APPS: PhoneAppDefinition[] = [
  { id: "messenger", name: "Messenger", category: "communication", icon: MessageCircle, accent: "text-blue-400", isSystem: true },
  { id: "calls", name: "Telefone", category: "communication", icon: PhoneCall, accent: "text-emerald-400", isSystem: true },
  { id: "contacts", name: "Contatos", category: "utility", icon: ContactRound, accent: "text-orange-400", isSystem: true },
  { id: "bank", name: "Aurora Bank", category: "bank", icon: Banknote, accent: "text-yellow-400", price: 0 },
  { id: "news", name: "Notícias", category: "news", icon: BellDot, accent: "text-rose-400", price: 0 },
  { id: "video", name: "Vídeos", category: "video", icon: Tv, accent: "text-red-500", price: 0 },
  { id: "social", name: "Social", category: "social", icon: Sparkles, accent: "text-violet-400", price: 0 },
  { id: "browser", name: "Navegador", category: "utility", icon: Globe, accent: "text-sky-400", price: 0 },
  { id: "shop", name: "Loja", category: "shop", icon: ShoppingBag, accent: "text-amber-400", price: 0 },
  { id: "casino", name: "Casino", category: "suspicious", icon: Vault, accent: "text-fuchsia-400", price: 0 },
  { id: "gallery", name: "Galeria", category: "utility", icon: Images, accent: "text-indigo-400", price: 0 },
  { id: "notes", name: "Notas", category: "utility", icon: BookOpenText, accent: "text-zinc-300", price: 0 },
  { id: "gamesHub", name: "Jogos", category: "games", icon: Gamepad2, accent: "text-lime-400", price: 0 },
  { id: "puzzle", name: "Enigmas", category: "hidden", icon: ScanText, accent: "text-zinc-500", price: 0 },
  { id: "appStore", name: "App Store", category: "utility", icon: AppWindowMac, accent: "text-cyan-400", isSystem: true },
  { id: "settings", name: "Ajustes", category: "security", icon: Settings2, accent: "text-slate-400", isSystem: true },
];

export const PHONE_WALLPAPERS: PhoneWallpaper[] = [
  {
    id: "deep-void",
    name: "Vácuo Profundo",
    cssBackground: "linear-gradient(180deg, #050510 0%, #0c0c20 50%, #050510 100%)",
  },
  {
    id: "neon-pulse",
    name: "Pulso Neon",
    cssBackground: "radial-gradient(circle at 50% 50%, rgba(34,211,238,0.15) 0%, transparent 70%), linear-gradient(135deg, #080a1a 0%, #1a1b3a 100%)",
  },
  {
    id: "abstract-ember",
    name: "Brasa Abstrata",
    cssBackground: "radial-gradient(circle at 80% 20%, rgba(244,63,94,0.12) 0%, transparent 50%), linear-gradient(160deg, #0a0a12 0%, #1a1215 100%)",
  },
  {
    id: "cyber-punk",
    name: "Cyberpunk",
    cssBackground: "conic-gradient(from 180deg at 50% 50%, #0c0e1a 0deg, #101428 90deg, #0c0e1a 180deg, #101428 270deg, #0c0e1a 360deg)",
  },
];

export const MOCK_NOTIFICATIONS: PhoneNotification[] = [
  {
    id: "n-1",
    appId: "messenger",
    title: "Julia Martins",
    body: "Cheguei no cafe, me avisa quando chegar.",
    atISO: new Date(Date.now() - 4 * 60 * 1000).toISOString(),
    unread: true,
  },
  {
    id: "n-2",
    appId: "bank",
    title: "Aurora Bank",
    body: "Transferencia recebida: +$50.00.",
    atISO: new Date(Date.now() - 12 * 60 * 1000).toISOString(),
    unread: true,
  },
  {
    id: "n-3",
    appId: "news",
    title: "Aurora News",
    body: "Transito intenso na Marginal Norte.",
    atISO: new Date(Date.now() - 38 * 60 * 1000).toISOString(),
    unread: false,
  },
];

export const DEFAULT_DOCK: PhoneAppId[] = ["calls", "messenger", "browser", "appStore"];

export function appById(id: PhoneAppId) {
  return PHONE_APPS.find((x) => x.id === id) ?? PHONE_APPS[0];
}

