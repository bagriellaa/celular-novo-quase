import { useState, useMemo } from "react";
import { 
  Grid3X3, 
  LayoutGrid, 
  Trash2, 
  Share2, 
  X, 
  Download, 
  Heart, 
  Info, 
  ChevronLeft, 
  FolderLock,
  Edit3,
  Check,
  ShieldCheck
} from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import { useScrollDrag } from "../useScrollDrag";
import { usePhoneScopedState } from "../phoneScopedStorage";
import type { PhoneAppRenderProps } from "../phoneTypes";

interface GalleryPhoto {
  id: string;
  url: string;
  category: "camera" | "whatsapp" | "screenshot" | "hidden";
  date: string;
  isFavorite: boolean;
}

const DEFAULT_PHOTOS: GalleryPhoto[] = [
  { id: "p1", url: "https://picsum.photos/seed/aurora1/600/800", category: "camera", date: "2024-05-10", isFavorite: true },
  { id: "p2", url: "https://picsum.photos/seed/aurora2/800/600", category: "whatsapp", date: "2024-05-11", isFavorite: false },
  { id: "p3", url: "https://picsum.photos/seed/aurora3/600/600", category: "camera", date: "2024-05-12", isFavorite: false },
  { id: "p4", url: "https://picsum.photos/seed/aurora4/800/1200", category: "screenshot", date: "2024-05-13", isFavorite: true },
  { id: "p5", url: "https://picsum.photos/seed/aurora5/1200/800", category: "camera", date: "2024-05-14", isFavorite: false },
  { id: "p6", url: "https://picsum.photos/seed/aurora6/600/800", category: "whatsapp", date: "2024-05-15", isFavorite: false },
  { id: "p7", url: "https://picsum.photos/seed/aurora7/800/600", category: "camera", date: "2024-05-16", isFavorite: false },
  { id: "p8", url: "https://picsum.photos/seed/aurora8/600/600", category: "screenshot", date: "2024-05-16", isFavorite: false },
];

