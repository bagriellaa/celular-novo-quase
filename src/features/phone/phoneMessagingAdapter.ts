import type { PhoneChatConversation, PhoneChatMessage } from "./phoneTypes";

export interface PhoneMessagingAdapter {
  listConversations: (characterId: string) => Promise<PhoneChatConversation[]>;
  listMessages: (characterId: string, conversationId: string) => Promise<PhoneChatMessage[]>;
  sendMessage: (
    characterId: string,
    conversationId: string,
    payload: { body: string; senderId: string },
  ) => Promise<PhoneChatMessage>;
  markAsRead: (characterId: string, conversationId: string) => Promise<void>;
}

/**
 * Stub para futura integracao com Supabase Realtime.
 * O fluxo atual do app usa estado local no PhoneShell.
 */
export const phoneMessagingAdapterStub: PhoneMessagingAdapter = {
  async listConversations() {
    return [];
  },
  async listMessages() {
    return [];
  },
  async sendMessage(_, conversationId, payload) {
    return {
      id: `stub-${Date.now()}`,
      conversationId,
      senderId: payload.senderId,
      body: payload.body,
      createdAtISO: new Date().toISOString(),
      status: "sent",
    };
  },
  async markAsRead() {
    return;
  },
};

