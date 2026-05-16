import { useMemo, useState } from "react";
import { 
  KeyRound, 
  ShieldCheck, 
  Lock, 
  Unlock, 
  Terminal, 
  Cpu, 
  ShieldAlert, 
  ChevronRight,
  ShieldQuestion,
  Zap,
  Activity,
  ArrowRight
} from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import { useScrollDrag } from "../useScrollDrag";
import { PHONE_PUZZLES } from "../phoneGamesMock";
import { usePhoneScopedState } from "../phoneScopedStorage";
import type { PhoneAppRenderProps, PhoneNotifyInput } from "../phoneTypes";

export function PuzzleApp({
  storageScope,
  isMasterMode,
}: PhoneAppRenderProps) {
  const [selectedId, setSelectedId] = usePhoneScopedState(storageScope, "puzzle.selectedId", PHONE_PUZZLES[0]?.id || "");
  const [input, setInput] = useState("");
  const [attempts, setAttempts] = usePhoneScopedState<number>(storageScope, "puzzle.attempts", 0);
  const [solvedIds, setSolvedIds] = usePhoneScopedState<string[]>(storageScope, "puzzle.solvedIds", []);
  const [isHacking, setIsHacking] = useState(false);
  const [errorShake, setErrorShake] = useState(false);
  const { ref: scrollRef, props: scrollProps } = useScrollDrag("vertical");

  const selected = useMemo(() => PHONE_PUZZLES.find(p => p.id === selectedId) || null, [selectedId]);

  const handleHack = () => {
    if (!selected || !input.trim()) return;
    setIsHacking(true);
    
    setTimeout(() => {
      setIsHacking(false);
      setAttempts(a => a + 1);

      if (input.trim().toUpperCase() === selected.solution.toUpperCase()) {
        if (!solvedIds.includes(selected.id)) {
          setSolvedIds(prev => [...prev, selected.id]);
        }
        setInput("");
      } else {
        setErrorShake(true);
        setTimeout(() => setErrorShake(false), 500);
      }
    }, 1200);
  };

  return (
    <div className="flex h-full flex-col bg-[#050505] text-[#00FF41] font-mono overflow-hidden">
      {/* Matrix Overlay */}
      <div className="absolute inset-0 pointer-events-none opacity-[0.03] bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')] bg-repeat" />
      
      {/* Header */}
      <div className="p-6 border-b border-[#00FF41]/10 bg-black/50 backdrop-blur-md relative z-10">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-2">
            <Terminal className="h-5 w-5 animate-pulse" />
            <h1 className="text-sm font-black uppercase tracking-[0.4em]">Secure Vault v4.0</h1>
          </div>
          <div className="flex items-center gap-2 text-[8px] font-bold opacity-30">
             <Activity className="h-3 w-3" />
             <span>KERNEL ACTIVE</span>
          </div>
        </div>
        <div className="grid grid-cols-2 gap-4">
           <div className="p-2 border border-[#00FF41]/20 rounded bg-[#00FF41]/5">
              <div className="text-[7px] opacity-50 uppercase mb-1">Encrypted Files</div>
              <div className="text-xs font-black">{solvedIds.length}/{PHONE_PUZZLES.length} COMPLETED</div>
           </div>
           <div className="p-2 border border-[#00FF41]/20 rounded bg-[#00FF41]/5">
              <div className="text-[7px] opacity-50 uppercase mb-1">Intrusion Attempts</div>
              <div className="text-xs font-black">{attempts} REGISTERED</div>
           </div>
        </div>
      </div>

      {/* File List */}
      <div 
        ref={scrollRef}
        {...scrollProps}
        className="flex-1 overflow-auto p-4 no-scrollbar relative z-10 cursor-grab active:cursor-grabbing phone-app-scroll"
      >
        <div className="space-y-2 mb-6">
           <h3 className="text-[8px] font-black uppercase opacity-20 mb-2 px-2 tracking-[0.2em]">Target Selection</h3>
           {PHONE_PUZZLES.map(p => {
             const solved = solvedIds.includes(p.id);
             const active = selectedId === p.id;
             return (
               <button 
                key={p.id}
                onClick={() => setSelectedId(p.id)}
                className={`w-full flex items-center justify-between p-3 rounded border transition-all ${active ? "bg-[#00FF41]/10 border-[#00FF41]/50 shadow-[0_0_15px_rgba(0,255,65,0.1)]" : "bg-black border-[#00FF41]/10 opacity-40 hover:opacity-100"}`}
               >
                 <div className="flex items-center gap-3">
                    {solved ? <Unlock className="h-3 w-3 text-[#00FF41]" /> : <Lock className="h-3 w-3 text-rose-500" />}
                    <span className="text-[10px] font-black uppercase">{p.title}</span>
                 </div>
                 {solved ? <span className="text-[7px] font-black bg-[#00FF41]/20 px-2 py-0.5 rounded">DECRYPTED</span> : <span className="text-[7px] font-black bg-rose-500/20 text-rose-500 px-2 py-0.5 rounded">LOCKED</span>}
               </button>
             );
           })}
        </div>

        {/* Hacking Interface */}
        <AnimatePresence mode="wait">
          {selected && (
            <motion.div 
              key={selected.id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              className={`p-6 bg-black border rounded-xl relative overflow-hidden ${errorShake ? "border-rose-500 animate-shake" : "border-[#00FF41]/30 shadow-[0_0_20px_rgba(0,255,65,0.05)]"}`}
            >
              {/* Scanline Effect */}
              <div className="absolute inset-x-0 top-0 h-px bg-[#00FF41]/10 animate-scan" />

              <div className="flex justify-between items-start mb-6">
                <div>
                  <div className="text-[7px] opacity-50 uppercase tracking-widest mb-1">Data Pattern Breakdown</div>
                  <h2 className="text-sm font-black uppercase tracking-widest truncate">{selected.title}</h2>
                </div>
                <Cpu className="h-4 w-4 opacity-30" />
              </div>

              <div className="bg-[#00FF41]/5 border border-[#00FF41]/20 p-4 rounded-lg mb-6 text-center">
                 <div className="text-[7px] opacity-30 uppercase mb-2">Encrypted Sequence</div>
                 <div className="text-xl font-black tracking-[0.5em] text-[#00FF41] shadow-[0_0_10px_rgba(0,255,65,0.2)]">{selected.pattern}</div>
              </div>

              <div className="space-y-4">
                 <div className="text-[8px] font-bold opacity-30 flex items-center gap-2 italic">
                    <ShieldQuestion className="h-3 w-3" />
                    HINT: {selected.hint}
                 </div>

                 <div className="flex gap-2">
                    <input 
                      value={input}
                      onChange={(e) => setInput(e.target.value.toUpperCase())}
                      onKeyDown={e => e.key === "Enter" && handleHack()}
                      placeholder="ENTER KEYCODE"
                      className="flex-1 bg-black border border-[#00FF41]/30 p-3 text-xs outline-none focus:border-[#00FF41] transition-all placeholder:opacity-20"
                    />
                    <button 
                      onClick={handleHack}
                      className={`px-6 bg-[#00FF41] text-black text-[10px] font-black uppercase tracking-widest active:scale-95 transition-all flex items-center gap-2 ${isHacking ? "opacity-50 animate-pulse pointer-events-none" : ""}`}
                    >
                      {isHacking ? <Zap className="h-3 w-3 animate-spin" /> : <ArrowRight className="h-4 w-4" />}
                      {isHacking ? "Processing" : "Inject"}
                    </button>
                 </div>
              </div>

              {isHacking && (
                 <div className="absolute inset-0 bg-black/80 flex items-center justify-center p-8 text-center flex-col gap-4">
                    <div className="h-2 w-full bg-[#00FF41]/10 rounded-full overflow-hidden">
                       <motion.div 
                        initial={{ width: 0 }}
                        animate={{ width: "100%" }}
                        transition={{ duration: 1 }}
                        className="h-full bg-[#00FF41]"
                       />
                    </div>
                    <span className="text-[8px] font-black uppercase tracking-[0.5em] animate-pulse">Running Brute Force...</span>
                 </div>
              )}
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Master Mode Footer */}
      {isMasterMode && (
        <div className="p-4 bg-black border-t border-[#00FF41]/10 relative z-20">
           <div className="flex items-center justify-between">
              <div className="flex items-center gap-2 text-[#00FF41]">
                 <ShieldCheck className="h-4 w-4 shadow-[0_0_10px_rgba(0,255,65,0.5)]" />
                 <span className="text-[10px] font-black uppercase tracking-widest">Root Kernel Access</span>
              </div>
              <button 
                onClick={() => {
                   if (selected) setInput(selected.solution.toUpperCase());
                }}
                className="bg-[#00FF41] text-black px-4 py-1.5 rounded-full text-[9px] font-black uppercase tracking-widest shadow-[0_0_15px_rgba(0,255,65,0.3)]"
              >
                Fetch Solution
              </button>
           </div>
        </div>
      )}

      {/* CSS Animation for Shake/Scan */}
      <style>{`
        @keyframes shake {
          0%, 100% { transform: translateX(0); }
          25% { transform: translateX(-5px); }
          75% { transform: translateX(5px); }
        }
        @keyframes scan {
          0% { top: 0; opacity: 0; }
          50% { opacity: 1; }
          100% { top: 100%; opacity: 0; }
        }
        .animate-shake { animation: shake 0.2s ease-in-out infinite; }
        .animate-scan { animation: scan 3s linear infinite; }
      `}</style>
    </div>
  );
}
