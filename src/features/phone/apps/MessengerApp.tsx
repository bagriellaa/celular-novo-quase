import { useEffect, useMemo, useRef, useState } from "react";
import { ArrowLeft, Check, CheckCheck, MessageCircle, Search, SendHorizontal, MoreVertical, Phone, Video, ShieldCheck, Trash2 } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import { useScrollDrag } from "../useScrollDrag";
import type { PhoneChatContact, PhoneChatConversation, PhoneChatMessage } from "../phoneTypes";

function getInitials(name: string) {
  const parts = name.split(" ").filter(Boolean);
  if (parts.length === 0) return "?";
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return `${parts[0][0] ?? ""}${parts[1][0] ?? ""}`.toUpperCase();
}

function formatChatTime(iso: string) {
  return new Date(iso).toLocaleTimeString("pt-BR", {
    hour: "2-digit",
    minute: "2-digit",
  });
}

export function MessengerApp({
  characterName,
  storageScope,
  isMasterMode,
  selfId,
  contacts,
  conversations,
  messages,
  onSendMessage,
  onMarkConversationRead,
}: {
  characterName: string;
  storageScope: string;
  isMasterMode?: boolean;
  selfId: string;
  contacts: PhoneChatContact[];
  conversations: PhoneChatConversation[];
  messages: PhoneChatMessage[];
  onSendMessage: (conversationId: string, body: string) => void;
  onMarkConversationRead: (conversationId: string) => void;
}) {
  const [search, setSearch] = useState("");
  const [draft, setDraft] = useState("");
  const [activeConversationId, setActiveConversationId] = useState<string | null>(null);
  const [threadOpen, setThreadOpen] = useState(false);

  const contactMap = useMemo(() => Object.fromEntries(contacts.map(c => [c.id, c])), [contacts]);

  const filteredConversations = useMemo(() => {
    return conversations
      .filter(c => c.title.toLowerCase().includes(search.toLowerCase()))
      .sort((a, b) => new Date(b.updatedAtISO).getTime() - new Date(a.updatedAtISO).getTime());
  }, [conversations, search]);

  const activeConversation = activeConversationId ? conversations.find(c => c.id === activeConversationId) : null;
  const threadMessages = activeConversationId ? messages.filter(m => m.conversationId === activeConversationId).sort((a, b) => new Date(a.createdAtISO).getTime() - new Date(b.createdAtISO).getTime()) : [];
  const activeContact = activeConversation ? contactMap[activeConversation.contactId] : null;

  const handleSendMessage = () => {
    if (!activeConversationId || !draft.trim()) return;
    onSendMessage(activeConversationId, draft);
    setDraft("");
  };

  const { ref: listRef, props: listProps } = useScrollDrag();
  const { ref: threadRef, props: threadProps } = useScrollDrag();

  return (
    <div className="flex flex-1 flex-col bg-zinc-950 text-white overflow-hidden select-none">
      <AnimatePresence mode="wait">
        {!threadOpen ? (
          <motion.div 
            key="list"
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            className="flex flex-1 flex-col overflow-hidden"
          >
            {/* Header List */}
            <div className="p-6 pb-2">
              <div className="flex items-center justify-between mb-4">
                <h1 className="text-2xl font-black tracking-tight">Conecta</h1>
                <div className="h-10 w-10 rounded-full bg-zinc-800 ring-1 ring-white/10 overflow-hidden">
                  <div className="h-full w-full flex items-center justify-center font-bold text-xs uppercase">{characterName[0]}</div>
                </div>
              </div>
              <div className="relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-white/20" />
                <input 
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  placeholder="Buscar conversas..."
                  className="w-full rounded-2xl bg-white/5 py-3 pl-10 pr-4 text-xs outline-none ring-1 ring-white/10 focus:ring-blue-500/50 transition-all font-medium"
                />
              </div>
            </div>

            {/* Conversations List */}
            <div 
              ref={listRef}
              {...listProps}
              className="flex-1 overflow-auto px-4 py-4 space-y-2 no-scrollbar cursor-grab active:cursor-grabbing phone-app-scroll"
            >
              {filteredConversations.map(c => {
                const contact = contactMap[c.contactId];
                const lastMsg = messages.filter(m => m.conversationId === c.id).sort((a, b) => new Date(b.createdAtISO).getTime() - new Date(a.createdAtISO).getTime())[0];
                return (
                  <button 
                    key={c.id}
                    onClick={() => {
                      setActiveConversationId(c.id);
                      setThreadOpen(true);
                      onMarkConversationRead(c.id);
                    }}
                    className="w-full flex items-center gap-4 p-3 rounded-[1.5rem] hover:bg-white/5 transition-colors group relative"
                  >
                    <div className="relative">
                      <div className="h-14 w-14 rounded-full bg-zinc-800 ring-1 ring-white/10 overflow-hidden flex items-center justify-center font-bold text-lg">
                        {contact?.avatarSeed || getInitials(c.title)}
                      </div>
                      <div className="absolute bottom-0 right-0 h-4 w-4 rounded-full bg-emerald-500 border-4 border-zinc-950" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex justify-between items-center">
                        <span className="font-bold text-sm truncate">{c.title}</span>
                        <span className="text-[10px] text-white/30">{formatChatTime(c.updatedAtISO)}</span>
                      </div>
                      <div className="flex justify-between items-center mt-1">
                        <span className="text-xs text-white/40 truncate pr-4">{lastMsg?.body || "Inicie uma conversa"}</span>
                        {c.unreadCount > 0 && <div className="h-5 min-w-5 rounded-full bg-blue-500 flex items-center justify-center text-[10px] font-black px-1.5">{c.unreadCount}</div>}
                      </div>
                    </div>
                  </button>
                );
              })}
            </div>
          </motion.div>
        ) : (
          <motion.div 
            key="thread"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: 20 }}
            className="flex flex-1 flex-col relative overflow-hidden"
          >
            {/* Chat Header */}
            <div className="flex items-center justify-between p-4 border-b border-white/5 bg-zinc-950/80 backdrop-blur-xl z-10">
              <div className="flex items-center gap-3">
                <button onClick={() => setThreadOpen(false)} className="p-2 hover:bg-white/5 rounded-full transition-colors">
                  <ArrowLeft className="h-5 w-5" />
                </button>
                <div className="h-10 w-10 rounded-full bg-zinc-800 ring-1 ring-white/10 flex items-center justify-center font-bold text-xs">
                  {activeContact?.avatarSeed || getInitials(activeConversation?.title || "?")}
                </div>
                <div>
                  <div className="text-sm font-bold truncate max-w-[150px]">{activeConversation?.title}</div>
                  <div className="text-[10px] text-emerald-400 font-bold uppercase tracking-widest">Online</div>
                </div>
              </div>
              <div className="flex gap-4 text-white/30">
                <Video className="h-5 w-5" />
                <Phone className="h-5 w-5" />
                <MoreVertical className="h-5 w-5" />
              </div>
            </div>

            {/* Chat Messages */}
            <div 
              ref={threadRef}
              {...threadProps}
              className="flex-1 overflow-auto p-4 space-y-4 no-scrollbar bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] bg-repeat cursor-grab active:cursor-grabbing phone-app-scroll"
            >
              {threadMessages.map((m, i) => {
                const self = m.senderId === selfId;
                return (
                  <div key={m.id} className={`flex flex-col ${self ? "items-end" : "items-start"}`}>
                    <div className={`group relative max-w-[85%] rounded-2xl px-4 py-3 text-sm shadow-xl ${self ? "bg-blue-600 rounded-tr-sm" : "bg-zinc-800 rounded-tl-sm ring-1 ring-white/5"}`}>
                      <div>{m.body}</div>
                      <div className={`mt-1 flex items-center justify-end gap-1 text-[10px] ${self ? "text-white/60" : "text-white/30"}`}>
                        <span>{formatChatTime(m.createdAtISO)}</span>
                        {self && (m.status === "read" ? <CheckCheck className="h-3 w-3 text-white" /> : <Check className="h-3 w-3" />)}
                        
                        {isMasterMode && (
                          <button onClick={() => window.confirm("Deletar?")} className="opacity-0 group-hover:opacity-100 transition-opacity ml-2 pointer-events-auto">
                            <Trash2 className="h-3 w-3 text-rose-400" />
                          </button>
                        )}
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Chat Input */}
            <div className="p-4 bg-zinc-950/80 backdrop-blur-xl border-t border-white/5">
              <div className="flex items-center gap-2">
                <input 
                  value={draft}
                  onChange={(e) => setDraft(e.target.value)}
                  onKeyDown={e => e.key === "Enter" && handleSendMessage()}
                  placeholder="Sua mensagem..."
                  className="flex-1 rounded-2xl bg-white/5 p-4 text-sm outline-none ring-1 ring-white/10 focus:ring-blue-500/50 transition-all"
                />
                <button 
                  onClick={handleSendMessage}
                  className="h-12 w-12 rounded-2xl bg-blue-600 flex items-center justify-center shadow-lg shadow-blue-600/20 active:scale-90 transition-all disabled:opacity-50"
                  disabled={!draft.trim()}
                >
                  <SendHorizontal className="h-5 w-5" />
                </button>
              </div>
            </div>

            {isMasterMode && !threadOpen && (
              <div className="absolute right-4 bottom-24">
                 <div className="bg-rose-600 h-12 w-12 rounded-full grid place-items-center shadow-lg transform rotate-45 border-4 border-black">
                    <ShieldCheck className="h-6 w-6" />
                 </div>
              </div>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
