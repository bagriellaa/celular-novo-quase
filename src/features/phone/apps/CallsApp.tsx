import { useEffect, useMemo, useState } from "react";
import { 
  PhoneCall, 
  PhoneIncoming, 
  PhoneMissed, 
  PhoneOff, 
  MicOff, 
  Grid3X3, 
  Volume2, 
  Clock, 
  Search, 
  ShieldCheck,
  ChevronLeft,
  X,
  History
} from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import { useScrollDrag } from "../useScrollDrag";
import { usePhoneScopedState } from "../phoneScopedStorage";
import type { PhoneAppRenderProps, PhoneNotifyInput } from "../phoneTypes";

type CallMode = "idle" | "ringing" | "dialing" | "active";

type CallHistoryEntry = {
  id: string;
  name: string;
  phone: string;
  direction: "incoming" | "outgoing";
  status: "answered" | "missed" | "declined";
  durationSec: number;
  atISO: string;
};

const INITIAL_HISTORY: CallHistoryEntry[] = [
  { id: "c1", name: "Camila Rocha", phone: "55 11 98822-1102", direction: "incoming", status: "answered", durationSec: 314, atISO: new Date(Date.now() - 3600000).toISOString() },
  { id: "c2", name: "Desconhecido", phone: "Oculto", direction: "incoming", status: "missed", durationSec: 0, atISO: new Date(Date.now() - 7200000).toISOString() },
];

function formatDuration(seconds: number) {
  const m = Math.floor(seconds / 60).toString().padStart(2, "0");
  const s = (seconds % 60).toString().padStart(2, "0");
  return `${m}:${s}`;
}

function formatCallTime(iso: string) {
  return new Date(iso).toLocaleTimeString("pt-BR", { hour: "2-digit", minute: "2-digit" });
}

