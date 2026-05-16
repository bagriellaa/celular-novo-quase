import { useMemo, useState } from "react";
import { Download, Search, Trash2, Star, CloudDownload, ShieldCheck, Zap, TrendingUp } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import { useScrollDrag } from "./useScrollDrag";
import { PHONE_APPS } from "./phoneMockData";
import type { PhoneAppCategory, PhoneAppId } from "./phoneTypes";

const CATEGORY_LABEL: Record<PhoneAppCategory, string> = {
  communication: "Social",
  bank: "Finanças",
  news: "Notícias",
  video: "Entretenimento",
  social: "Conexões",
  shop: "Mercado",
  games: "Diversão",
  security: "Segurança",
  utility: "Ferramentas",
  suspicious: "Especiais",
  hidden: "Privado",
};

function priceLabel(price?: number) {
  if (!price || price <= 0) return "GRÁTIS";
  return `$${price.toFixed(2)}`;
}

export function PhoneAppStore({
  installed,
  onInstall,
  onRemove,
}: {
  installed: PhoneAppId[];
  onInstall: (id: PhoneAppId) => void;
  onRemove: (id: PhoneAppId) => void;
}) {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState<PhoneAppCategory | "all">("all");

  const categories = useMemo(() => Array.from(new Set(PHONE_APPS.map((a) => a.category))), []);

  const filtered = useMemo(() => {
    return PHONE_APPS.filter((app) => {
      const byCategory = category === "all" || app.category === category;
      const byQuery = !query || app.name.toLowerCase().includes(query.toLowerCase());
      return byCategory && byQuery;
    });
  }, [query, category]);

  const featuredApp = PHONE_APPS[Math.floor(Math.random() * PHONE_APPS.length)];
  const { ref: categoriesRef, props: categoriesProps } = useScrollDrag("horizontal");
  const { ref: scrollRef, props: scrollProps } = useScrollDrag("vertical");

  return (
    <div 
      ref={scrollRef}
      {...scrollProps}
      className="flex-1 overflow-auto no-scrollbar flex flex-col gap-6 text-white p-4 pb-28 phone-app-scroll"
    >
      {/* Search Header */}
      <div className="flex flex-col gap-4">
        <div className="flex items-center justify-between">
          <h1 className="text-3xl font-black tracking-tight">Market</h1>
          <div className="h-10 w-10 rounded-full bg-zinc-800 ring-1 ring-white/10 overflow-hidden">
             <div className="h-full w-full flex items-center justify-center bg-blue-600 font-bold">A</div>
          </div>
        </div>
        <div className="relative">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-4 w-4 text-white/20" />
          <input 
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Apps, Jogos e mais..."
            className="w-full rounded-2xl bg-white/5 py-4 pl-12 pr-4 text-sm font-medium outline-none ring-1 ring-white/10 focus:ring-blue-500/50 transition-all"
          />
        </div>
      </div>

      {/* Featured Card */}
      {!query && category === "all" && (
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="relative h-64 w-full rounded-[2.5rem] overflow-hidden ring-1 ring-white/10 group cursor-pointer shadow-2xl"
        >
          <img src={`https://picsum.photos/seed/${featuredApp.id}/800/600`} className="h-full w-full object-cover opacity-60 group-hover:scale-105 transition-transform duration-700" />
          <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent" />
          <div className="absolute bottom-0 p-8">
            <span className="text-[10px] font-black uppercase tracking-[0.2em] text-blue-400 mb-2 block">App em Destaque</span>
            <div className="flex items-center gap-4">
               <div className="h-14 w-14 rounded-2xl bg-white/10 backdrop-blur-md flex items-center justify-center p-2 ring-1 ring-white/20">
                  <featuredApp.icon className={`h-8 w-8 ${featuredApp.accent}`} />
               </div>
               <div>
                  <h2 className="text-xl font-black">{featuredApp.name}</h2>
                  <p className="text-xs text-white/60">{CATEGORY_LABEL[featuredApp.category]}</p>
               </div>
            </div>
          </div>
        </motion.div>
      )}

      {/* Categories Scroll */}
      <div 
        ref={categoriesRef}
        {...categoriesProps}
        className="flex gap-2 overflow-x-auto no-scrollbar pb-2 select-none cursor-grab active:cursor-grabbing phone-app-scroll"
      >
        <button 
          onClick={() => setCategory("all")}
          className={`flex-shrink-0 px-6 py-2 rounded-full text-[10px] font-black uppercase tracking-widest transition-all ${category === "all" ? "bg-blue-600 text-white shadow-lg shadow-blue-600/30" : "bg-white/5 text-white/30 hover:bg-white/10"}`}
        >
          Tudo
        </button>
        {categories.map(cat => (
          <button 
            key={cat}
            onClick={() => setCategory(cat)}
            className={`flex-shrink-0 px-6 py-2 rounded-full text-[10px] font-black uppercase tracking-widest transition-all ${category === cat ? "bg-blue-600 text-white shadow-lg shadow-blue-600/30" : "bg-white/5 text-white/30 hover:bg-white/10"}`}
          >
            {CATEGORY_LABEL[cat]}
          </button>
        ))}
      </div>

      {/* Apps List */}
      <div className="space-y-4">
        <div className="flex items-center gap-2 mb-2 px-2">
           <TrendingUp className="h-4 w-4 text-blue-400" />
           <span className="text-[10px] font-black uppercase tracking-[0.2em] text-white/30">Principais Aplicativos</span>
        </div>
        
        {filtered.map((app, idx) => {
          const Icon = app.icon;
          const has = installed.includes(app.id);
          const rating = (4 + Math.random()).toFixed(1);
          const downloads = (Math.floor(Math.random() * 50) + 1).toString() + "k";
          
          return (
            <motion.div 
              key={app.id} 
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: idx * 0.05 }}
              className="group flex items-center justify-between gap-4 rounded-3xl bg-white/5 p-4 ring-1 ring-white/10 hover:bg-white/10 transition-all"
            >
              <div className="flex min-w-0 items-center gap-4">
                <div className="h-16 w-16 rounded-[1.5rem] bg-zinc-900 border border-white/5 flex items-center justify-center shadow-lg group-hover:scale-105 transition-transform">
                  <Icon className={`h-8 w-8 ${app.accent}`} />
                </div>
                <div className="min-w-0">
                  <div className="truncate text-sm font-black text-white">{app.name}</div>
                  <div className="text-[10px] font-bold text-white/30 uppercase tracking-wider mb-1">{CATEGORY_LABEL[app.category]}</div>
                  <div className="flex items-center gap-3">
                    <div className="flex items-center gap-1">
                       <Star className="h-3 w-3 fill-yellow-400 text-yellow-400" />
                       <span className="text-[10px] font-black text-white/60">{rating}</span>
                    </div>
                    <span className="text-[10px] font-bold text-white/20">{downloads} downloads</span>
                  </div>
                </div>
              </div>

              <div className="flex flex-col items-end gap-2">
                {app.isSystem ? (
                  <div className="rounded-full bg-white/5 px-4 py-2 text-[9px] font-black uppercase tracking-widest text-white/20 ring-1 ring-white/10">Sistema</div>
                ) : has ? (
                  <button 
                    onClick={() => onRemove(app.id)}
                    className="h-10 w-10 flex items-center justify-center rounded-full bg-rose-500/10 text-rose-400 hover:bg-rose-500 hover:text-white transition-all ring-1 ring-rose-500/20"
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                ) : (
                  <button 
                    onClick={() => onInstall(app.id)}
                    className="flex flex-col items-center gap-1"
                  >
                    <div className="px-6 py-2 rounded-full bg-blue-500 text-[10px] font-black uppercase tracking-widest shadow-xl shadow-blue-500/30 active:scale-90 transition-all">
                      Obter
                    </div>
                    <span className="text-[9px] font-bold text-white/30 lowercase">{priceLabel(app.price)}</span>
                  </button>
                )}
              </div>
            </motion.div>
          );
        })}
      </div>

      {!filtered.length && (
         <div className="flex flex-col items-center justify-center py-20 text-center">
            <Zap className="h-12 w-12 text-white/10 mb-4" />
            <div className="text-sm font-bold text-white/40 uppercase tracking-widest">Busca sem resultados</div>
            <p className="text-[10px] text-white/20 mt-1 uppercase">Tente outros termos de pesquisa</p>
         </div>
      )}
    </div>
  );
}
