import type { LucideIcon } from "lucide-react";

export type PhoneThemeId = "obsidian" | "veylight" | "toxic" | "arconte";

export type PhoneAppCategory =
  | "communication"
  | "bank"
  | "news"
  | "video"
  | "social"
  | "shop"
  | "games"
  | "security"
  | "utility"
  | "suspicious"
  | "hidden";

export type PhoneAppId =
  | "messenger"
  | "calls"
  | "contacts"
  | "bank"
  | "news"
  | "video"
  | "social"
  | "browser"
  | "shop"
  | "casino"
  | "gallery"
  | "notes"
  | "gamesHub"
  | "puzzle"
  | "appStore"
  | "settings";

export interface PhoneAppDefinition {
  id: PhoneAppId;
  name: string;
  category: PhoneAppCategory;
  icon: LucideIcon;
  accent: string;
  isSystem?: boolean;
  price?: number;
}

export interface PhoneModelDefinition {
  id: string;
  brand: string;
  model: string;
  rarity: "common" | "rare" | "legendary";
  frameTone: "slate" | "gold" | "carbon" | "violet";
  defaultTheme: PhoneThemeId;
  defaultApps: PhoneAppId[];
  carrier: string;
}

export interface PhoneNotification {
  id: string;
  appId: PhoneAppId;
  title: string;
  body: string;
  atISO: string;
  unread: boolean;
}

export interface PhoneNotifyInput {
  appId: PhoneAppId;
  title: string;
  body: string;
}

export interface PhoneWallpaper {
  id: string;
  name: string;
  cssBackground: string;
}

export interface PhoneAppRenderProps {
  characterName: string;
  storageScope: string;
  isMasterMode?: boolean;
  onNotify?: (input: PhoneNotifyInput) => void;
}

export interface PhoneChatContact {
  id: string;
  name: string;
  avatarSeed?: string;
}

export interface PhoneChatConversation {
  id: string;
  contactId: string;
  title: string;
  unreadCount: number;
  updatedAtISO: string;
}

export interface PhoneChatMessage {
  id: string;
  conversationId: string;
  senderId: string;
  body: string;
  createdAtISO: string;
  status: "sent" | "delivered" | "read";
}

export interface PhoneBankAccount {
  id: string;
  name: string;
  code: string;
  ownerType: "character" | "npc";
  balance: number;
  creditLimit: number;
}

export interface PhoneBankTransaction {
  id: string;
  type: "credit" | "debit";
  amount: number;
  counterparty: string;
  description: string;
  createdAtISO: string;
  status: "posted" | "pending";
}

export interface PhoneNewsArticle {
  id: string;
  title: string;
  summary: string;
  content: string;
  category: string;
  source: string;
  publishedAtISO: string;
  isBreaking?: boolean;
}

export interface PhoneVideoPost {
  id: string;
  title: string;
  channel: string;
  duration: string;
  views: number;
  publishedAtISO: string;
  tags: string[];
  description: string;
}

export interface PhoneSocialPost {
  id: string;
  author: string;
  handle: string;
  text: string;
  createdAtISO: string;
  likes: number;
  comments: number;
  hashtags: string[];
  isSponsored?: boolean;
}

export interface PhoneBrowserSite {
  id: string;
  url: string;
  title: string;
  summary: string;
  category: string;
  access: "public" | "password" | "restricted";
  content: string;
  passcode?: string;
}

export interface PhoneShopProduct {
  id: string;
  name: string;
  price: number;
  category: string;
  description: string;
  stock: number;
}

export interface PhoneShopOrder {
  id: string;
  itemCount: number;
  total: number;
  status: "paid" | "processing" | "delivered";
  placedAtISO: string;
}
