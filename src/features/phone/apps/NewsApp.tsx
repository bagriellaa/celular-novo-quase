import { useEffect, useMemo, useState } from "react";
import { Search, ChevronLeft, Bookmark, Share2, Clock, Globe, ArrowRight, ShieldCheck, EyeOff, Eye } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import { useScrollDrag } from "../useScrollDrag";
import { PHONE_NEWS_ARTICLES } from "../phoneContentMock";
import type { PhoneAppRenderProps } from "../phoneTypes";

function formatNewsTime(iso: string) {
  const date = new Date(iso);
  const now = new Date();
  const diff = now.getTime() - date.getTime();
  if (diff < 3600000) return `${Math.floor(diff / 60000)}m atrás`;
  if (diff < 86400000) return `${Math.floor(diff / 3600000)}h atrás`;
  return date.toLocaleDateString("pt-BR");
}

export function NewsApp({ isMasterMode }: PhoneAppRenderProps) {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("Todas");
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [hiddenIds, setHiddenIds] = useState<string[]>([]);
  const [isReading, setIsReading] = useState(false);

  const categories = useMemo(() => {
    return ["Todas", ...Array.from(new Set(PHONE_NEWS_ARTICLES.map((article) => article.category)))];
  }, []);

  const { ref: feedRef, props: feedProps } = useScrollDrag("vertical");
  const { ref: articleRef, props: articleProps } = useScrollDrag("vertical");
  const { ref: catRef, props: catProps } = useScrollDrag("horizontal");

  const filteredArticles = useMemo(() => {
    return [...PHONE_NEWS_ARTICLES]
      .sort((a, b) => new Date(b.publishedAtISO).getTime() - new Date(a.publishedAtISO).getTime())
      .filter((article) => {
        if (!isMasterMode && hiddenIds.includes(article.id)) return false;
        const byCategory = category === "Todas" || article.category === category;
        const bySearch = !query || article.title.toLowerCase().includes(query.toLowerCase()) || article.content.toLowerCase().includes(query.toLowerCase());
        return byCategory && bySearch;
      });
  }, [query, category, hiddenIds, isMasterMode]);

  const featured = filteredArticles[0];
  const others = filteredArticles.slice(1);

  const selectedArticle = PHONE_NEWS_ARTICLES.find(a => a.id === selectedId);

  return (
    <div className="flex h-full flex-col bg-zinc-950 text-white overflow-hidden">
      <AnimatePresence mode="wait">
        {!isReading ? (
          <motion.div 
            key="feed"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, x: -20 }}
            className="flex h-full flex-col"
          >
            {/* Header */}
            <div className="px-6 pt-6 pb-2">
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-2">
                  <div className="h-6 w-6 bg-rose-600 rounded flex items-center justify-center font-bold text-[10px]">AN</div>
                  <h1 className="text-xl font-black tracking-tighter uppercase italic">Aurora News</h1>
                </div>
                <div className="text-[10px] font-bold text-white/30 tracking-widest uppercase">Live Updates</div>
              </div>
              
              <div className="relative mb-4">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-white/20" />
                <input 
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Pesquisar fatos..."
                  className="w-full rounded-xl bg-white/5 py-2.5 pl-10 pr-4 text-xs outline-none ring-1 ring-white/5 focus:ring-rose-500/50 transition-all"
                />
              </div>

              <div 
                ref={catRef}
                {...catProps}
                className="flex gap-2 overflow-x-auto no-scrollbar pb-2 cursor-grab active:cursor-grabbing phone-app-scroll"
              >
                {categories.map(c => (
                  <button 
                    key={c}
                    onClick={() => setCategory(c)}
                    className={`whitespace-nowrap px-4 py-1.5 rounded-full text-[10px] font-bold uppercase tracking-widest transition-all ${category === c ? "bg-rose-600 text-white" : "bg-white/5 text-white/40 hover:bg-white/10"}`}
                  >
                    {c}
                  </button>
                ))}
              </div>
            </div>

            {/* Content List */}
            <div 
              ref={feedRef}
              {...feedProps}
              className="flex-1 overflow-auto px-6 py-4 space-y-8 no-scrollbar cursor-grab active:cursor-grabbing phone-app-scroll"
            >
              {featured && (
                <div 
                  onClick={() => { setSelectedId(featured.id); setIsReading(true); }}
                  className="group relative h-80 w-full overflow-hidden rounded-3xl ring-1 ring-white/10 cursor-pointer"
                >
                  <img src={`https://picsum.photos/seed/${featured.id}/600/800`} className="h-full w-full object-cover opacity-60 transition-transform group-hover:scale-105" />
                  <div className="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-transparent" />
                  <div className="absolute bottom-0 p-6">
                    <div className="flex items-center gap-2 mb-2">
                      <span className="bg-rose-600 text-white text-[8px] font-black uppercase px-2 py-0.5 rounded tracking-widest">BREAKING</span>
                      <span className="text-[10px] font-bold text-white/50">{featured.source}</span>
                    </div>
                    <h2 className="text-xl font-black leading-tight mb-2">{featured.title}</h2>
                    <p className="text-xs text-white/60 line-clamp-2">{featured.summary}</p>
                  </div>
                </div>
              )}

              <div className="space-y-6">
                <div className="flex items-center justify-between">
                  <h3 className="text-[10px] font-black uppercase tracking-[0.2em] text-white/30">Principais Histórias</h3>
                  <div className="h-px flex-1 bg-white/5 ml-4" />
                </div>
                
                {others.map((article, idx) => (
                  <motion.div 
                    key={article.id}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: idx * 0.05 }}
                    onClick={() => { setSelectedId(article.id); setIsReading(true); }}
                    className="flex gap-4 cursor-pointer group"
                  >
                    <div className="h-20 w-20 rounded-2xl overflow-hidden shrink-0 ring-1 ring-white/5">
                      <img src={`https://picsum.photos/seed/${article.id}/200/200`} className="h-full w-full object-cover opacity-80 group-hover:scale-110 transition-transform" />
                    </div>
                    <div className="flex flex-col justify-center min-w-0">
                      <div className="text-[9px] font-bold text-rose-500 uppercase tracking-widest mb-1">{article.category}</div>
                      <h4 className="text-sm font-bold leading-snug line-clamp-2 group-hover:text-rose-400 transition-colors uppercase italic tracking-tight">{article.title}</h4>
                      <div className="mt-1 flex items-center gap-2 text-[10px] text-white/30">
                        <Clock className="h-3 w-3" />
                        {formatNewsTime(article.publishedAtISO)}
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          </motion.div>
        ) : (
          <motion.div 
            key="article"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, scale: 0.95 }}
            className="flex h-full flex-col bg-zinc-950"
          >
            {/* Article Header */}
            <div className="flex justify-between items-center p-6 border-b border-white/5 bg-zinc-950/80 backdrop-blur-md sticky top-0 z-10">
              <button 
                onClick={() => setIsReading(false)}
                className="flex items-center gap-2 text-[10px] font-black uppercase tracking-widest text-white/40 hover:text-white"
              >
                <ChevronLeft className="h-4 w-4" />
                Voltar
              </button>
              <div className="flex gap-4 text-white/30">
                <Bookmark className="h-4 w-4" />
                <Share2 className="h-4 w-4" />
              </div>
            </div>

            {/* Article Content */}
            <div 
              ref={articleRef}
              {...articleProps}
              className="flex-1 overflow-auto no-scrollbar cursor-grab active:cursor-grabbing phone-app-scroll"
            >
              <img src={`https://picsum.photos/seed/${selectedArticle?.id}/800/600`} className="w-full aspect-video object-cover" />
              
              <div className="p-8 space-y-6">
                <div className="space-y-4">
                  <div className="flex items-center gap-3">
                    <span className="bg-rose-600 px-3 py-1 rounded text-[10px] font-black uppercase tracking-widest">{selectedArticle?.category}</span>
                    <span className="text-[10px] font-bold text-white/40 flex items-center gap-1 uppercase">
                      <Globe className="h-3 w-3" />
                      {selectedArticle?.source}
                    </span>
                  </div>
                  <h1 className="text-3xl font-black leading-tight italic tracking-tighter uppercase">{selectedArticle?.title}</h1>
                  <div className="flex items-center gap-4 text-[10px] text-white/30 border-y border-white/5 py-4 uppercase font-bold tracking-widest">
                    <span>Publicado em {formatNewsTime(selectedArticle?.publishedAtISO || "")}</span>
                    <span>5 min de leitura</span>
                  </div>
                </div>

                <div className="space-y-4 text-white/70 leading-relaxed text-sm">
                  {selectedArticle?.content.split("\n").map((p, i) => (
                    <p key={i}>{p}</p>
                  ))}
                </div>

                {isMasterMode && (
                  <div className="mt-12 p-6 rounded-3xl border border-dashed border-rose-500/30 bg-rose-500/5 space-y-4">
                    <div className="flex items-center gap-2 text-rose-500">
                      <ShieldCheck className="h-5 w-5" />
                      <span className="text-[10px] font-black uppercase tracking-widest">Master News Editor</span>
                    </div>
                    <button 
                      onClick={() => {
                        const id = selectedArticle?.id;
                        if (id) setHiddenIds(prev => prev.includes(id) ? prev.filter(x => x !== id) : [...prev, id]);
                      }}
                      className="w-full flex items-center justify-center gap-2 bg-rose-600 py-3 rounded-xl text-[10px] font-black uppercase"
                    >
                      {hiddenIds.includes(selectedArticle?.id || "") ? <Eye className="h-4 w-4" /> : <EyeOff className="h-4 w-4" />}
                      {hiddenIds.includes(selectedArticle?.id || "") ? "Tornar Público" : "Ocultar Notícia"}
                    </button>
                    <p className="text-[9px] text-white/30 italic text-center">Notícias ocultas não são visíveis para jogadores normais.</p>
                  </div>
                )}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
