import { useMemo, useState } from "react";
import { 
  Search, 
  Phone, 
  MessageSquare, 
  Video, 
  MoreVertical, 
  ChevronRight, 
  Star, 
  User, 
  ShieldCheck, 
  Info,
  X
} from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import { useScrollDrag } from "../useScrollDrag";
import type { PhoneAppRenderProps } from "../phoneTypes";

interface Contact {
  id: string;
  name: string;
  phone: string;
  type: "Work" | "Friend" | "Family" | "Unknown";
  isFavorite: boolean;
  notes: string;
}

const DEFAULT_CONTACTS: Contact[] = [
  { id: "p1", name: "Camila Rocha", phone: "55 11 98822-1102", type: "Work", isFavorite: true, notes: "Arquiteta do projeto Aurora." },
  { id: "p2", name: "Bruno Alves", phone: "55 11 99933-4455", type: "Friend", isFavorite: false, notes: "Conhecido do clube de tiro." },
  { id: "p3", name: "Tyler", phone: "Hidden", type: "Unknown", isFavorite: true, notes: "Não atenda sem o sinal." },
  { id: "p4", name: "Agência Maze", phone: "0800-MAZE-01", type: "Work", isFavorite: false, notes: "Consultoria financeira." },
  { id: "p5", name: "Vanessa Mendes", phone: "55 21 97722-3344", type: "Family", isFavorite: false, notes: "" },
];

function getInitials(name: string) {
  return name.split(" ").map(n => n[0]).join("").slice(0, 2).toUpperCase();
}

