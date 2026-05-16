import { useEffect, useMemo, useRef, useState } from "react";
import { 
  Dice5, 
  Play, 
  Trophy, 
  Zap, 
  Gamepad2, 
  Search, 
  Star, 
  ShieldCheck, 
  Target, 
  Cpu, 
  BarChart3,
  ChevronRight,
  User,
  History
} from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import { useScrollDrag } from "../useScrollDrag";
import { PHONE_ARCADE_GAMES } from "../phoneGamesMock";
import { usePhoneScopedState } from "../phoneScopedStorage";
import type { PhoneAppRenderProps, PhoneNotifyInput } from "../phoneTypes";

type HubLog = {
  id: string;
  game: string;
  result: string;
  score: number;
  atISO: string;
};

export function GamesHubApp({
  storageScope,
  isMasterMode,
  onNotify,
}: PhoneAppRenderProps) {
  const [selectedGameId, setSelectedGameId] = usePhoneScopedState(storageScope, "games.selectedGameId", PHONE_ARCADE_GAMES[0]?.id || "");
  const [isLaunching, setIsLaunching] = useState(false);
  const [score, setScore] = usePhoneScopedState<number>(storageScope, "games.score", 0);
  const [logs, setLogs] = usePhoneScopedState<HubLog[]>(storageScope, "games.logs", []);
  const [activeTab, setActiveTab] = useState<"store" | "my-games" | "history">("store");
  const { ref: scrollRef, props: scrollProps } = useScrollDrag("vertical");

  const selectedGame = useMemo(() => PHONE_ARCADE_GAMES.find(g => g.id === selectedGameId) || null, [selectedGameId]);

  const level = Math.floor(score / 100) + 1;
  const progressToNext = score % 100;

  const handleLaunch = () => {
    if (!selectedGame) return;
    setIsLaunching(true);
    setTimeout(() => {
      setIsLaunching(false);
      const earnedXp = Math.floor(Math.random() * 50) + 10;
      const result = ["Vitória esmagadora", "Rank A", "Missão Completa", "Novo Recorde"][Math.floor(Math.random() * 4)];
      
      const entry: HubLog = { 
        id: `log-${Date.now()}`, 
        game: selectedGame.name, 
        result: result, 
        score: earnedXp, 
        atISO: new Date().toISOString() 
      };
      
      setLogs(prev => [entry, ...prev].slice(0, 10));
      setScore(current => current + earnedXp);

      if (onNotify) {
        onNotify({
          appId: "gamesHub",
          title: "Arcade",
          body: `Você completou ${selectedGame.name}! +${earnedXp} XP`
        });
      }
      setActiveTab("history");
    }, 2000);
  };

  return (
    <div className="flex h-full flex-col bg-zinc-950 text-white overflow-hidden pb-20">
      {/* Profile Header */}
      <div className="p-6 pb-4 bg-gradient-to-b from-lime-500/10 to-transparent">
        <div className="flex items-center justify-between mb-4">
           <div className="flex items-center gap-3">
              <div className="h-10 w-10 rounded-full bg-lime-500 flex items-center justify-center shadow-lg shadow-lime-500/20">
                 <User className="h-5 w-5 text-black" />
              </div>
              <div>
                 <div className="text-[10px] font-black uppercase tracking-widest text-zinc-500">Player Lv. {level}</div>
                 <div className="text-sm font-black italic tracking-tighter uppercase">Elite Operator</div>
              </div>
           </div>
           <div className="text-right">
              <div className="text-[10px] font-black uppercase tracking-widest text-lime-400">{score} XP</div>
           </div>
        </div>
        <div className="h-1.5 w-full bg-white/5 rounded-full overflow-hidden">
           <motion.div 
            initial={{ width: 0 }}
            animate={{ width: `${progressToNext}%` }}
            className="h-full bg-lime-500 shadow-lg shadow-lime-500/50"
           />
        </div>
      </div>

      {/* Nav Tabs */}
      <div className="flex px-6 gap-6 border-b border-white/5 pb-2">
         {([
           ["store", "Loja"],
           ["my-games", "Jogos"],
           ["history", "Logs"]
         ] as const).map(([id, label]) => (
           <button 
             key={id}
             onClick={() => setActiveTab(id)}
             className={`text-[10px] font-black uppercase tracking-[0.2em] transition-all relative pb-2 ${activeTab === id ? "text-lime-400" : "text-white/20"}`}
           >
             {label}
             {activeTab === id && <motion.div layoutId="play-tab" className="absolute bottom-0 inset-x-0 h-0.5 bg-lime-400 shadow-sm" />}
           </button>
         ))}
      </div>

      {/* Content */}
      <div 
        ref={scrollRef}
        {...scrollProps}
        className="flex-1 overflow-auto p-6 no-scrollbar cursor-grab active:cursor-grabbing phone-app-scroll"
      >
        <AnimatePresence mode="wait">
          {activeTab === "store" && (
            <motion.div 
              key="store" 
              initial={{ opacity: 0, x: -10 }} 
              animate={{ opacity: 1, x: 0 }} 
              className="space-y-8"
            >
              {/* Featured */}
              <div className="relative h-48 rounded-[2rem] overflow-hidden group cursor-pointer ring-1 ring-white/10">
                 <img src="https://picsum.photos/seed/gamehub/800/600" className="h-full w-full object-cover opacity-50 transition-transform group-hover:scale-105" />
                 <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent" />
                 <div className="absolute bottom-6 left-6">
                    <span className="bg-lime-500 text-black text-[8px] font-black uppercase px-2 py-0.5 rounded mb-2 block w-fit">EM DESTAQUE</span>
                    <h2 className="text-xl font-black uppercase italic tracking-tighter">Cyber Reflex 2024</h2>
                 </div>
              </div>

              <div className="space-y-4">
                 <div className="flex items-center justify-between">
                    <h3 className="text-[10px] font-black uppercase tracking-[0.2em] text-white/30">Top Arcade</h3>
                    <div className="h-px flex-1 bg-white/5 ml-4" />
                 </div>
                 <div className="grid grid-cols-1 gap-4">
                    {PHONE_ARCADE_GAMES.map(g => (
                      <button 
                        key={g.id}
                        onClick={() => { setSelectedGameId(g.id); setActiveTab("my-games"); }}
                        className="flex items-center justify-between p-4 rounded-3xl bg-white/5 border border-white/5 hover:bg-white/10 transition-all group"
                      >
                         <div className="flex items-center gap-4">
                            <div className="h-12 w-12 rounded-2xl bg-zinc-800 flex items-center justify-center ring-1 ring-white/10">
                               <Gamepad2 className="h-6 w-6 text-lime-400" />
                            </div>
                            <div className="text-left">
                               <div className="text-sm font-black uppercase italic tracking-tight">{g.name}</div>
                               <div className="text-[9px] text-white/30 font-bold uppercase tracking-widest">{g.summary}</div>
                            </div>
                         </div>
                         <ChevronRight className="h-4 w-4 text-white/10 group-hover:text-lime-400 transition-colors" />
                      </button>
                    ))}
                 </div>
              </div>
            </motion.div>
          )}

          {activeTab === "my-games" && (
            <motion.div 
              key="details"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              className="space-y-6"
            >
              <div className="p-6 rounded-[2.5rem] bg-zinc-900 border border-white/5 space-y-6">
                 <div className="flex flex-col items-center gap-4">
                    <div className="h-24 w-24 rounded-[2rem] bg-lime-500 flex items-center justify-center shadow-2xl shadow-lime-500/20">
                       <Target className="h-12 w-12 text-black" />
                    </div>
                    <div className="text-center">
                       <h2 className="text-2xl font-black uppercase italic tracking-tighter">{selectedGame?.name}</h2>
                       <p className="text-xs text-white/40 italic">{selectedGame?.summary}</p>
                    </div>
                 </div>

                 <div className="grid grid-cols-2 gap-4">
                    <div className="bg-black/40 rounded-2xl p-4 flex flex-col items-center gap-2">
                       <Cpu className="h-4 w-4 text-lime-400" />
                       <span className="text-[8px] font-black uppercase tracking-widest text-zinc-500">Latency</span>
                       <span className="text-xs font-black">2.4ms</span>
                    </div>
                    <div className="bg-black/40 rounded-2xl p-4 flex flex-col items-center gap-2">
                       <BarChart3 className="h-4 w-4 text-lime-400" />
                       <span className="text-[8px] font-black uppercase tracking-widest text-zinc-500">Tier</span>
                       <span className="text-xs font-black">Elite</span>
                    </div>
                 </div>

                 <button 
                  onClick={handleLaunch}
                  disabled={isLaunching}
                  className="w-full bg-lime-500 text-black py-4 rounded-2xl font-black uppercase tracking-widest flex items-center justify-center gap-2 active:scale-95 transition-all shadow-xl shadow-lime-500/20"
                 >
                   {isLaunching ? (
                     <div className="flex items-center gap-2">
                        <Zap className="h-5 w-5 animate-spin" />
                        Lançando...
                     </div>
                   ) : (
                     <>
                        <Play className="h-5 w-5 fill-black" />
                        Lançar Jogo
                     </>
                   )}
                 </button>
              </div>
            </motion.div>
          )}

          {activeTab === "history" && (
            <motion.div 
              key="history"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="space-y-4"
            >
              {logs.length === 0 ? (
                <div className="py-20 text-center opacity-20">
                   <History className="h-12 w-12 mx-auto mb-2" />
                   <span className="text-[10px] font-black uppercase tracking-widest underline decoration-wavy">Sem Registros</span>
                </div>
              ) : (
                logs.map((l, i) => (
                  <div key={l.id} className="bg-white/5 p-4 rounded-2xl flex items-center justify-between border border-white/5">
                     <div className="flex items-center gap-4">
                        <div className="h-10 w-10 bg-zinc-800 rounded-xl flex items-center justify-center">
                           <Trophy className="h-5 w-5 text-lime-400" />
                        </div>
                        <div>
                           <div className="text-xs font-black uppercase italic tracking-tight">{l.game}</div>
                           <div className="text-[9px] text-white/30 uppercase tracking-widest font-bold">{l.result}</div>
                        </div>
                     </div>
                     <div className="text-xs font-black text-lime-400 tabular-nums">+{l.score} XP</div>
                  </div>
                ))
              )}
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Master Toolbar */}
      {isMasterMode && (
        <div className="p-4 bg-zinc-900 border-t border-white/5 mb-20">
           <div className="flex items-center justify-between">
              <div className="flex items-center gap-2 text-lime-400">
                 <ShieldCheck className="h-4 w-4" />
                 <span className="text-[10px] font-black uppercase tracking-widest">Dev Unlock</span>
              </div>
              <button 
                onClick={() => setScore(s => s + 500)}
                className="bg-lime-600 text-white px-4 py-1.5 rounded-full text-[9px] font-black uppercase tracking-widest"
              >
                Injetar Conquista
              </button>
           </div>
        </div>
      )}
    </div>
  );
}
