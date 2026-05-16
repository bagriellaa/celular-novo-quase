import type { PhoneBankAccount, PhoneBankTransaction } from "./phoneTypes";

export const PHONE_BANK_PRIMARY_ACCOUNT: PhoneBankAccount = {
  id: "acct-self-001",
  name: "Conta principal",
  code: "AUR-2041",
  ownerType: "character",
  balance: 12640,
  creditLimit: 4000,
};

export const PHONE_BANK_NPC_ACCOUNTS: PhoneBankAccount[] = [
  {
    id: "acct-npc-cityhall",
    name: "City Hall Services",
    code: "ACC-7782",
    ownerType: "npc",
    balance: 999999,
    creditLimit: 0,
  },
  {
    id: "acct-npc-logistics",
    name: "North Logistics",
    code: "NLG-5109",
    ownerType: "npc",
    balance: 999999,
    creditLimit: 0,
  },
  {
    id: "acct-npc-auroramarket",
    name: "Aurora Market",
    code: "AUM-3341",
    ownerType: "npc",
    balance: 999999,
    creditLimit: 0,
  },
];

export const PHONE_BANK_TRANSACTIONS: PhoneBankTransaction[] = [
  {
    id: "txn-1",
    type: "credit",
    amount: 50,
    counterparty: "City Hall Services (ACC-7782)",
    description: "Reembolso de taxa",
    createdAtISO: new Date(Date.now() - 80 * 60 * 1000).toISOString(),
    status: "posted",
  },
  {
    id: "txn-2",
    type: "debit",
    amount: 139.9,
    counterparty: "Aurora Market (AUM-3341)",
    description: "Compra no app de loja",
    createdAtISO: new Date(Date.now() - 4 * 60 * 60 * 1000).toISOString(),
    status: "posted",
  },
  {
    id: "txn-3",
    type: "debit",
    amount: 18,
    counterparty: "MetroPass",
    description: "Passagem",
    createdAtISO: new Date(Date.now() - 12 * 60 * 60 * 1000).toISOString(),
    status: "posted",
  },
];
