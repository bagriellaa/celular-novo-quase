import { useState, useMemo } from "react";
import { 
  Plus, 
  Search, 
  StickyNote, 
  Trash2, 
  Archive, 
  MoreVertical, 
  X, 
  Check,
  ChevronLeft,
  ShieldCheck,
  Zap,
  Tag
} from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import { useScrollDrag } from "../useScrollDrag";
import { usePhoneScopedState } from "../phoneScopedStorage";
import type { PhoneAppRenderProps } from "../phoneTypes";

interface Note {
  id: string;
  title: string;
  content: string;
  color: string;
  category: "all" | "work" | "personal" | "secret";
  updatedAt: string;
}

const DEFAULT_NOTES: Note[] = [
  { id: "1", title: "Conta Banco", content: "ACC-7782 - Confirmar o dígito verificador na agência do centro.", color: "bg-amber-400", category: "work", updatedAt: "10:30" },
  { id: "2", title: "Senha Parcial", content: "Lado A: _ _ O _ T E\nLado B: 7 7 _ 1", color: "bg-blue-400", category: "secret", updatedAt: "Ontem" },
  { id: "3", title: "Mercado", content: "Ovos, leite, café e pão de centeio.", color: "bg-rose-400", category: "personal", updatedAt: "2h atrás" },
];

const COLORS = [
  { label: "Amarelo", class: "bg-amber-400" },
  { label: "Azul", class: "bg-blue-400" },
  { label: "Rosa", class: "bg-rose-400" },
  { label: "Cinza", class: "bg-zinc-600" },
];

