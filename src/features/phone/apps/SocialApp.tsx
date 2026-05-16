import { useMemo, useState } from "react";
import { Hash, Heart, MessageSquare, SendHorizontal, Share2, Plus, Search, Home, User, MoreHorizontal, ShieldCheck, Info } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import { useScrollDrag } from "../useScrollDrag";
import { PHONE_SOCIAL_POSTS } from "../phoneContentMock";
import { usePhoneScopedState } from "../phoneScopedStorage";
import type { PhoneAppRenderProps, PhoneNotifyInput, PhoneSocialPost } from "../phoneTypes";

type SocialTab = "feed" | "explore" | "profile";

const STORIES = [
  { id: "s1", name: "Mestra", img: "https://picsum.photos/id/1027/100/100", active: true },
  { id: "s2", name: "Elena", img: "https://picsum.photos/id/1011/100/100", active: true },
  { id: "s3", name: "Kael", img: "https://picsum.photos/id/1005/100/100", active: false },
  { id: "s4", name: "Sarah", img: "https://picsum.photos/id/1025/100/100", active: true },
  { id: "s5", name: "Viktor", img: "https://picsum.photos/id/1012/100/100", active: false },
];

function formatPostTime(iso: string) {
  const date = new Date(iso);
  const diff = Date.now() - date.getTime();
  if (diff < 60000) return "agora";
  if (diff < 3600000) return `${Math.floor(diff / 60000)}m`;
  if (diff < 86400000) return `${Math.floor(diff / 3600000)}h`;
  return `${date.getDate()}/${date.getMonth() + 1}`;
}

