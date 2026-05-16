import type { PhoneBankAccount, PhoneBankTransaction } from "./phoneTypes";

export interface PhoneBankAdapter {
  loadPrimaryAccount: (characterId: string) => Promise<PhoneBankAccount | null>;
  listNpcAccounts: (characterId: string) => Promise<PhoneBankAccount[]>;
  listTransactions: (characterId: string) => Promise<PhoneBankTransaction[]>;
  transfer: (
    characterId: string,
    payload: {
      toCode: string;
      amount: number;
      description?: string;
    },
  ) => Promise<PhoneBankTransaction>;
}

/**
 * Stub para futura integracao com saldo real da ficha e transacoes em Supabase.
 */
export const phoneBankAdapterStub: PhoneBankAdapter = {
  async loadPrimaryAccount() {
    return null;
  },
  async listNpcAccounts() {
    return [];
  },
  async listTransactions() {
    return [];
  },
  async transfer(_, payload) {
    return {
      id: `txn-stub-${Date.now()}`,
      type: "debit",
      amount: payload.amount,
      counterparty: payload.toCode,
      description: payload.description || "Transferencia",
      createdAtISO: new Date().toISOString(),
      status: "posted",
    };
  },
};
