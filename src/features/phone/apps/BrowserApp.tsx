import { useMemo, useState } from "react";
import { 
  Globe, 
  Lock, 
  Search, 
  ArrowLeft, 
  ArrowRight, 
  RotateCw, 
  Home, 
  ShieldCheck, 
  Terminal,
  ExternalLink,
  BookOpen,
  ShoppingBag,
  MessageSquare,
  Info
} from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import { useScrollDrag } from "../useScrollDrag";
import { PHONE_BROWSER_SITES } from "../phoneContentMock";
import { usePhoneScopedState } from "../phoneScopedStorage";
import type { PhoneAppRenderProps, PhoneNotifyInput } from "../phoneTypes";

function normalizeAddress(input: string) {
  return input.trim().toLowerCase().replace(/^https?:\/\//, "");
}

export function BrowserApp({
  storageScope,
  isMasterMode,
  onNotify,
}: PhoneAppRenderProps) {
  const [address, setAddress] = usePhoneScopedState(storageScope, "browser.address", "");
  const [openedSiteId, setOpenedSiteId] = usePhoneScopedState<string | null>(storageScope, "browser.openedSiteId", null);
  const [unlockCode, setUnlockCode] = useState("");
  const [unlockedIds, setUnlockedIds] = usePhoneScopedState<string[]>(storageScope, "browser.unlockedIds", []);
  const [isLoading, setIsLoading] = useState(false);
  const { ref: scrollRef, props: scrollProps } = useScrollDrag("vertical");

  const openedSite = useMemo(() => {
    return PHONE_BROWSER_SITES.find(s => s.id === openedSiteId) || null;
  }, [openedSiteId]);

  const navigateTo = (url: string, id: string | null) => {
    setIsLoading(true);
    setAddress(url);
    setTimeout(() => {
      setOpenedSiteId(id);
      setIsLoading(false);
    }, 600);
  };

  const handleSearch = () => {
    const q = address.trim().toLowerCase();
    const site = PHONE_BROWSER_SITES.find(s => normalizeAddress(s.url) === normalizeAddress(q));
    navigateTo(site?.url || q, site?.id || null);
  };

  const handleMasterBypass = () => {
    if (openedSite) {
      setUnlockedIds(prev => [...prev, openedSite.id]);
    }
  };

  return (
    <div className="flex h-full flex-col bg-zinc-100 text-zinc-900 overflow-hidden">
      {/* Browser Chrome */}
      <div className="p-4 bg-zinc-200/80 backdrop-blur-md border-b border-zinc-300">
        <div className="flex items-center gap-4 mb-3">
           <div className="flex gap-2">
              <button 
                onClick={() => navigateTo("", null)}
                className="h-8 w-8 rounded-full bg-white flex items-center justify-center shadow-sm active:scale-90"
              >
                <Home className="h-4 w-4 text-zinc-500" />
              </button>
           </div>
           <div className="flex-1 relative">
              <div className="absolute left-3 top-1/2 -translate-y-1/2 flex items-center gap-2">
                 <Lock className="h-3 w-3 text-emerald-600" />
              </div>
              <input 
                value={address}
                onChange={(e) => setAddress(e.target.value)}
                onKeyDown={(e) => e.key === "Enter" && handleSearch()}
                placeholder="Pesquisar ou digitar URL"
                className="w-full h-10 rounded-full bg-white border border-zinc-300 pl-8 pr-12 text-xs font-semibold text-zinc-700 outline-none focus:ring-2 focus:ring-blue-500/20 transition-all"
              />
              <button 
                onClick={handleSearch}
                className="absolute right-3 top-1/2 -translate-y-1/2 p-1 hover:bg-zinc-100 rounded-full"
              >
                {isLoading ? <RotateCw className="h-3.5 w-3.5 animate-spin text-blue-500" /> : <Search className="h-3.5 w-3.5 text-zinc-400" />}
              </button>
           </div>
        </div>
      </div>

      {/* Viewport */}
      <div 
        ref={scrollRef}
        {...scrollProps}
        className="flex-1 overflow-auto bg-white relative no-scrollbar cursor-grab active:cursor-grabbing phone-app-scroll"
      >
        <AnimatePresence mode="wait">
          {!openedSiteId ? (
            <motion.div 
              key="home"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="p-8"
            >
              <div className="flex flex-col items-center gap-8 py-12">
                 <div className="flex items-center gap-2">
                    <Globe className="h-10 w-10 text-blue-600 animate-pulse" />
                    <span className="text-3xl font-black italic tracking-tighter text-zinc-800">AURORA</span>
                 </div>
                 
                 <div className="grid grid-cols-4 gap-6 w-full max-w-xs">
                    {[
                      { id: "site-1", label: "Wiki", icon: BookOpen, color: "bg-amber-100 text-amber-600", url: "aurora.wiki/main" },
                      { id: "site-2", label: "Shop", icon: ShoppingBag, color: "bg-emerald-100 text-emerald-600", url: "aurora.marketplace/home" },
                      { id: "site-3", label: "Forum", icon: MessageSquare, color: "bg-blue-100 text-blue-600", url: "deep.aurora/chat" },
                      { id: "site-4", label: "Bank", icon: Lock, color: "bg-rose-100 text-rose-600", url: "aurora.bank" },
                    ].map(s => (
                      <button 
                        key={s.id}
                        onClick={() => navigateTo(s.url, s.id)}
                        className="flex flex-col items-center gap-2 group"
                      >
                         <div className={`h-12 w-12 rounded-2xl ${s.color} flex items-center justify-center shadow-lg transition-transform group-hover:-translate-y-1`}>
                            <s.icon className="h-6 w-6" />
                         </div>
                         <span className="text-[10px] font-bold text-zinc-500 uppercase tracking-widest">{s.label}</span>
                      </button>
                    ))}
                 </div>
              </div>

              <div className="mt-12 space-y-4">
                 <h3 className="text-[10px] font-black uppercase tracking-widest text-zinc-300 text-center">Top Trends</h3>
                 <div className="p-4 rounded-3xl bg-zinc-50 border border-zinc-200">
                    <div className="flex items-center justify-between py-2 border-b border-zinc-200">
                       <span className="text-xs font-bold text-zinc-700">#NovaEleição2024</span>
                       <span className="text-[10px] text-zinc-400">12k buscas</span>
                    </div>
                    <div className="flex items-center justify-between py-2">
                       <span className="text-xs font-bold text-zinc-700">Ouro em Aurora?</span>
                       <span className="text-[10px] text-zinc-400">8k buscas</span>
                    </div>
                 </div>
              </div>
            </motion.div>
          ) : (
            <motion.div 
              key={openedSiteId}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              className="p-6"
            >
              {openedSite && (
                <div className="space-y-6">
                  {openedSite.access === "password" && !unlockedIds.includes(openedSite.id) ? (
                    <div className="py-20 flex flex-col items-center gap-6 text-center">
                       <div className="h-20 w-20 rounded-full bg-rose-100 flex items-center justify-center">
                          <Lock className="h-10 w-10 text-rose-600" />
                       </div>
                       <div className="space-y-2">
                          <h2 className="text-xl font-black text-zinc-800">Página Protegida</h2>
                          <p className="text-xs text-zinc-500">Este conteúdo é restrito.</p>
                       </div>
                       <input 
                         type="password"
                         value={unlockCode}
                         onChange={(e) => setUnlockCode(e.target.value)}
                         placeholder="Senha de acesso"
                         className="w-full max-w-xs bg-zinc-100 rounded-xl p-4 text-center text-sm font-black outline-none ring-1 ring-zinc-200"
                       />
                       <button 
                        onClick={() => {
                          if (unlockCode === openedSite.passcode) {
                             setUnlockedIds(prev => [...prev, openedSite.id]);
                             setUnlockCode("");
                          }
                        }}
                        className="w-full max-w-xs bg-zinc-900 text-white rounded-xl py-4 text-xs font-black uppercase tracking-widest shadow-xl"
                       >
                        Desbloquear
                       </button>
                    </div>
                  ) : (
                    <div className="space-y-4">
                       <div className="flex items-center justify-between border-b border-zinc-100 pb-4">
                          <div>
                             <h1 className="text-2xl font-black text-zinc-800 uppercase italic tracking-tighter">{openedSite.title}</h1>
                             <div className="text-[10px] font-bold text-blue-600 uppercase tracking-widest">{openedSite.url}</div>
                          </div>
                          <div className="px-3 py-1 bg-zinc-100 rounded-full text-[8px] font-black uppercase tracking-widest text-zinc-400">{openedSite.category}</div>
                       </div>
                       
                       <div className="prose prose-sm font-medium text-zinc-600 leading-relaxed">
                          {openedSite.content.split("\n").map((p, i) => <p key={i}>{p}</p>)}
                       </div>

                       {openedSite.access === "restricted" && (
                         <div className="p-4 bg-amber-50 rounded-2xl border border-amber-200 flex gap-4">
                            <Info className="h-5 w-5 text-amber-600 shrink-0" />
                            <p className="text-[10px] font-bold text-amber-700 uppercase leading-tight">Este site contém conteúdo restrito ao Deep Aurora Server. Use com cautela.</p>
                         </div>
                       )}
                    </div>
                  )}
                </div>
              )}
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Master Tools Drawer */}
      {isMasterMode && (
        <div className="p-4 bg-zinc-900 text-zinc-400 border-t border-white/5">
           <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                 <Terminal className="h-4 w-4 text-teal-500" />
                 <span className="text-[10px] font-black uppercase tracking-widest text-teal-500">Root Bypass</span>
              </div>
              {openedSite?.access === "password" && !unlockedIds.includes(openedSite.id) && (
                <button 
                  onClick={handleMasterBypass}
                  className="bg-teal-600 text-white px-4 py-1.5 rounded-full text-[9px] font-black uppercase tracking-widest"
                >
                  Hack Website
                </button>
              )}
           </div>
        </div>
      )}
    </div>
  );
}
