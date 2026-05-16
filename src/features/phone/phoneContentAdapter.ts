import type {
  PhoneBrowserSite,
  PhoneNewsArticle,
  PhoneShopOrder,
  PhoneShopProduct,
  PhoneSocialPost,
  PhoneVideoPost,
} from "./phoneTypes";

export interface PhoneContentAdapter {
  listNews: (characterId: string) => Promise<PhoneNewsArticle[]>;
  listVideos: (characterId: string) => Promise<PhoneVideoPost[]>;
  listSocialPosts: (characterId: string) => Promise<PhoneSocialPost[]>;
  listBrowserSites: (characterId: string) => Promise<PhoneBrowserSite[]>;
  listShopProducts: (characterId: string) => Promise<PhoneShopProduct[]>;
  listShopOrders: (characterId: string) => Promise<PhoneShopOrder[]>;
  createSocialPost: (
    characterId: string,
    payload: { author: string; handle: string; text: string; hashtags: string[] },
  ) => Promise<PhoneSocialPost>;
  createShopOrder: (
    characterId: string,
    payload: { itemCount: number; total: number },
  ) => Promise<PhoneShopOrder>;
}

/**
 * Stub para futura integracao com conteudo dinamico via Supabase/painel da mestra.
 */
export const phoneContentAdapterStub: PhoneContentAdapter = {
  async listNews() {
    return [];
  },
  async listVideos() {
    return [];
  },
  async listSocialPosts() {
    return [];
  },
  async listBrowserSites() {
    return [];
  },
  async listShopProducts() {
    return [];
  },
  async listShopOrders() {
    return [];
  },
  async createSocialPost(_, payload) {
    return {
      id: `social-stub-${Date.now()}`,
      author: payload.author,
      handle: payload.handle,
      text: payload.text,
      createdAtISO: new Date().toISOString(),
      likes: 0,
      comments: 0,
      hashtags: payload.hashtags,
    };
  },
  async createShopOrder(_, payload) {
    return {
      id: `order-stub-${Date.now()}`,
      itemCount: payload.itemCount,
      total: payload.total,
      status: "paid",
      placedAtISO: new Date().toISOString(),
    };
  },
};
