import type { PhoneChatContact, PhoneChatConversation, PhoneChatMessage } from "./phoneTypes";

export const PHONE_CHAT_SELF_ID = "self";

export const PHONE_CHAT_CONTACTS: PhoneChatContact[] = [
  { id: "camila", name: "Camila Rocha", avatarSeed: "CR" },
  { id: "unknown", name: "Numero Desconhecido", avatarSeed: "?" },
  { id: "tyler", name: "Tyler", avatarSeed: "TY" },
];

export const PHONE_CHAT_CONVERSATIONS: PhoneChatConversation[] = [
  {
    id: "cv-camila",
    contactId: "camila",
    title: "Camila Rocha",
    unreadCount: 1,
    updatedAtISO: new Date(Date.now() - 4 * 60 * 1000).toISOString(),
  },
  {
    id: "cv-unknown",
    contactId: "unknown",
    title: "Numero Desconhecido",
    unreadCount: 2,
    updatedAtISO: new Date(Date.now() - 17 * 60 * 1000).toISOString(),
  },
  {
    id: "cv-tyler",
    contactId: "tyler",
    title: "Tyler",
    unreadCount: 0,
    updatedAtISO: new Date(Date.now() - 38 * 60 * 1000).toISOString(),
  },
];

export const PHONE_CHAT_MESSAGES: PhoneChatMessage[] = [
  {
    id: "m-camila-1",
    conversationId: "cv-camila",
    senderId: "camila",
    body: "Chega em 10 min?",
    createdAtISO: new Date(Date.now() - 8 * 60 * 1000).toISOString(),
    status: "delivered",
  },
  {
    id: "m-camila-2",
    conversationId: "cv-camila",
    senderId: PHONE_CHAT_SELF_ID,
    body: "To saindo agora.",
    createdAtISO: new Date(Date.now() - 5 * 60 * 1000).toISOString(),
    status: "read",
  },
  {
    id: "m-unknown-1",
    conversationId: "cv-unknown",
    senderId: "unknown",
    body: "Entrega confirmada para hoje.",
    createdAtISO: new Date(Date.now() - 20 * 60 * 1000).toISOString(),
    status: "delivered",
  },
  {
    id: "m-unknown-2",
    conversationId: "cv-unknown",
    senderId: "unknown",
    body: "Aguarde novas instrucoes.",
    createdAtISO: new Date(Date.now() - 17 * 60 * 1000).toISOString(),
    status: "delivered",
  },
  {
    id: "m-tyler-1",
    conversationId: "cv-tyler",
    senderId: PHONE_CHAT_SELF_ID,
    body: "Levo o kit e te encontro la.",
    createdAtISO: new Date(Date.now() - 42 * 60 * 1000).toISOString(),
    status: "read",
  },
];