export function NotesApp({ storageScope, isMasterMode }: PhoneAppRenderProps) {
  const [notes, setNotes] = usePhoneScopedState<Note[]>(storageScope, "notes.data", DEFAULT_NOTES);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [query, setQuery] = useState("");
  const [activeTab, setActiveTab] = useState<Note["category"]>("all");

  const filteredNotes = useMemo(() => {
    return notes.filter(n => {
      const byTab = activeTab === "all" || n.category === activeTab;
      const bySearch = n.title.toLowerCase().includes(query.toLowerCase()) || n.content.toLowerCase().includes(query.toLowerCase());
      return byTab && bySearch;
    });
  }, [notes, activeTab, query]);

  const editingNote = notes.find(n => n.id === editingId);
  const { ref: gridRef, props: gridProps } = useScrollDrag("vertical");
  const { ref: tabsRef, props: tabsProps } = useScrollDrag("horizontal");

  const updateNote = (id: string, updates: Partial<Note>) => {
    setNotes(prev => prev.map(n => n.id === id ? { ...n, ...updates } : n));
  };

  const createNote = () => {
    const id = `n-${Date.now()}`;
    const newNote: Note = {
      id,
      title: "Nova Nota",
      content: "",
      color: COLORS[Math.floor(Math.random() * COLORS.length)].class,
      category: "personal",
      updatedAt: "Agora"
    };
    setNotes(prev => [newNote, ...prev]);
    setEditingId(id);
  };

  const deleteNote = (id: string) => {
    setNotes(prev => prev.filter(n => n.id !== id));
    setEditingId(null);
  };

  return (
    <div className="flex h-full flex-col bg-zinc-950 text-white overflow-hidden">
      {!editingId ? (
        <motion.div 
          initial={{ opacity: 0 }} 
          animate={{ opacity: 1 }}
          className="flex h-full flex-col"
        >
          {/* Header */}
          <div className="p-6 pb-2">
            <div className="flex items-center justify-between mb-6">
              <h1 className="text-3xl font-black italic tracking-tighter">Keep</h1>
              <Search className="h-5 w-5 text-white/20" />
            </div>

            <div className="relative mb-6">
               <input 
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Buscar notas..."
                className="w-full bg-white/5 rounded-2xl py-3 px-4 text-xs font-medium outline-none ring-1 ring-white/10"
               />
            </div>

            <div 
              ref={tabsRef}
              {...tabsProps}
              className="flex gap-4 overflow-x-auto no-scrollbar pb-2 cursor-grab active:cursor-grabbing phone-app-scroll"
            >
               {(["all", "personal", "work", "secret"] as const).map(tab => (
                 <button 
                  key={tab}
                  onClick={() => setActiveTab(tab)}
                  className={`text-[10px] font-black uppercase tracking-widest pb-2 ${activeTab === tab ? "text-white border-b-2 border-white" : "text-white/20"}`}
                 >
                  {tab === "all" ? "Tudo" : tab === "personal" ? "Pessoal" : tab === "work" ? "Trabalho" : "Segredos"}
                 </button>
               ))}
            </div>
          </div>

          {/* Grid */}
          <div 
            ref={gridRef}
            {...gridProps}
            className="flex-1 overflow-auto px-4 py-4 no-scrollbar cursor-grab active:cursor-grabbing phone-app-scroll"
          >
            <div className="grid grid-cols-2 gap-3">
              {filteredNotes.map((n, i) => (
                <motion.div 
                  key={n.id}
                  initial={{ scale: 0.9, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  transition={{ delay: i * 0.05 }}
                  onClick={() => setEditingId(n.id)}
                  className={`aspect-square p-4 rounded-3xl ${n.color} text-zinc-900 flex flex-col justify-between shadow-xl cursor-pointer hover:rotate-1 transition-transform`}
                >
                  <div className="space-y-1">
                    <h3 className="font-black text-sm uppercase leading-tight line-clamp-2">{n.title}</h3>
                    <p className="text-[10px] font-bold opacity-60 leading-tight line-clamp-4">{n.content}</p>
                  </div>
                  <div className="flex items-center justify-between opacity-40">
                    <span className="text-[8px] font-black uppercase tracking-widest">{n.updatedAt}</span>
                    <StickyNote className="h-4 w-4" />
                  </div>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Floating Action Button */}
          <button 
            onClick={createNote}
            className="absolute bottom-8 right-8 h-16 w-16 rounded-full bg-white text-black shadow-2xl flex items-center justify-center active:scale-90 transition-all z-10"
          >
            <Plus className="h-8 w-8" />
          </button>
        </motion.div>
      ) : (
        <motion.div 
          initial={{ y: 50, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          className={`flex h-full flex-col ${editingNote?.color || "bg-zinc-900"} text-zinc-900`}
        >
          <div className="p-6 flex items-center justify-between">
            <button onClick={() => setEditingId(null)} className="p-2 bg-black/10 rounded-full">
              <ChevronLeft className="h-6 w-6" />
            </button>
            <div className="flex gap-4">
               <button onClick={() => deleteNote(editingId)} className="p-2 bg-black/10 rounded-full">
                  <Trash2 className="h-5 w-5" />
               </button>
               <button onClick={() => setEditingId(null)} className="p-2 bg-black/10 rounded-full">
                  <Check className="h-6 w-6" />
               </button>
            </div>
          </div>

          <div className="flex-1 p-8 space-y-6">
            <div className="flex gap-2">
               {COLORS.map(c => (
                 <button 
                  key={c.class}
                  onClick={() => updateNote(editingId, { color: c.class })}
                  className={`h-6 w-6 rounded-full border-2 ${c.class} ${editingNote?.color === c.class ? "border-black" : "border-transparent"}`}
                 />
               ))}
            </div>
            
            <input 
              value={editingNote?.title}
              onChange={(e) => updateNote(editingId, { title: e.target.value })}
              className="w-full bg-transparent text-3xl font-black uppercase tracking-tighter outline-none placeholder:opacity-20"
              placeholder="Título"
            />
            
            <textarea 
              value={editingNote?.content}
              onChange={(e) => updateNote(editingId, { content: e.target.value })}
              className="w-full bg-transparent flex-1 resize-none outline-none text-lg font-bold placeholder:opacity-20 leading-tight"
              placeholder="Comece a escrever..."
            />
          </div>

          <div className="p-6 border-t border-black/5 flex items-center justify-around opacity-40">
             <Tag className="h-5 w-5" />
             <Archive className="h-5 w-5" />
             <MoreVertical className="h-5 w-5" />
          </div>
        </motion.div>
      )}

      {isMasterMode && !editingId && (
        <div className="px-6 py-4 bg-black border-t border-white/5 mb-20">
           <div className="flex items-center justify-between">
              <div className="flex items-center gap-2 text-amber-500">
                 <ShieldCheck className="h-4 w-4" />
                 <span className="text-[10px] font-black uppercase tracking-widest tracking-tighter">Master Logs</span>
              </div>
              <button 
                onClick={() => {
                   const n: Note = { id: `m-${Date.now()}`, title: "DICA MESTRA", content: "O código do cofre é o ano da primeira notícia do Aurora News.", color: "bg-zinc-800", category: "secret", updatedAt: "Especial" };
                   setNotes(prev => [n, ...prev]);
                }}
                className="bg-amber-600 px-4 py-1.5 rounded-full text-[9px] font-black uppercase tracking-widest"
              >
                Injetar Dica
              </button>
           </div>
        </div>
      )}
    </div>
  );
}
