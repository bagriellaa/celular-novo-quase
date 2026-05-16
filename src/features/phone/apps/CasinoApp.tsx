import { useMemo, useState, useEffect } from "react";
import { Dice5, Sparkles, Trophy, History, Coins, Zap } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import { useScrollDrag } from "../useScrollDrag";
import { usePhoneScopedState } from "../phoneScopedStorage";
import type { PhoneAppRenderProps, PhoneNotifyInput } from "../phoneTypes";

type CasinoTab = "slots" | "wheel";
type CasinoLog = { id: string; game: CasinoTab; result: string; delta: number; atISO: string };

const SLOT_SYMBOLS = ["💎", "🍆", "🥑", "🔥", "🤡"];

const WHEEL_PRIZES = [
  { value: 0, label: "ZEROU", color: "bg-slate-900" },
  { value: 2, label: "DUPLICOU", color: "bg-fuchsia-600" },
  { value: 0, label: "BANCO LEVOU", color: "bg-slate-800" },
  { value: 5, label: "BOLADA", color: "bg-yellow-500" },
  { value: 0, label: "FAZ O L", color: "bg-slate-800" },
  { value: 1.5, label: "SOBREVIVEU", color: "bg-blue-600" },
  { value: 10, label: "MEGACENA", color: "bg-rose-600" },
  { value: 0, label: "VAI TRABALHAR", color: "bg-slate-950" },
];

function formatMoney(amount: number) {
  return amount.toLocaleString("en-US", { style: "currency", currency: "USD", minimumFractionDigits: 2 });
}

