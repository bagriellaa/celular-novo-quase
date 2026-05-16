import type { PhoneAppId, PhoneThemeId } from "./phoneTypes";

export interface PhoneCharacterSnapshot {
  characterId: string;
  balanceUSD?: number;
  name?: string;
  codename?: string | null;
}

export interface PhoneDeviceSnapshot {
  modelId: string;
  theme: PhoneThemeId;
  wallpaperId: string;
  installedApps: PhoneAppId[];
  provisioned: boolean;
}

export interface PhoneIntegrationAdapter {
  loadDevice: (characterId: string) => Promise<PhoneDeviceSnapshot | null>;
  saveDevice: (characterId: string, snapshot: PhoneDeviceSnapshot) => Promise<void>;
  loadCharacter: (characterId: string) => Promise<PhoneCharacterSnapshot | null>;
}

/**
 * Adapter placeholder para futura integracao com Supabase/ficha.
 * Nesta fase o PhoneOS roda isolado e usa persistencia local.
 */
export const phoneIntegrationStub: PhoneIntegrationAdapter = {
  async loadDevice() {
    return null;
  },
  async saveDevice() {
    return;
  },
  async loadCharacter() {
    return null;
  },
};

