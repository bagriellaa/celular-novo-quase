import { useMemo, useState } from "react";
import { 
  ArrowDownLeft, 
  ArrowUpRight, 
  Banknote, 
  Landmark, 
  SendHorizontal, 
  CreditCard, 
  Wallet, 
  History, 
  Search,
  ReceiptText,
  ShieldCheck,
  Pizza,
  Car,
  ShoppingBag,
  Zap,
  Gamepad2
} from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import { useScrollDrag } from "../useScrollDrag";
import { PHONE_BANK_NPC_ACCOUNTS, PHONE_BANK_PRIMARY_ACCOUNT, PHONE_BANK_TRANSACTIONS } from "../phoneBankMock";
import { usePhoneScopedState } from "../phoneScopedStorage";
import type { PhoneAppRenderProps, PhoneBankTransaction, PhoneNotifyInput } from "../phoneTypes";

type BankTab = "overview" | "transfer" | "statement";

function formatMoney(amount: number) {
  return amount.toLocaleString("en-US", {
    style: "currency",
    currency: "USD",
    minimumFractionDigits: 2,
  });
}

function getCategoryIcon(description: string) {
  const desc = description.toLowerCase();
  if (desc.includes("food") || desc.includes("pizza") || desc.includes("cafe")) return <Pizza className="h-4 w-4" />;
  if (desc.includes("transport") || desc.includes("uber") || desc.includes("taxi")) return <Car className="h-4 w-4" />;
  if (desc.includes("shop") || desc.includes("store") || desc.includes("mercado")) return <ShoppingBag className="h-4 w-4" />;
  if (desc.includes("energy") || desc.includes("luz") || desc.includes("zap")) return <Zap className="h-4 w-4" />;
  if (desc.includes("game") || desc.includes("bet") || desc.includes("casino")) return <Gamepad2 className="h-4 w-4" />;
  return <Banknote className="h-4 w-4" />;
}