export function GalleryApp({ storageScope, isMasterMode }: PhoneAppRenderProps) {
  const { ref: gridRef, props: gridProps } = useScrollDrag("vertical");
  const { ref: headerRef, props: headerProps } = useScrollDrag("horizontal");
  const { ref: filtersRef, props: filtersProps } = useScrollDrag("horizontal");

  const [photos, setPhotos] = usePhoneScopedState<GalleryPhoto[]>(storageScope, "gallery.photos", DEFAULT_PHOTOS);
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [activeTab, setActiveTab] = useState<"all" | "camera" | "favorites" | "hidden">("all");
  const [filter, setFilter] = useState<string>("none");

  const filteredPhotos = useMemo(() => {
    return photos.filter(p => {
      if (activeTab === "all") return p.category !== "hidden" || isMasterMode;
      if (activeTab === "camera") return p.category === "camera";
      if (activeTab === "favorites") return p.isFavorite;
      if (activeTab === "hidden") return p.category === "hidden";
      return true;
    });
  }, [photos, activeTab, isMasterMode]);

  const selectedPhoto = photos.find(p => p.id === selectedId);

  const toggleFavorite = (id: string) => {
    setPhotos(prev => prev.map(p => p.id === id ? { ...p, isFavorite: !p.isFavorite } : p));
  };

  const deletePhoto = (id: string) => {
    setPhotos(prev => prev.filter(p => p.id !== id));
    setSelectedId(null);
  };

  return (
    <div className="flex h-full flex-col bg-black text-white overflow-hidden">
      {/* Header */}
      {!selectedId && (
        <div className="p-6 pb-2">
          <div className="flex items-center justify-between mb-6">
            <h1 className="text-3xl font-black tracking-tight italic">Lumina</h1>
            <div className="flex gap-4">
              <LayoutGrid className="h-5 w-5 text-white/30" />
              <Info className="h-5 w-5 text-white/30" />
            </div>
          </div>
          
          <div 
            ref={headerRef}
            {...headerProps}
            className="flex gap-6 border-b border-white/5 pb-2 overflow-x-auto no-scrollbar cursor-grab active:cursor-grabbing phone-app-scroll"
          >
            {([
              ["all", "Todas"],
              ["camera", "Câmera"],
              ["favorites", "Favoritos"],
              ["hidden", "Privado"]
            ] as const).map(([id, label]) => (
              <button 
                key={id}
                onClick={() => setActiveTab(id)}
                className={`relative pb-2 text-[10px] font-black uppercase tracking-widest transition-all whitespace-nowrap ${
                  activeTab === id ? "text-white" : "text-white/20"
                }`}
              >
                {label}
                {activeTab === id && (
                  <motion.div layoutId="tab-underline" className="absolute bottom-0 inset-x-0 h-0.5 bg-white" />
                )}
                {id === "hidden" && !isMasterMode && <div className="absolute -right-2 top-0 text-[8px] text-zinc-800"><FolderLock className="h-2 w-2" /></div>}
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Grid */}
      <div 
        ref={gridRef}
        {...gridProps}
        className="flex-1 overflow-auto p-2 no-scrollbar cursor-grab active:cursor-grabbing select-none phone-app-scroll"
      >
        <div className="grid grid-cols-3 gap-1">
          {filteredPhotos.map((photo, idx) => (
            <motion.div 
              key={photo.id}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: idx * 0.02 }}
              onClick={() => setSelectedId(photo.id)}
              className="relative aspect-square cursor-pointer overflow-hidden group"
            >
              <img src={photo.url} className="h-full w-full object-cover transition-transform group-hover:scale-105" />
              {photo.isFavorite && (
                <div className="absolute top-2 right-2">
                   <Heart className="h-3 w-3 fill-rose-500 text-rose-500" />
                </div>
              )}
            </motion.div>
          ))}
        </div>
        {filteredPhotos.length === 0 && (
          <div className="flex h-64 flex-col items-center justify-center text-white/20">
             <LayoutGrid className="h-12 w-12 mb-2" />
             <span className="text-[10px] font-black uppercase tracking-widest">Nenhuma Foto</span>
          </div>
        )}
      </div>

      {/* Fullscreen Viewer */}
      <AnimatePresence>
        {selectedId && selectedPhoto && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-black flex flex-col"
          >
            <div className="flex items-center justify-between p-6 z-10 bg-gradient-to-b from-black to-transparent">
              <button onClick={() => setSelectedId(null)} className="p-2 bg-white/10 rounded-full backdrop-blur-md">
                <ChevronLeft className="h-6 w-6" />
              </button>
              <div className="flex gap-4">
                <button onClick={() => toggleFavorite(selectedPhoto.id)} className="p-2 bg-white/10 rounded-full backdrop-blur-md">
                   <Heart className={`h-5 w-5 ${selectedPhoto.isFavorite ? "fill-rose-500 text-rose-500" : ""}`} />
                </button>
                <button className="p-2 bg-white/10 rounded-full backdrop-blur-md">
                   <Share2 className="h-5 w-5" />
                </button>
              </div>
            </div>

            <div className="flex-1 flex items-center justify-center p-4 relative">
              <img 
                src={selectedPhoto.url} 
                className={`max-w-full max-h-full object-contain shadow-2xl transition-all duration-500 ${filter}`}
                style={{
                  filter: filter === "grayscale" ? "grayscale(1)" : 
                          filter === "sepia" ? "sepia(1)" : 
                          filter === "contrast" ? "contrast(2)" : "none"
                }}
              />
            </div>

            <div className="p-8 pb-12 bg-gradient-to-t from-black to-transparent flex flex-col items-center gap-6">
              <div 
                ref={filtersRef}
                {...filtersProps}
                className="flex gap-4 overflow-x-auto no-scrollbar pb-2 cursor-grab active:cursor-grabbing phone-app-scroll"
              >
                 {[
                   { id: "none", label: "Normal" },
                   { id: "grayscale", label: "P&B" },
                   { id: "sepia", label: "Sépia" },
                   { id: "contrast", label: "Drama" }
                 ].map(f => (
                   <button 
                    key={f.id}
                    onClick={() => setFilter(f.id)}
                    className={`px-4 py-2 rounded-xl text-[10px] font-bold uppercase tracking-widest ring-1 ring-white/10 transition-all ${filter === f.id ? "bg-white text-black" : "bg-white/5 text-white/40"}`}
                   >
                    {f.label}
                   </button>
                 ))}
              </div>

              <div className="flex justify-between w-full max-w-sm">
                <button className="flex flex-col items-center gap-2 text-white/40">
                  <Edit3 className="h-5 w-5" />
                  <span className="text-[8px] font-bold uppercase tracking-widest">Editar</span>
                </button>
                <button className="flex flex-col items-center gap-2 text-white/40">
                  <Download className="h-5 w-5" />
                  <span className="text-[8px] font-bold uppercase tracking-widest">Salvar</span>
                </button>
                <button 
                  onClick={() => deletePhoto(selectedPhoto.id)}
                  className="flex flex-col items-center gap-2 text-rose-500/80"
                >
                  <Trash2 className="h-5 w-5" />
                  <span className="text-[8px] font-bold uppercase tracking-widest">Apagar</span>
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Master Tools Footer */}
      {isMasterMode && !selectedId && (
        <div className="px-6 py-4 border-t border-white/5 bg-zinc-950">
           <div className="flex items-center justify-between">
              <div className="flex items-center gap-2 text-blue-500">
                 <ShieldCheck className="h-4 w-4" />
                 <span className="text-[10px] font-black uppercase tracking-widest">Image Forensic</span>
              </div>
              <button 
                onClick={() => {
                   const newPhoto: GalleryPhoto = { id: `m-${Date.now()}`, url: "https://picsum.photos/seed/hidden/800/1200", category: "hidden", date: "2024-05-16", isFavorite: false };
                   setPhotos(prev => [newPhoto, ...prev]);
                }}
                className="bg-blue-600 px-4 py-1.5 rounded-full text-[9px] font-black uppercase tracking-widest"
              >
                Injetar Foto Oculta
              </button>
           </div>
        </div>
      )}
    </div>
  );
}