export function SocialApp({
  characterName,
  storageScope,
  isMasterMode,
  onNotify,
}: PhoneAppRenderProps) {
  const [tab, setTab] = useState<SocialTab>("feed");
  const [draft, setDraft] = useState("");
  const [posts, setPosts] = usePhoneScopedState<PhoneSocialPost[]>(storageScope, "social.posts", PHONE_SOCIAL_POSTS);
  const [likedIds, setLikedIds] = usePhoneScopedState<string[]>(storageScope, "social.likedIds", []);

  const { ref: feedRef, props: feedProps } = useScrollDrag("vertical");
  const { ref: storiesRef, props: storiesProps } = useScrollDrag("horizontal");

  const toggleLike = (postId: string) => {
    setLikedIds(prev => prev.includes(postId) ? prev.filter(id => id !== postId) : [...prev, postId]);
  };

  const handlePublish = () => {
    if (!draft.trim()) return;
    const next: PhoneSocialPost = {
      id: `post-${Date.now()}`,
      author: characterName,
      handle: `@${characterName.toLowerCase().replace(/\s/g, "")}`,
      text: draft,
      createdAtISO: new Date().toISOString(),
      likes: 0,
      comments: 0,
      hashtags: draft.match(/#[a-z0-9]+/gi) || [],
    };
    setPosts(prev => [next, ...prev]);
    setDraft("");
    onNotify?.({ appId: "social", title: "Pulse", body: "Sua postagem foi enviada!" });
  };

  return (
    <div className="flex h-full flex-col bg-black text-white">
      {/* Header */}
      <div className="flex items-center justify-between p-4 border-b border-white/5">
        <span className="text-xl font-black tracking-tighter text-transparent bg-clip-text bg-gradient-to-r from-fuchsia-500 to-violet-500">PULSE</span>
        <div className="flex gap-4 text-white/50">
          <Heart className="h-5 w-5" />
          <MessageSquare className="h-5 w-5" />
        </div>
      </div>

      {/* Main Content */}
      <div 
        ref={feedRef}
        {...feedProps}
        className="flex-1 overflow-auto no-scrollbar pb-20 select-none cursor-grab active:cursor-grabbing phone-app-scroll"
      >
        {tab === "feed" && (
          <>
            {/* Stories */}
            <div 
              ref={storiesRef}
              {...storiesProps}
              className="flex gap-4 overflow-x-auto p-4 no-scrollbar cursor-grab active:cursor-grabbing phone-app-scroll"
            >
              <div className="flex flex-col items-center gap-1 shrink-0">
                <div className="relative h-16 w-16 rounded-full border-2 border-white/10 p-1 flex items-center justify-center bg-zinc-900">
                  <Plus className="h-6 w-6 text-white/40" />
                </div>
                <span className="text-[10px] text-white/40">Seu</span>
              </div>
              {STORIES.map(s => (
                <div key={s.id} className="flex flex-col items-center gap-1 shrink-0">
                  <div className={`h-16 w-16 rounded-full p-[2px] ${s.active ? "bg-gradient-to-tr from-yellow-400 via-fuchsia-500 to-violet-600" : "bg-white/10"}`}>
                    <img src={s.img} className="h-full w-full rounded-full border-2 border-black object-cover" />
                  </div>
                  <span className="text-[10px] text-white/70">{s.name}</span>
                </div>
              ))}
            </div>

            {/* Create Post */}
            <div className="px-4 py-2">
              <div className="rounded-3xl bg-white/5 p-4 ring-1 ring-white/10">
                <textarea 
                  value={draft}
                  onChange={(e) => setDraft(e.target.value)}
                  placeholder="No que está pensando?"
                  className="w-full bg-transparent text-sm outline-none resize-none no-scrollbar h-12"
                />
                <div className="mt-2 flex items-center justify-between">
                  <div className="flex gap-3 text-white/30">
                    <Hash className="h-4 w-4" />
                    <Share2 className="h-4 w-4" />
                  </div>
                  <button 
                    onClick={handlePublish}
                    className="rounded-full bg-fuchsia-600 px-4 py-1.5 text-[10px] font-black uppercase tracking-widest active:scale-95 transition-all"
                  >
                    Postar
                  </button>
                </div>
              </div>
            </div>

            {/* Feed Posts */}
            <div className="space-y-6 mt-4">
              {posts.map((post, idx) => {
                const liked = likedIds.includes(post.id);
                return (
                  <motion.div 
                    key={post.id} 
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: idx * 0.05 }}
                    className="space-y-3"
                  >
                    <div className="flex items-center justify-between px-4">
                      <div className="flex items-center gap-3">
                        <div className="h-9 w-9 rounded-full bg-zinc-800 ring-1 ring-white/10 overflow-hidden">
                          <img src={`https://picsum.photos/seed/${post.author}/100/100`} className="h-full w-full object-cover" />
                        </div>
                        <div>
                          <div className="text-xs font-bold">{post.author}</div>
                          <div className="text-[10px] text-white/40">{post.handle}</div>
                        </div>
                      </div>
                      <MoreHorizontal className="h-4 w-4 text-white/30" />
                    </div>

                    <div className="relative aspect-square px-2">
                      <div className="h-full w-full rounded-2xl bg-zinc-900 border border-white/5 overflow-hidden shadow-2xl">
                         <img src={`https://picsum.photos/seed/${post.id}/600/600`} className="h-full w-full object-cover opacity-90" />
                      </div>
                    </div>

                    <div className="px-4">
                      <div className="flex gap-4">
                        <motion.button 
                          whileTap={{ scale: 1.5 }}
                          onClick={() => toggleLike(post.id)}
                        >
                          <Heart className={`h-6 w-6 ${liked ? "fill-rose-500 text-rose-500" : "text-white"}`} />
                        </motion.button>
                        <MessageSquare className="h-6 w-6" />
                        <Share2 className="h-6 w-6" />
                      </div>
                      <div className="mt-2 text-xs font-bold">{post.likes + (liked ? 1 : 0)} curtidas</div>
                      <div className="mt-1 text-sm">
                        <span className="font-bold mr-2">{post.author}</span>
                        <span className="text-white/80">{post.text}</span>
                      </div>
                      <div className="mt-1 flex flex-wrap gap-1">
                        {post.hashtags.map(tag => <span key={tag} className="text-fuchsia-400 text-xs">#{tag.replace("#", "")}</span>)}
                      </div>
                      <div className="mt-1 text-[10px] uppercase text-white/20 font-medium tracking-widest">{formatPostTime(post.createdAtISO)}</div>
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </>
        )}

        {tab === "explore" && (
           <div className="p-4 grid grid-cols-3 gap-1">
              {[...Array(12)].map((_, i) => (
                <div key={i} className="aspect-square bg-zinc-900 rounded-sm overflow-hidden">
                  <img src={`https://picsum.photos/seed/explore-${i}/300/300`} className="h-full w-full object-cover opacity-60" />
                </div>
              ))}
           </div>
        )}

        {tab === "profile" && (
          <div className="p-6 flex flex-col items-center">
            <div className="h-24 w-24 rounded-full p-1 bg-gradient-to-tr from-fuchsia-500 to-violet-600 mb-4">
               <div className="h-full w-full rounded-full bg-zinc-900 flex items-center justify-center font-black text-2xl uppercase">
                  {characterName[0]}
               </div>
            </div>
            <div className="text-lg font-black">{characterName}</div>
            <div className="text-xs text-white/40 mb-6">@perfil_oficial</div>
            
            <div className="flex gap-8 text-center text-sm w-full border-y border-white/5 py-4">
               <div className="flex-1"><div className="font-black">12</div><div className="text-white/40 text-[10px]">POSTS</div></div>
               <div className="flex-1"><div className="font-black">1.2k</div><div className="text-white/40 text-[10px]">SEGUIDORES</div></div>
               <div className="flex-1"><div className="font-black">450</div><div className="text-white/40 text-[10px]">SEGUINDO</div></div>
            </div>

            {isMasterMode && (
              <div className="mt-8 w-full rounded-3xl bg-rose-500/10 p-6 flex flex-col gap-4 border border-rose-500/30">
                 <div className="flex items-center gap-2 text-rose-500">
                    <ShieldCheck className="h-4 w-4" />
                    <span className="text-[10px] font-black uppercase tracking-widest">Admin Control</span>
                 </div>
                 <button onClick={() => setPosts([])} className="w-full bg-rose-600 py-3 rounded-xl text-[10px] font-black uppercase">Limpar Todo o Feed</button>
              </div>
            )}
          </div>
        )}
      </div>

      {/* Bottom Nav */}
      <div className="absolute bottom-0 inset-x-0 h-20 bg-black/80 backdrop-blur-xl border-t border-white/10 flex items-center justify-around px-4">
        <button onClick={() => setTab("feed")} className={`p-4 ${tab === "feed" ? "text-white" : "text-white/30"}`}><Home className="h-6 w-6" /></button>
        <button onClick={() => setTab("explore")} className={`p-4 ${tab === "explore" ? "text-white" : "text-white/30"}`}><Search className="h-6 w-6" /></button>
        <div className="h-12 w-12 rounded-full bg-gradient-to-tr from-fuchsia-500 to-violet-600 grid place-items-center"><Plus className="h-6 w-6 text-white" /></div>
        <button onClick={() => setTab("profile")} className={`p-4 ${tab === "profile" ? "text-white" : "text-white/30"}`}><User className="h-6 w-6" /></button>
      </div>
    </div>
  );
}
