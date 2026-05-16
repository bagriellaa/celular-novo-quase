import { useEffect, useMemo, useState } from "react";
import { 
  Play, 
  Search, 
  ThumbsUp, 
  Share2, 
  Clock, 
  MoreVertical, 
  ChevronLeft, 
  ShieldCheck, 
  Eye,
  MessageCircle,
  ThumbsDown,
  Maximize2
} from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import { useScrollDrag } from "../useScrollDrag";
import { PHONE_VIDEO_POSTS } from "../phoneContentMock";
import type { PhoneAppRenderProps } from "../phoneTypes";

function formatViews(views: number) {
  if (views >= 1000000) return `${(views / 1000000).toFixed(1)}M visualizações`;
  if (views >= 1000) return `${(views / 1000).toFixed(1)}K visualizações`;
  return `${views} visualizações`;
}

export function VideoApp({ isMasterMode }: PhoneAppRenderProps) {
  const [query, setQuery] = useState("");
  const [activeTag, setActiveTag] = useState("Todos");
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [isWatching, setIsWatching] = useState(false);
  const [likedIds, setLikedIds] = useState<string[]>([]);

  const tags = useMemo(() => {
    const allTags = PHONE_VIDEO_POSTS.flatMap(v => v.tags);
    return ["Todos", ...Array.from(new Set(allTags))];
  }, []);

  const filteredVideos = useMemo(() => {
    return [...PHONE_VIDEO_POSTS]
      .filter(v => {
        const byTag = activeTag === "Todos" || v.tags.includes(activeTag);
        const bySearch = !query || v.title.toLowerCase().includes(query.toLowerCase());
        return byTag && bySearch;
      })
      .sort((a, b) => new Date(b.publishedAtISO).getTime() - new Date(a.publishedAtISO).getTime());
  }, [query, activeTag]);

  const selectedVideo = PHONE_VIDEO_POSTS.find(v => v.id === selectedId);
  const { ref: feedRef, props: feedProps } = useScrollDrag("vertical");
  const { ref: watchRef, props: watchProps } = useScrollDrag("vertical");
  const { ref: tagsRef, props: tagsProps } = useScrollDrag("horizontal");

  const toggleLike = (id: string) => {
    setLikedIds(prev => prev.includes(id) ? prev.filter(x => x !== id) : [...prev, id]);
  };

  return (
    <div className="flex h-full flex-col bg-zinc-950 text-white overflow-hidden">
      <AnimatePresence mode="wait">
        {!isWatching ? (
          <motion.div 
            key="feed"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0, x: -20 }}
            className="flex h-full flex-col"
          >
            {/* Header */}
            <div className="p-6 pb-2">
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-2">
                   <div className="h-6 w-6 bg-red-600 rounded-lg flex items-center justify-center">
                      <Play className="h-3 w-3 fill-white" />
                   </div>
                   <h1 className="text-xl font-black italic tracking-tighter uppercase">View</h1>
                </div>
                <div className="h-8 w-8 rounded-full bg-zinc-800 ring-1 ring-white/10" />
              </div>
              <div className="relative mb-4">
                 <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-white/20" />
                 <input 
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Pesquisar vídeos..."
                  className="w-full bg-white/5 rounded-xl py-2.5 pl-10 pr-4 text-xs font-bold outline-none ring-1 ring-white/5 focus:ring-red-600/50 transition-all placeholder:uppercase"
                 />
              </div>
              <div 
                ref={tagsRef}
                {...tagsProps}
                className="flex gap-2 overflow-x-auto no-scrollbar pb-2 cursor-grab active:cursor-grabbing phone-app-scroll"
              >
                 {tags.map(t => (
                   <button 
                    key={t}
                    onClick={() => setActiveTag(t)}
                    className={`whitespace-nowrap px-4 py-1.5 rounded-full text-[9px] font-black uppercase tracking-widest transition-all ${activeTag === t ? "bg-red-600 text-white" : "bg-white/5 text-white/30"}`}
                   >
                    {t}
                   </button>
                 ))}
              </div>
            </div>

            {/* Video List */}
            <div 
              ref={feedRef}
              {...feedProps}
              className="flex-1 overflow-auto p-4 space-y-6 no-scrollbar cursor-grab active:cursor-grabbing phone-app-scroll"
            >
               {filteredVideos.map((v, i) => (
                 <motion.div 
                  key={v.id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.05 }}
                  onClick={() => { setSelectedId(v.id); setIsWatching(true); }}
                  className="group cursor-pointer"
                 >
                   <div className="relative aspect-video rounded-3xl overflow-hidden ring-1 ring-white/10 mb-3">
                      <img src={`https://picsum.photos/seed/${v.id}/800/450`} className="h-full w-full object-cover group-hover:scale-105 transition-transform duration-700" />
                      <div className="absolute inset-0 bg-black/20 group-hover:bg-black/0 transition-colors" />
                      <div className="absolute bottom-3 right-3 px-2 py-1 bg-black/80 backdrop-blur-md rounded-lg text-[9px] font-black tabular-nums">{v.duration}</div>
                      <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                         <div className="h-14 w-14 rounded-full bg-white/10 backdrop-blur-md flex items-center justify-center border border-white/20">
                            <Play className="h-6 w-6 fill-white" />
                         </div>
                      </div>
                   </div>
                   <div className="flex gap-3 px-2">
                      <div className="h-10 w-10 rounded-full bg-zinc-800 shrink-0 ring-1 ring-white/10 overflow-hidden">
                        <img src={`https://api.dicebear.com/7.x/pixel-art/svg?seed=${v.channel}`} className="h-full w-full" />
                      </div>
                      <div className="min-w-0">
                         <h3 className="text-sm font-bold leading-tight line-clamp-2 uppercase italic mb-1 tracking-tight">{v.title}</h3>
                         <div className="text-[10px] text-white/30 font-bold uppercase tracking-widest">{v.channel} • {formatViews(v.views)}</div>
                      </div>
                   </div>
                 </motion.div>
               ))}
            </div>
          </motion.div>
        ) : (
          <motion.div 
            key="player"
            initial={{ opacity: 0, scale: 1.1 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, y: 50 }}
            className="flex h-full flex-col bg-black"
          >
            {/* Player Area */}
            <div className="relative aspect-video w-full bg-zinc-900 flex items-center justify-center group h-72">
               <img src={`https://picsum.photos/seed/${selectedId}/800/450`} className="h-full w-full object-contain opacity-80" />
               <div className="absolute inset-0 bg-gradient-to-b from-black/80 via-transparent to-black/80 p-6 flex flex-col justify-between">
                  <div className="flex justify-between items-center">
                     <button onClick={() => setIsWatching(false)} className="p-2 bg-white/10 rounded-full backdrop-blur-md">
                        <ChevronLeft className="h-6 w-6" />
                     </button>
                     <Maximize2 className="h-5 w-5 text-white/40" />
                  </div>
                  <div className="flex flex-col gap-4">
                     <div className="flex items-center justify-center">
                        <div className="h-16 w-16 rounded-full bg-white/10 backdrop-blur-md border border-white/20 flex items-center justify-center">
                           <Play className="h-8 w-8 fill-white" />
                        </div>
                     </div>
                     <div className="space-y-2">
                        <div className="h-1 w-full bg-white/20 rounded-full overflow-hidden">
                           <div className="h-full w-1/3 bg-red-600 rounded-full" />
                        </div>
                        <div className="flex justify-between text-[9px] font-black uppercase tracking-widest text-white/40">
                           <span>02:14</span>
                           <span>{selectedVideo?.duration}</span>
                        </div>
                     </div>
                  </div>
               </div>
            </div>

            {/* Content Area */}
            <div 
              ref={watchRef}
              {...watchProps}
              className="flex-1 overflow-auto p-6 space-y-6 no-scrollbar cursor-grab active:cursor-grabbing phone-app-scroll"
            >
               <div className="space-y-4">
                  <h1 className="text-xl font-black italic tracking-tighter uppercase leading-tight">{selectedVideo?.title}</h1>
                  <div className="flex items-center justify-between border-y border-white/5 py-4">
                     <div className="flex items-center gap-3">
                        <div className="h-10 w-10 rounded-full bg-zinc-800 ring-1 ring-white/10 overflow-hidden">
                           <img src={`https://api.dicebear.com/7.x/pixel-art/svg?seed=${selectedVideo?.channel}`} className="h-full w-full" />
                        </div>
                        <div>
                           <div className="text-xs font-black uppercase tracking-widest">{selectedVideo?.channel}</div>
                           <div className="text-[9px] text-white/30 font-bold uppercase tracking-widest">1.2M Inscritos</div>
                        </div>
                     </div>
                     <button className="bg-white text-black px-4 py-2 rounded-full text-[10px] font-black uppercase tracking-widest active:scale-95 transition-transform">Inscrito</button>
                  </div>
               </div>

               <div className="flex justify-around py-2 border-b border-white/5">
                  <button onClick={() => toggleLike(selectedVideo?.id || "")} className="flex flex-col items-center gap-1 group">
                     <div className={`h-12 w-12 rounded-full bg-white/5 flex items-center justify-center transition-colors ${likedIds.includes(selectedVideo?.id || "") ? "bg-red-600/20 text-red-600" : "text-white/40"}`}>
                        <ThumbsUp className="h-5 w-5" />
                     </div>
                     <span className="text-[8px] font-black uppercase tracking-widest text-white/20">64k</span>
                  </button>
                  <div className="flex flex-col items-center gap-1 text-white/40">
                     <div className="h-12 w-12 rounded-full bg-white/5 flex items-center justify-center">
                        <MessageCircle className="h-5 w-5" />
                     </div>
                     <span className="text-[8px] font-black uppercase tracking-widest text-white/20">Comentários</span>
                  </div>
                  <div className="flex flex-col items-center gap-1 text-white/40">
                     <div className="h-12 w-12 rounded-full bg-white/5 flex items-center justify-center">
                        <Share2 className="h-5 w-5" />
                     </div>
                     <span className="text-[8px] font-black uppercase tracking-widest text-white/20">Compartilhar</span>
                  </div>
               </div>

               <div className="p-4 bg-white/5 rounded-2xl text-[11px] text-white/40 leading-relaxed italic">
                  {selectedVideo?.description}
               </div>

               {isMasterMode && (
                 <div className="mt-8 p-6 rounded-3xl border border-dashed border-red-500/30 bg-red-500/5 space-y-4">
                    <div className="flex items-center gap-2 text-red-500">
                       <ShieldCheck className="h-5 w-5" />
                       <span className="text-[10px] font-black uppercase tracking-widest">CCTV Feed Access</span>
                    </div>
                    <button 
                      onClick={() => {
                        window.confirm("Acessar FEED de segurança restrito?");
                      }}
                      className="w-full bg-red-600 py-4 rounded-xl text-[10px] font-black uppercase tracking-widest shadow-xl shadow-red-600/20"
                    >
                      <Eye className="mr-2 h-4 w-4 inline" />
                      Ver Gravação Deletada
                    </button>
                 </div>
               )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