export function CallsApp({
  storageScope,
  isMasterMode,
}: PhoneAppRenderProps) {
  const [activeTab, setActiveTab] = useState<"recents" | "keypad">("recents");
  const [callMode, setCallMode] = useState<CallMode>("idle");
  const [activeCall, setActiveCall] = useState<{ name: string; phone: string; direction: "incoming" | "outgoing" } | null>(null);
  const [durationSec, setDurationSec] = useState(0);
  const [dialedNumber, setDialedNumber] = useState("");
  const [history, setHistory] = usePhoneScopedState<CallHistoryEntry[]>(storageScope, "calls.history", INITIAL_HISTORY);
  const { ref: scrollRef, props: scrollProps } = useScrollDrag("vertical");

  useEffect(() => {
    if (callMode !== "active") return;
    const timer = window.setInterval(() => setDurationSec(s => s + 1), 1000);
    return () => window.clearInterval(timer);
  }, [callMode]);

  const handleDial = (num: string) => {
    if (dialedNumber.length < 15) setDialedNumber(prev => prev + num);
  };

  const startCall = (name: string, phone: string) => {
    setActiveCall({ name, phone, direction: "outgoing" });
    setCallMode("dialing");
    setDurationSec(0);
    setTimeout(() => setCallMode("active"), 2000);
  };

  const endCall = () => {
    if (activeCall) {
      const entry: CallHistoryEntry = {
        id: `call-${Date.now()}`,
        name: activeCall.name,
        phone: activeCall.phone,
        direction: activeCall.direction,
        status: callMode === "active" ? "answered" : "declined",
        durationSec: durationSec,
        atISO: new Date().toISOString()
      };
      setHistory(prev => [entry, ...prev]);
    }
    setCallMode("idle");
    setActiveCall(null);
    setDialedNumber("");
    setDurationSec(0);
  };

  return (
    <div className="flex h-full flex-col bg-zinc-950 text-white overflow-hidden pb-20">
      <AnimatePresence>
        {callMode === "idle" ? (
          <motion.div 
            key="interface"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            className="flex h-full flex-col"
          >
            {/* Nav Header */}
            <div className="p-6 flex justify-center gap-8 border-b border-white/5">
              <button 
                onClick={() => setActiveTab("recents")}
                className={`flex flex-col items-center gap-1 transition-all ${activeTab === "recents" ? "text-blue-500" : "text-white/20 hover:text-white/40"}`}
              >
                <History className="h-6 w-6" />
                <span className="text-[10px] font-black uppercase tracking-widest">Recentes</span>
              </button>
              <button 
                onClick={() => setActiveTab("keypad")}
                className={`flex flex-col items-center gap-1 transition-all ${activeTab === "keypad" ? "text-blue-500" : "text-white/20 hover:text-white/40"}`}
              >
                <Grid3X3 className="h-6 w-6" />
                <span className="text-[10px] font-black uppercase tracking-widest">Teclado</span>
              </button>
            </div>

            <div 
              ref={scrollRef}
              {...scrollProps}
              className="flex-1 overflow-auto no-scrollbar cursor-grab active:cursor-grabbing phone-app-scroll"
            >
              {activeTab === "recents" ? (
                <div className="p-6 space-y-4">
                   <h2 className="text-xl font-black italic mb-4">Recentes</h2>
                   {history.map((entry, idx) => (
                     <motion.div 
                      key={entry.id}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: idx * 0.05 }}
                      className="flex items-center justify-between py-3 border-b border-white/5 group"
                     >
                       <div className="flex items-center gap-4">
                          <div className={`h-10 w-10 rounded-full flex items-center justify-center font-bold text-xs ring-1 ring-white/10 ${entry.status === 'missed' ? 'bg-rose-500/20 text-rose-500' : 'bg-zinc-800'}`}>
                             {entry.name[0]}
                          </div>
                          <div>
                             <div className={`text-sm font-bold ${entry.status === 'missed' ? 'text-rose-500' : ''}`}>{entry.name}</div>
                             <div className="text-[10px] text-white/30 font-mono uppercase tracking-widest">{entry.direction} • {entry.phone}</div>
                          </div>
                       </div>
                       <div className="flex flex-col items-end">
                          <span className="text-[10px] text-white/20 font-bold">{formatCallTime(entry.atISO)}</span>
                          <button onClick={() => startCall(entry.name, entry.phone)} className="opacity-0 group-hover:opacity-100 transition-opacity">
                             <PhoneCall className="h-4 w-4 text-blue-500" />
                          </button>
                       </div>
                     </motion.div>
                   ))}
                </div>
              ) : (
                <div className="flex flex-col items-center p-8">
                   <div className="h-16 flex items-center justify-center mb-6">
                      <span className="text-3xl font-black tracking-tighter tabular-nums">{dialedNumber}</span>
                      {dialedNumber && (
                        <button onClick={() => setDialedNumber(prev => prev.slice(0, -1))} className="ml-4 text-white/20 hover:text-white">
                           <X className="h-6 w-6" />
                        </button>
                      )}
                   </div>

                   <div className="grid grid-cols-3 gap-6 mb-12">
                      {["1","2","3","4","5","6","7","8","9","*","0","#"].map(key => (
                        <button 
                          key={key} 
                          onClick={() => handleDial(key)}
                          className="h-16 w-16 rounded-full bg-zinc-800 text-2xl font-bold flex items-center justify-center active:bg-blue-600 transition-colors shadow-xl"
                        >
                          {key}
                        </button>
                      ))}
                   </div>

                   <button 
                    onClick={() => startCall(dialedNumber || "Desconhecido", dialedNumber || "Oculto")}
                    className="h-20 w-20 rounded-full bg-emerald-500 flex items-center justify-center shadow-2xl shadow-emerald-500/20 active:scale-90 transition-all border-4 border-emerald-400"
                   >
                     <PhoneCall className="h-10 w-10" />
                   </button>
                </div>
              )}
            </div>
          </motion.div>
        ) : (
          <motion.div 
            key="call"
            initial={{ y: "100%" }}
            animate={{ y: 0 }}
            exit={{ y: "100%" }}
            className="fixed inset-0 z-50 bg-zinc-950 flex flex-col items-center justify-between py-24 px-12"
          >
            <div className="text-center space-y-4">
               <div className="h-32 w-32 rounded-full bg-zinc-800 mx-auto flex items-center justify-center font-black text-4xl shadow-2xl ring-4 ring-white/5">
                  {activeCall?.name[0]}
               </div>
               <div className="space-y-1">
                  <h2 className="text-3xl font-black tracking-tight">{activeCall?.name}</h2>
                  <div className="text-blue-500 font-black text-[10px] uppercase tracking-[0.3em] animate-pulse">
                     {callMode === "dialing" ? "Chamando..." : formatDuration(durationSec)}
                  </div>
               </div>
            </div>

            <div className="grid grid-cols-3 gap-8 w-full max-w-xs">
               {[
                 { icon: MicOff, label: "Mudo" },
                 { icon: Grid3X3, label: "Teclado" },
                 { icon: Volume2, label: "Falante" },
                 { icon: PlusIcon, label: "Adicionar" },
                 { icon: VideoIcon, label: "Vídeo" },
                 { icon: UserIcon, label: "Contato" }
               ].map(btn => (
                 <button key={btn.label} className="flex flex-col items-center gap-2 group">
                    <div className="h-16 w-16 rounded-full bg-white/5 flex items-center justify-center group-active:bg-white/10 transition-colors">
                       <btn.icon className="h-7 w-7 text-white/40" />
                    </div>
                    <span className="text-[8px] font-black uppercase tracking-widest text-white/20">{btn.label}</span>
                 </button>
               ))}
            </div>

            <button 
              onClick={endCall}
              className="h-20 w-20 rounded-full bg-rose-500 flex items-center justify-center shadow-2xl shadow-rose-500/40 active:scale-95 transition-all border-4 border-rose-400"
            >
              <PhoneOff className="h-10 w-10" />
            </button>
          </motion.div>
        )}
      </AnimatePresence>

      {isMasterMode && callMode === "idle" && (
        <div className="px-6 py-4 bg-zinc-950 border-t border-white/5 fixed bottom-12 w-full max-w-[calc(100%-4rem)] mx-auto">
           <div className="flex items-center justify-between">
              <div className="flex items-center gap-2 text-emerald-500">
                 <ShieldCheck className="h-4 w-4" />
                 <span className="text-[10px] font-black uppercase tracking-widest tracking-tighter">Signal Ghost</span>
              </div>
              <button 
                onClick={() => {
                   const c: CallHistoryEntry = { id: `m-${Date.now()}`, name: "INTERCEPTO", phone: "PRIVATE_CODE_771", direction: "incoming", status: "missed", durationSec: 0, atISO: new Date().toISOString() };
                   setHistory(prev => [c, ...prev]);
                }}
                className="bg-emerald-600 px-4 py-1.5 rounded-full text-[9px] font-black uppercase tracking-widest"
              >
                Injetar Log
              </button>
           </div>
        </div>
      )}
    </div>
  );
}

function PlusIcon({ className }: { className?: string }) {
  return <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className={className}><line x1="12" y1="5" x2="12" y2="19"></line><line x1="5" y1="12" x2="19" y2="12"></line></svg>;
}
function VideoIcon({ className }: { className?: string }) {
  return <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className={className}><polygon points="23 7 16 12 23 17 23 7"></polygon><rect x="1" y="5" width="15" height="14" rx="2" ry="2"></rect></svg>;
}
function UserIcon({ className }: { className?: string }) {
  return <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className={className}><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"></path><circle cx="12" cy="7" r="4"></circle></svg>;
}