export function BankApp({
  storageScope,
  isMasterMode,
  onNotify,
}: PhoneAppRenderProps) {
  const [tab, setTab] = useState<BankTab>("overview");
  const [balance, setBalance] = usePhoneScopedState<number>(storageScope, "bank.balance", PHONE_BANK_PRIMARY_ACCOUNT.balance);
  const [transactions, setTransactions] = usePhoneScopedState<PhoneBankTransaction[]>(storageScope, "bank.transactions", PHONE_BANK_TRANSACTIONS);
  const [targetCode, setTargetCode] = useState(PHONE_BANK_NPC_ACCOUNTS[0]?.code || "");
  const [amount, setAmount] = useState("");
  const [description, setDescription] = useState("Transferência");
  const [feedback, setFeedback] = useState<{ text: string; type: "success" | "error" } | null>(null);
  const [searchQuery, setSearchQuery] = useState("");
  const [savings, setSavings] = usePhoneScopedState<number>(storageScope, "bank.savings", 5000);

  const filteredTransactions = useMemo(() => {
    return transactions.filter(tx => 
      tx.counterparty.toLowerCase().includes(searchQuery.toLowerCase()) ||
      tx.description.toLowerCase().includes(searchQuery.toLowerCase())
    );
  }, [transactions, searchQuery]);

  const [masterAmount, setMasterAmount] = useState("");

  const creditAvailable = PHONE_BANK_PRIMARY_ACCOUNT.creditLimit;

  const handleTransferToSavings = () => {
    const val = parseFloat(amount);
    if (isNaN(val) || val <= 0 || val > balance) return;
    setBalance(b => b - val);
    setSavings(s => s + val);
    setAmount("");
    setFeedback({ text: `R$ ${val.toFixed(2)} movido para Poupança.`, type: "success" });
  };

  const handleMasterDeposit = () => {
    const val = parseFloat(masterAmount);
    if (isNaN(val)) return;
    setBalance(prev => prev + val);
    const newTx: PhoneBankTransaction = {
      id: `m-dep-${Date.now()}`,
      type: "credit",
      amount: val,
      counterparty: "SYSTEM_ADJUST",
      description: "Ajuste de Saldo (Mestra)",
      createdAtISO: new Date().toISOString(),
      status: "posted"
    };
    setTransactions(prev => [newTx, ...prev]);
    setMasterAmount("");
    setFeedback({ text: `Saldo de ${formatMoney(val)} injetado com sucesso.`, type: "success" });
  };

  const handleTransfer = () => {
    const parsed = Number(amount.replace(",", "."));
    if (!Number.isFinite(parsed) || parsed <= 0) {
      setFeedback({ text: "Valor inválido para transferência.", type: "error" });
      return;
    }
    if (parsed > (balance + creditAvailable)) {
      setFeedback({ text: "Saldo e limite insuficientes.", type: "error" });
      return;
    }

    const target = PHONE_BANK_NPC_ACCOUNTS.find(a => a.code === targetCode);
    const counterparty = target ? `${target.name} (${target.code})` : targetCode;

    const nextTx: PhoneBankTransaction = {
      id: `txn-${Date.now()}`,
      type: "debit",
      amount: parsed,
      counterparty,
      description: description || "Transferência",
      createdAtISO: new Date().toISOString(),
      status: "posted",
    };

    setBalance(prev => prev - parsed);
    setTransactions(prev => [nextTx, ...prev]);
    setAmount("");
    setFeedback({ text: `Transferência de ${formatMoney(parsed)} enviada.`, type: "success" });
    onNotify?.({
      appId: "bank",
      title: "Pagamento Concluído",
      body: `Você enviou ${formatMoney(parsed)} para ${counterparty}.`,
    });
    setTimeout(() => setTab("statement"), 1500);
  };

  const { ref: scrollRef, props: scrollProps } = useScrollDrag();

  return (
    <div className="flex h-full flex-col gap-4 text-white select-none">
      {/* Aurora Bank Card */}
      <motion.div 
        initial={{ y: -20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        className="relative h-44 w-full overflow-hidden rounded-[2rem] bg-gradient-to-br from-blue-700 via-blue-900 to-indigo-950 p-6 shadow-2xl ring-1 ring-white/20"
      >
        <div className="absolute -right-10 -top-10 h-40 w-40 rounded-full bg-white/5 blur-3xl" />
        <div className="relative z-10 flex h-full flex-col justify-between">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <div className="h-8 w-8 rounded bg-gradient-to-br from-yellow-400 to-yellow-600 shadow-lg" />
              <span className="text-xs font-black uppercase tracking-[0.3em] text-white/50">Aurora Gold</span>
            </div>
            <Landmark className="h-6 w-6 text-white/20" />
          </div>
          
          <div>
            <div className="text-[10px] font-bold uppercase tracking-widest text-white/40">Saldo em Conta</div>
            <div className="text-3xl font-black tracking-tighter">{formatMoney(balance)}</div>
          </div>

          <div className="flex items-center justify-between">
            <div className="text-[10px] font-mono tracking-widest text-white/60">•••• •••• •••• {PHONE_BANK_PRIMARY_ACCOUNT.code.slice(-4)}</div>
            <div className="text-[10px] font-bold uppercase text-yellow-400/80">Premium Member</div>
          </div>
        </div>
      </motion.div>

      {/* Quick Actions */}
      <div className="flex justify-between gap-2 px-2">
        <button 
          onClick={() => setTab("transfer")}
          className={`flex flex-col items-center gap-2 rounded-2xl p-3 transition-colors ${tab === "transfer" ? "bg-white/10 text-white" : "text-white/40 hover:bg-white/5"}`}
        >
          <div className="grid h-10 w-10 place-items-center rounded-full bg-blue-500/20 text-blue-400">
            <SendHorizontal className="h-5 w-5" />
          </div>
          <span className="text-[10px] font-bold uppercase tracking-wider">Enviar</span>
        </button>
        <button 
          onClick={() => setTab("overview")}
          className={`flex flex-col items-center gap-2 rounded-2xl p-3 transition-colors ${tab === "overview" ? "bg-white/10 text-white" : "text-white/40 hover:bg-white/5"}`}
        >
          <div className="grid h-10 w-10 place-items-center rounded-full bg-emerald-500/20 text-emerald-400">
            <Wallet className="h-5 w-5" />
          </div>
          <span className="text-[10px] font-bold uppercase tracking-wider">Conta</span>
        </button>
        <button 
          onClick={() => setTab("statement")}
          className={`flex flex-col items-center gap-2 rounded-2xl p-3 transition-colors ${tab === "statement" ? "bg-white/10 text-white" : "text-white/40 hover:bg-white/5"}`}
        >
          <div className="grid h-10 w-10 place-items-center rounded-full bg-yellow-500/20 text-yellow-400">
            <History className="h-5 w-5" />
          </div>
          <span className="text-[10px] font-bold uppercase tracking-wider">Extrato</span>
        </button>
      </div>

      {/* Main Content Area */}
      <div 
        ref={scrollRef}
        {...scrollProps}
        className="flex-1 overflow-auto bg-white/5 p-4 rounded-t-[2.5rem] ring-1 ring-white/10 shadow-inner no-scrollbar cursor-grab active:cursor-grabbing phone-app-scroll"
      >
        {feedback && (
          <motion.div 
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            className={`mb-4 rounded-2xl p-3 text-center text-[10px] font-bold uppercase tracking-widest ${feedback.type === "success" ? "bg-emerald-500/10 text-emerald-400" : "bg-rose-500/10 text-rose-400"}`}
          >
            {feedback.text}
          </motion.div>
        )}

        {tab === "overview" && (
          <div className="space-y-4">
            <div className="grid grid-cols-2 gap-3">
              <div className="rounded-2xl bg-white/5 p-4 ring-1 ring-white/10">
                <span className="text-[9px] font-black uppercase text-white/30">Total Disponível</span>
                <div className="mt-1 text-lg font-bold">{formatMoney(balance + creditAvailable)}</div>
              </div>
              <div className="rounded-2xl bg-white/5 p-4 ring-1 ring-white/10">
                <span className="text-[9px] font-black uppercase text-white/30">Poupança</span>
                <div className="mt-1 text-lg font-bold text-emerald-400">{formatMoney(savings)}</div>
              </div>
            </div>

            <div className="space-y-3">
              <div className="flex items-center justify-between px-2">
                <span className="text-[10px] font-black uppercase tracking-widest text-white/30">Recentes</span>
                <button onClick={() => setTab("statement")} className="text-[10px] font-bold text-blue-400">Ver todos</button>
              </div>
              {transactions.slice(0, 4).map(tx => (
                <div key={tx.id} className="flex items-center justify-between rounded-2xl bg-white/5 p-3 ring-1 ring-white/10">
                  <div className="flex items-center gap-3">
                    <div className="grid h-10 w-10 place-items-center rounded-full bg-white/5 text-white/80">
                      {getCategoryIcon(tx.description)}
                    </div>
                    <div>
                      <div className="text-xs font-bold text-white/90 truncate max-w-[120px]">{tx.counterparty}</div>
                      <div className="text-[9px] text-white/40">{tx.description}</div>
                    </div>
                  </div>
                  <div className={`text-xs font-black ${tx.type === "credit" ? "text-emerald-400" : "text-white"}`}>
                    {tx.type === "credit" ? "+" : "-"}{formatMoney(tx.amount)}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {tab === "transfer" && (
          <div className="space-y-4">
            <div className="rounded-3xl bg-white/5 p-6 ring-1 ring-white/10">
              <span className="text-[10px] font-black uppercase tracking-widest text-white/40">Enviar Dinheiro</span>
              <div className="mt-4 space-y-4">
                <div className="space-y-1">
                  <label className="text-[9px] font-bold text-white/30 uppercase ml-2">Destinatário</label>
                  <select 
                    value={targetCode}
                    onChange={(e) => setTargetCode(e.target.value)}
                    className="w-full rounded-2xl bg-white/5 p-4 text-sm font-bold text-white outline-none ring-1 ring-white/10 focus:ring-blue-500/50"
                  >
                    {PHONE_BANK_NPC_ACCOUNTS.map(a => (
                      <option key={a.id} value={a.code} className="bg-zinc-900">{a.name} ({a.code})</option>
                    ))}
                  </select>
                </div>

                <div className="space-y-1">
                  <label className="text-[9px] font-bold text-white/30 uppercase ml-2">Valor do Envio</label>
                  <div className="relative">
                    <span className="absolute left-4 top-1/2 -translate-y-1/2 text-lg font-black text-white/20">$</span>
                    <input 
                      type="number"
                      value={amount}
                      onChange={(e) => setAmount(e.target.value)}
                      placeholder="0.00"
                      className="w-full rounded-2xl bg-white/5 p-4 pl-10 text-2xl font-black text-white outline-none ring-1 ring-white/10 focus:ring-blue-500/50"
                    />
                  </div>
                </div>

                <button 
                  onClick={handleTransfer}
                  className="w-full rounded-2xl bg-blue-600 py-4 text-sm font-black uppercase tracking-widest shadow-xl shadow-blue-600/30 active:scale-95 transition-all"
                >
                  Confirmar Envio
                </button>
              </div>
            </div>
          </div>
        )}

        {tab === "statement" && (
          <div className="space-y-3">
            <div className="px-2 mb-4 space-y-3">
               <div className="relative">
                 <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-white/20" />
                 <input 
                   value={searchQuery}
                   onChange={e => setSearchQuery(e.target.value)}
                   placeholder="Pesquisar recibo ou loja..."
                   className="w-full bg-white/5 rounded-xl py-3 pl-10 pr-4 text-xs font-bold ring-1 ring-white/10 outline-none focus:ring-blue-500/50"
                 />
               </div>
               <span className="block text-[10px] font-black uppercase tracking-widest text-white/30">Lançamentos</span>
            </div>
            {filteredTransactions.map(tx => (
              <div key={tx.id} className="flex items-center justify-between rounded-2xl bg-white/5 p-4 ring-1 ring-white/10">
                <div className="flex items-center gap-4">
                  <div className={`grid h-12 w-12 place-items-center rounded-full bg-white/5 ${tx.type === "credit" ? "text-emerald-400" : "text-white/80"}`}>
                    {getCategoryIcon(tx.description)}
                  </div>
                  <div className="min-w-0">
                    <div className="text-sm font-bold text-white/90 truncate max-w-[140px]">{tx.counterparty}</div>
                    <div className="text-[10px] text-white/40">{new Date(tx.createdAtISO).toLocaleDateString("pt-BR")} • {tx.description}</div>
                  </div>
                </div>
                <div className={`text-sm font-black ${tx.type === "credit" ? "text-emerald-400" : "text-white"}`}>
                  {tx.type === "credit" ? "+" : "-"}{formatMoney(tx.amount)}
                </div>
              </div>
            ))}
          </div>
        )}

        {isMasterMode && (
          <div className="mt-8 rounded-3xl border border-dashed border-blue-500/30 bg-blue-500/5 p-6 mb-8">
            <div className="flex items-center gap-2 mb-4">
              <ShieldCheck className="h-4 w-4 text-blue-400" />
              <span className="text-[10px] font-black uppercase text-blue-400 tracking-widest">Master Console</span>
            </div>
            <div className="space-y-4">
              <input 
                type="number"
                value={masterAmount}
                onChange={(e) => setMasterAmount(e.target.value)}
                placeholder="Injetar saldo..."
                className="w-full rounded-xl bg-black/40 p-3 text-xs outline-none ring-1 ring-white/10"
              />
              <button 
                onClick={handleMasterDeposit}
                className="w-full rounded-xl bg-blue-600 py-3 text-[10px] font-black uppercase tracking-widest"
              >
                Executar Injeção
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