export function CasinoApp({
  storageScope,
  isMasterMode,
  onNotify,
}: PhoneAppRenderProps) {
  const [tab, setTab] = useState<CasinoTab>("slots");
  const [balance, setBalance] = usePhoneScopedState<number>(storageScope, "casino.balance", 1250);
  const [bet, setBet] = useState(25);
  const [isSpinning, setIsSpinning] = useState(false);
  const [lastSlots, setLastSlots] = useState(["7️⃣", "7️⃣", "7️⃣"]);
  const [wheelRotation, setWheelRotation] = useState(0);
  
  const [log, setLog] = usePhoneScopedState<CasinoLog[]>(storageScope, "casino.logs", []);
  const [notice, setNotice] = useState<{ text: string; type: "win" | "loss" | "info" } | null>(null);
  const { ref: logRef, props: logProps } = useScrollDrag("vertical");

  const pushLog = (entry: Omit<CasinoLog, "id" | "atISO">) => {
    const row: CasinoLog = {
      id: `log-${Date.now()}`,
      atISO: new Date().toISOString(),
      ...entry,
    };
    setLog((prev) => [row, ...prev].slice(0, 15));
  };

  const runSlots = () => {
    if (isSpinning || balance < bet) return;
    setIsSpinning(true);
    setBalance(b => b - bet);
    setNotice(null);

    setTimeout(() => {
      const results = [0, 1, 2].map(() => SLOT_SYMBOLS[Math.floor(Math.random() * SLOT_SYMBOLS.length)]);
      setLastSlots(results);
      
      const allEqual = results[0] === results[1] && results[1] === results[2];
      const pair = !allEqual && (results[0] === results[1] || results[1] === results[2] || results[0] === results[2]);

      let winAmount = 0;
      let resultText = "Não foi dessa vez";

      if (allEqual) {
        const multipliers: Record<string, number> = { "🔥": 50, "💎": 25, "🥑": 15, "🍆": 5, "🤡": 0 };
        const mult = multipliers[results[0]] || 2;
        winAmount = bet * mult;
        resultText = mult === 0 ? "O PALHAÇO TE PEGOU! PERDEU TUDO!" : `KABOOM! ${results[0]} x${mult}`;
      } else if (pair) {
        winAmount = Math.floor(bet * 1.5);
        resultText = "QUASE LÁ! Ganhou um trocado.";
      }

      setBalance(b => b + winAmount);
      setIsSpinning(false);
      
      const delta = winAmount - bet;
      pushLog({ game: "slots", result: results.join(" "), delta });
      
      if (winAmount > 0) {
        setNotice({ text: `${resultText}! +${formatMoney(winAmount)}`, type: "win" });
      } else {
        setNotice({ text: "Tente novamente...", type: "loss" });
      }
    }, 800);
  };

  const runWheel = () => {
    if (isSpinning || balance < bet) return;
    setIsSpinning(true);
    setBalance(b => b - bet);
    setNotice(null);

    const extraSpins = 5 + Math.floor(Math.random() * 5);
    const prizeIndex = Math.floor(Math.random() * WHEEL_PRIZES.length);
    const newRotation = wheelRotation + (extraSpins * 360) + (prizeIndex * (360 / WHEEL_PRIZES.length));
    
    setWheelRotation(newRotation);

    setTimeout(() => {
      setIsSpinning(false);
      const prize = WHEEL_PRIZES[WHEEL_PRIZES.length - 1 - (prizeIndex % WHEEL_PRIZES.length)];
      const winAmount = Math.floor(bet * prize.value);
      
      setBalance(b => b + winAmount);
      const delta = winAmount - bet;
      pushLog({ game: "wheel", result: prize.label, delta });

      if (winAmount > bet) {
        setNotice({ text: `Incrível! ${prize.label} (+${formatMoney(winAmount)})`, type: "win" });
      } else if (winAmount > 0) {
        setNotice({ text: `Recuperou parte: ${prize.label}`, type: "info" });
      } else {
        setNotice({ text: "A roda parou no zero...", type: "loss" });
      }
    }, 3000);
  };

  return (
    <div className="flex h-full flex-col gap-4 text-white">
      {/* Header Balance */}
      <div className="relative overflow-hidden rounded-[2rem] bg-gradient-to-br from-zinc-900 to-black p-5 ring-1 ring-white/10 shadow-2xl">
        <div className="absolute -right-4 -top-4 opacity-10 text-white">
          <Coins className="h-24 w-24" />
        </div>
        <div className="relative z-10">
          <div className="flex items-center gap-2 text-[10px] font-bold uppercase tracking-[0.2em] text-fuchsia-400">
            <Zap className="h-3 w-3 fill-current" />
            Lucky Spin VIP
          </div>
          <div className="mt-1 text-3xl font-black tracking-tight text-white">{formatMoney(balance)}</div>
          <div className="mt-4 flex items-center justify-between">
            <div className="flex items-center gap-2 rounded-full bg-white/5 px-4 py-2 ring-1 ring-white/10">
              <span className="text-[10px] font-bold text-white/40">APOSTA</span>
              <div className="flex items-center gap-3">
                <button onClick={() => setBet(Math.max(5, bet - 5))} className="text-fuchsia-400 font-bold active:scale-110">-</button>
                <span className="text-sm font-black">{formatMoney(bet)}</span>
                <button onClick={() => setBet(Math.min(500, bet + 5))} className="text-fuchsia-400 font-bold active:scale-110">+</button>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Navigation */}
      <div className="flex gap-2 rounded-2xl bg-white/5 p-1 ring-1 ring-white/10">
        {(["slots", "wheel"] as const).map((t) => (
          <button
            key={t}
            onClick={() => setTab(t)}
            className={`flex-1 rounded-xl py-2 text-[10px] font-black uppercase tracking-widest transition-all ${
              tab === t ? "bg-fuchsia-600 text-white shadow-lg" : "text-white/40 hover:bg-white/5"
            }`}
          >
            {t === "slots" ? "Máquinas" : "Roda da Sorte"}
          </button>
        ))}
      </div>

      {/* Game Area */}
      <div className="relative flex-1 rounded-[2rem] bg-white/5 p-6 ring-1 ring-white/10 overflow-hidden">
        {tab === "slots" ? (
          <div className="flex h-full flex-col justify-center gap-8">
            <div className="flex justify-center gap-3">
              {lastSlots.map((symbol, i) => (
                <motion.div
                  key={`${i}-${symbol}`}
                  initial={{ y: -50, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ type: "spring", stiffness: 200, damping: 15, delay: i * 0.1 }}
                  className="flex h-20 w-16 items-center justify-center rounded-2xl bg-gradient-to-b from-zinc-800 to-zinc-950 text-3xl shadow-xl ring-1 ring-white/20"
                >
                  {isSpinning ? (
                    <motion.div
                      animate={{ y: [0, 40, -40, 0] }}
                      transition={{ duration: 0.2, repeat: Infinity }}
                    >
                      🎰
                    </motion.div>
                  ) : symbol}
                </motion.div>
              ))}
            </div>
            <button
              onClick={runSlots}
              disabled={isSpinning || balance < bet}
              className={`group relative h-16 w-full rounded-2xl font-black uppercase tracking-widest transition-all active:scale-95 disabled:opacity-50 ${
                isSpinning ? "bg-zinc-800" : "bg-fuchsia-600 hover:bg-fuchsia-500 shadow-xl shadow-fuchsia-600/30"
              }`}
            >
              {isSpinning ? "Girando..." : "Alavancar Sorte"}
              {!isSpinning && <div className="absolute -right-2 -top-2 animate-bounce rounded-full bg-yellow-400 p-1 text-black"><Sparkles className="h-3 w-3" /></div>}
            </button>
          </div>
        ) : (
          <div className="flex h-full flex-col items-center justify-center gap-8">
            <div className="relative h-48 w-48">
              <motion.div
                animate={{ rotate: wheelRotation }}
                transition={{ duration: 3, ease: "easeOut" }}
                className="h-full w-full rounded-full border-8 border-zinc-800 shadow-2xl overflow-hidden relative"
              >
                {WHEEL_PRIZES.map((p, i) => (
                  <div
                    key={i}
                    className={`absolute h-full w-full ${p.color}`}
                    style={{
                      clipPath: "polygon(50% 50%, 50% 0, 100% 0)",
                      transform: `rotate(${i * (360 / WHEEL_PRIZES.length)}deg)`,
                      transformOrigin: "50% 50%"
                    }}
                  >
                    <span className="absolute left-[65%] top-[15%] block -rotate-45 text-[8px] font-black">{p.label}</span>
                  </div>
                ))}
              </motion.div>
              <div className="absolute left-1/2 top-0 -ml-2 -mt-1 h-0 w-0 border-l-[8px] border-r-[8px] border-t-[16px] border-l-transparent border-r-transparent border-t-white drop-shadow-md z-10" />
              <div className="absolute left-1/2 top-1/2 h-4 w-4 -translate-x-1/2 -translate-y-1/2 rounded-full bg-zinc-800 ring-4 ring-white/10 z-10" />
            </div>
            <button
              onClick={runWheel}
              disabled={isSpinning || balance < bet}
              className="h-16 w-full rounded-2xl bg-blue-600 font-black uppercase tracking-widest shadow-xl shadow-blue-600/30 active:scale-95 disabled:opacity-50"
            >
              Girar a Roda
            </button>
          </div>
        )}
      </div>

      {/* Notice Area */}
      <AnimatePresence mode="wait">
        {notice && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className={`rounded-2xl p-4 text-center text-xs font-bold ring-1 ring-inset ${
              notice.type === "win" ? "bg-emerald-500/10 text-emerald-400 ring-emerald-500/20" : 
              notice.type === "loss" ? "bg-rose-500/10 text-rose-400 ring-rose-500/20" :
              "bg-blue-500/10 text-blue-400 ring-blue-500/20"
            }`}
          >
            {notice.text}
          </motion.div>
        )}
      </AnimatePresence>

      {/* History */}
      <div className="space-y-3">
        <div className="flex items-center gap-2 text-[10px] font-bold uppercase tracking-widest text-white/40 px-2">
          <History className="h-3 w-3" />
          Log de Transações
        </div>
        <div 
          ref={logRef}
          {...logProps}
          className="max-h-40 space-y-2 overflow-y-auto pr-1 no-scrollbar pb-4 cursor-grab active:cursor-grabbing phone-app-scroll"
        >
          {log.map((entry) => (
            <div key={entry.id} className="flex items-center justify-between rounded-xl bg-white/5 p-3 ring-1 ring-white/10">
              <div className="flex items-center gap-3">
                <div className={`h-8 w-8 rounded-lg grid place-items-center bg-white/5 text-lg shadow-inner`}>
                  {entry.game === "slots" ? "🎰" : "🎡"}
                </div>
                <div>
                  <div className="text-[10px] font-bold text-white/90">{entry.game === "slots" ? "SLOTS VIP" : "RODA DA SORTE"}</div>
                  <div className="text-[9px] text-white/40">{entry.result}</div>
                </div>
              </div>
              <div className={`text-xs font-black ${entry.delta >= 0 ? "text-emerald-400" : "text-rose-400"}`}>
                {entry.delta >= 0 ? "+" : "-"}{formatMoney(Math.abs(entry.delta))}
              </div>
            </div>
          ))}
          {log.length === 0 && (
            <div className="py-8 text-center text-[10px] font-bold uppercase tracking-widest text-white/20">Sem atividade recente</div>
          )}
        </div>
      </div>

      {isMasterMode && (
        <div className="rounded-2xl border border-dashed border-fuchsia-500/30 bg-fuchsia-500/5 p-4 mb-8">
          <div className="mb-2 text-[10px] font-black uppercase text-fuchsia-400">Ferramentas da Mestra</div>
          <div className="flex gap-2">
            <button onClick={() => setBalance(10000)} className="flex-1 rounded-lg bg-fuchsia-600 py-2 text-[8px] font-bold uppercase">Reset Balance</button>
            <button onClick={() => setBalance(0)} className="flex-1 rounded-lg bg-rose-600 py-2 text-[8px] font-bold uppercase">Zerar Saldo</button>
          </div>
        </div>
      )}
    </div>
  );
}