export function ContactsApp({ isMasterMode }: PhoneAppRenderProps) {
  const [query, setQuery] = useState("");
  const [selectedId, setSelectedId] = useState<string | null>(null);

  const filteredContacts = useMemo(() => {
    return DEFAULT_CONTACTS
      .filter(c => c.name.toLowerCase().includes(query.toLowerCase()) || c.phone.includes(query))
      .sort((a, b) => a.name.localeCompare(b.name));
  }, [query]);

  const groupedContacts = useMemo<Record<string, Contact[]>>(() => {
    const groups: Record<string, Contact[]> = {};
    filteredContacts.forEach(c => {
      const char = c.name[0].toUpperCase();
      if (!groups[char]) groups[char] = [];
      groups[char].push(c);
    });
    return groups;
  }, [filteredContacts]);

  const selectedContact = DEFAULT_CONTACTS.find(c => c.id === selectedId);
  const { ref: listRef, props: listProps } = useScrollDrag("vertical");
  const { ref: profileRef, props: profileProps } = useScrollDrag("vertical");

  return (
    <div className="flex h-full flex-col bg-zinc-950 text-white overflow-hidden">
      <AnimatePresence mode="wait">
        {!selectedId ? (
          <motion.div 
            key="list"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0, x: -20 }}
            className="flex h-full flex-col"
          >
            {/* Header */}
            <div className="p-6 pb-2">
              <div className="flex items-center justify-between mb-6">
                <h1 className="text-3xl font-black tracking-tighter">Contatos</h1>
                <div className="h-10 w-10 rounded-full bg-white text-black flex items-center justify-center">
                   <PlusIcon className="h-6 w-6" />
                </div>
              </div>
              <div className="relative mb-6">
                <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-4 w-4 text-white/20" />
                <input 
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Pesquisar por nome..."
                  className="w-full bg-white/5 rounded-2xl py-3 pl-12 pr-4 text-sm font-medium outline-none ring-1 ring-white/10 focus:ring-blue-500/50 transition-all font-mono"
                />
              </div>
            </div>

            {/* Contacts List */}
            <div 
              ref={listRef}
              {...listProps}
              className="flex-1 overflow-auto px-6 py-2 no-scrollbar cursor-grab active:cursor-grabbing phone-app-scroll"
            >
               {Object.entries(groupedContacts).map(([char, list]) => (
                 <div key={char} className="mb-6">
                    <div className="text-[10px] font-black text-white/20 mb-3 ml-2 uppercase tracking-widest">{char}</div>
                    <div className="space-y-1">
                       {(list as Contact[]).map(c => (
                         <button 
                          key={c.id}
                          onClick={() => setSelectedId(c.id)}
                          className="w-full flex items-center justify-between p-3 rounded-2xl hover:bg-white/5 group transition-colors"
                         >
                           <div className="flex items-center gap-4">
                              <div className="h-10 w-10 rounded-full bg-zinc-800 flex items-center justify-center font-bold text-xs ring-1 ring-white/10">
                                 {getInitials(c.name)}
                              </div>
                              <div className="text-left">
                                 <div className="text-sm font-bold">{c.name}</div>
                                 <div className="text-[10px] text-white/30 uppercase tracking-widest font-bold">{c.type}</div>
                              </div>
                           </div>
                           <ChevronRight className="h-4 w-4 text-white/10 group-hover:text-white/40 transition-colors" />
                         </button>
                       ))}
                    </div>
                 </div>
               ))}
            </div>
          </motion.div>
        ) : (
          <motion.div 
            key="profile"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: 20 }}
            className="flex h-full flex-col bg-zinc-950"
          >
            {/* Profile Header */}
            <div className="relative h-72 flex flex-col items-center justify-center bg-gradient-to-b from-blue-600/20 to-transparent">
               <button 
                onClick={() => setSelectedId(null)}
                className="absolute top-6 left-6 p-2 bg-white/5 rounded-full hover:bg-white/10"
               >
                <X className="h-6 w-6" />
               </button>
               
               <div className="h-32 w-32 rounded-full bg-zinc-800 flex items-center justify-center font-black text-4xl mb-4 ring-4 ring-zinc-950 shadow-2xl">
                  {getInitials(selectedContact?.name || "?")}
               </div>
               <h2 className="text-2xl font-black tracking-tight mb-1">{selectedContact?.name}</h2>
               <div className="text-[10px] font-black uppercase tracking-[0.2em] text-white/30">{selectedContact?.type} Profile</div>

               <div className="absolute bottom-4 flex gap-4">
                  {[
                    { icon: Phone, color: "bg-emerald-500", label: "Chamada" },
                    { icon: MessageSquare, color: "bg-blue-500", label: "Mensagem" },
                    { icon: Video, color: "bg-indigo-500", label: "Vídeo" }
                  ].map(action => (
                    <button key={action.label} className={`${action.color} h-12 w-12 rounded-2xl flex items-center justify-center shadow-lg active:scale-90 transition-all ring-1 ring-white/10`}>
                       <action.icon className="h-5 w-5" />
                    </button>
                  ))}
               </div>
            </div>

            {/* Profile Content */}
            <div 
              ref={profileRef}
              {...profileProps}
              className="flex-1 overflow-auto p-8 space-y-8 no-scrollbar cursor-grab active:cursor-grabbing phone-app-scroll"
            >
               <div className="space-y-2">
                  <span className="text-[10px] font-black uppercase tracking-widest text-white/20">Telefone Móvel</span>
                  <div className="text-lg font-bold text-blue-400">{selectedContact?.phone}</div>
               </div>

               <div className="space-y-4">
                  <span className="text-[10px] font-black uppercase tracking-widest text-white/20">Anotações</span>
                  <div className="p-4 rounded-3xl bg-white/5 ring-1 ring-white/5 text-sm text-white/60 leading-relaxed italic">
                     {selectedContact?.notes || "Nenhuma nota informativa sobre este contato."}
                  </div>
               </div>

               {isMasterMode && (
                 <div className="p-6 rounded-3xl border border-dashed border-blue-500/30 bg-blue-500/5 space-y-4">
                    <div className="flex items-center gap-2 text-blue-500">
                       <ShieldCheck className="h-5 w-5" />
                       <span className="text-[10px] font-black uppercase tracking-widest">Master Data Analysis</span>
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                       <div className="p-3 bg-black/40 rounded-xl">
                          <div className="text-[8px] text-white/30 uppercase font-black mb-1">Última Chamada</div>
                          <div className="text-[10px] font-bold">Há 2 dias</div>
                       </div>
                       <div className="p-3 bg-black/40 rounded-xl">
                          <div className="text-[8px] text-white/30 uppercase font-black mb-1">Interações</div>
                          <div className="text-[10px] font-bold">144 Mensagens</div>
                       </div>
                    </div>
                    <button className="w-full bg-blue-600 py-3 rounded-xl text-[10px] font-black uppercase tracking-widest">Identificar Localização</button>
                 </div>
               )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

function PlusIcon({ className }: { className?: string }) {
  return (
    <svg 
      viewBox="0 0 24 24" 
      fill="none" 
      stroke="currentColor" 
      strokeWidth="2.5" 
      strokeLinecap="round" 
      strokeLinejoin="round" 
      className={className}
    >
      <line x1="12" y1="5" x2="12" y2="19"></line>
      <line x1="5" y1="12" x2="19" y2="12"></line>
    </svg>
  );
}
