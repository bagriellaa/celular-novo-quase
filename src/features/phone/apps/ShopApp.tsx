import { useMemo, useState } from "react";
import { 
  ShoppingCart, 
  Truck, 
  Search, 
  Minus, 
  Plus, 
  ChevronRight, 
  Package, 
  CreditCard, 
  ShieldCheck, 
  Zap, 
  ShoppingBag,
  ArrowLeft
} from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import { useScrollDrag } from "../useScrollDrag";
import { PHONE_SHOP_ORDERS, PHONE_SHOP_PRODUCTS } from "../phoneContentMock";
import { usePhoneScopedState } from "../phoneScopedStorage";
import type { PhoneAppRenderProps, PhoneNotifyInput, PhoneShopOrder } from "../phoneTypes";

type ShopTab = "catalog" | "cart" | "orders";

function formatMoney(amount: number) {
  return amount.toLocaleString("en-US", { style: "currency", currency: "USD", minimumFractionDigits: 2 });
}

export function ShopApp({
  storageScope,
  isMasterMode,
  onNotify,
}: PhoneAppRenderProps) {
  const [tab, setTab] = useState<ShopTab>("catalog");
  const [wallet, setWallet] = usePhoneScopedState<number>(storageScope, "shop.wallet", 1500);
  const [category, setCategory] = useState("Todas");
  const [cart, setCart] = usePhoneScopedState<Record<string, number>>(storageScope, "shop.cart", {});
  const [orders, setOrders] = usePhoneScopedState<PhoneShopOrder[]>(storageScope, "shop.orders", PHONE_SHOP_ORDERS);
  const [isCheckingOut, setIsCheckingOut] = useState(false);
  const { ref: scrollRef, props: scrollProps } = useScrollDrag("vertical");
  const { ref: catRef, props: catProps } = useScrollDrag("horizontal");

  const categories = useMemo(() => ["Todas", ...Array.from(new Set(PHONE_SHOP_PRODUCTS.map(p => p.category)))], []);

  const filteredProducts = useMemo(() => {
    return PHONE_SHOP_PRODUCTS.filter(p => category === "Todas" || p.category === category);
  }, [category]);

  const cartEntries = useMemo(() => {
    return PHONE_SHOP_PRODUCTS.filter(p => (cart[p.id] || 0) > 0).map(p => ({
      product: p,
      qty: cart[p.id],
      total: p.price * cart[p.id]
    }));
  }, [cart]);

  const cartCount = cartEntries.reduce((sum, e) => sum + e.qty, 0);
  const cartTotal = cartEntries.reduce((sum, e) => sum + e.total, 0);

  const updateQty = (id: string, d: number) => {
    setCart(prev => {
      const q = (prev[id] || 0) + d;
      const updated = { ...prev };
      if (q <= 0) delete updated[id];
      else updated[id] = q;
      return updated;
    });
  };

  const handleCheckout = () => {
    if (cartCount === 0 || cartTotal > wallet) return;
    setIsCheckingOut(true);
    setTimeout(() => {
      const newOrder: PhoneShopOrder = {
        id: `ORD-${Math.floor(Math.random() * 9000) + 1000}`,
        itemCount: cartCount,
        total: cartTotal,
        status: "processing",
        placedAtISO: new Date().toISOString()
      };
      setWallet(w => w - cartTotal);
      setOrders(prev => [newOrder, ...prev]);
      setCart({});
      setTab("orders");
      setIsCheckingOut(false);
      
      if (onNotify) {
        onNotify({
          appId: "shop",
          title: "Market",
          body: `Pedido #${newOrder.id} confirmado! Total: ${formatMoney(cartTotal)}`
        });
      }
    }, 1500);
  };

  return (
    <div className="flex h-full flex-col bg-zinc-50 text-zinc-900 overflow-hidden">
      {/* Header */}
      <div className="bg-white border-b border-zinc-200 p-6 flex flex-col gap-4">
        <div className="flex items-center justify-between">
          <h1 className="text-2xl font-black italic tracking-tighter">Market</h1>
          <div className="flex gap-4">
             <button onClick={() => setTab("orders")} className="relative p-2 rounded-full hover:bg-zinc-100 transition-colors">
                <Truck className="h-5 w-5 text-zinc-400" />
                {orders.length > 0 && <div className="absolute top-1 right-1 h-2 w-2 bg-rose-500 rounded-full border-2 border-white" />}
             </button>
             <button onClick={() => setTab("cart")} className="relative p-2 rounded-full hover:bg-zinc-100 transition-colors">
                <ShoppingBag className="h-5 w-5 text-zinc-400" />
                {cartCount > 0 && <div className="absolute top-1 right-1 h-4 w-4 bg-zinc-900 text-white text-[8px] font-black flex items-center justify-center rounded-full border-2 border-white">{cartCount}</div>}
             </button>
          </div>
        </div>
        <div className="flex items-center justify-between">
           <span className="text-[10px] font-black uppercase tracking-widest text-zinc-300">Saldo Disponível</span>
           <span className="text-lg font-black tabular-nums">{formatMoney(wallet)}</span>
        </div>
      </div>

      {/* Tabs / Filters for Catalog */}
      {tab === "catalog" && (
        <div 
          ref={catRef}
          {...catProps}
          className="bg-white px-6 pb-4 border-b border-zinc-100 flex gap-2 overflow-x-auto no-scrollbar cursor-grab active:cursor-grabbing phone-app-scroll"
        >
          {categories.map(c => (
              <button 
                key={c} 
                onClick={() => setCategory(c)}
                className={`flex-shrink-0 px-4 py-1.5 rounded-full text-[10px] font-black uppercase tracking-widest transition-all ${category === c ? "bg-zinc-900 text-white" : "bg-zinc-100 text-zinc-400"}`}
              >
                {c}
              </button>
           ))}
        </div>
      )}

      {/* Main Content */}
      <div 
        ref={scrollRef}
        {...scrollProps}
        className="flex-1 overflow-auto p-6 no-scrollbar cursor-grab active:cursor-grabbing phone-app-scroll"
      >
        <AnimatePresence mode="wait">
          {tab === "catalog" && (
            <motion.div 
              key="catalog"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="grid grid-cols-1 gap-6"
            >
              {filteredProducts.map((p, idx) => (
                <motion.div 
                  key={p.id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: idx * 0.05 }}
                  className="bg-white rounded-[2.5rem] overflow-hidden shadow-sm ring-1 ring-zinc-200 group"
                >
                  <div className="relative h-48 overflow-hidden">
                    <img src={`https://picsum.photos/seed/${p.id}/600/400`} className="w-full h-full object-cover transition-transform group-hover:scale-105" />
                    <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-md px-4 py-1.5 rounded-2xl text-xs font-black shadow-lg">{formatMoney(p.price)}</div>
                  </div>
                  <div className="p-6">
                    <div className="flex justify-between items-start mb-2">
                       <div>
                          <h3 className="font-black text-lg leading-tight uppercase italic">{p.name}</h3>
                          <span className="text-[9px] font-bold text-zinc-400 uppercase tracking-widest">{p.category}</span>
                       </div>
                       {cart[p.id] ? (
                         <div className="flex items-center gap-3 bg-zinc-100 rounded-full px-2 py-1">
                            <button onClick={() => updateQty(p.id, -1)} className="p-1 rounded-full bg-white shadow-sm"><Minus className="h-3 w-3" /></button>
                            <span className="text-xs font-black">{cart[p.id]}</span>
                            <button onClick={() => updateQty(p.id, 1)} className="p-1 rounded-full bg-white shadow-sm"><Plus className="h-3 w-3" /></button>
                         </div>
                       ) : (
                         <button 
                           onClick={() => updateQty(p.id, 1)}
                           className="bg-zinc-900 text-white h-10 w-10 flex items-center justify-center rounded-full active:scale-90 transition-transform shadow-xl shadow-black/10"
                         >
                           <Plus className="h-5 w-5" />
                         </button>
                       )}
                    </div>
                    <p className="text-xs text-zinc-500 leading-relaxed line-clamp-2 italic">{p.description}</p>
                  </div>
                </motion.div>
              ))}
            </motion.div>
          )}

          {tab === "cart" && (
            <motion.div 
              key="cart"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              className="space-y-6"
            >
              <h2 className="text-xl font-black italic mb-6 flex items-center gap-2">
                <ArrowLeft onClick={() => setTab("catalog")} className="h-6 w-6 cursor-pointer" />
                Seu Carrinho
              </h2>
              
              {cartEntries.length === 0 ? (
                <div className="py-20 flex flex-col items-center text-zinc-300">
                   <Package className="h-12 w-12 mb-4" />
                   <span className="text-xs font-black uppercase tracking-widest">Carrinho Vazio</span>
                </div>
              ) : (
                <div className="space-y-4">
                   {cartEntries.map(e => (
                     <div key={e.product.id} className="bg-white p-4 rounded-3xl ring-1 ring-zinc-200 flex items-center gap-4">
                        <img src={`https://picsum.photos/seed/${e.product.id}/100/100`} className="h-16 w-16 rounded-2xl object-cover" />
                        <div className="flex-1 min-w-0">
                           <h4 className="font-bold text-sm truncate uppercase italic tracking-tight">{e.product.name}</h4>
                           <div className="text-[10px] text-zinc-400">{e.qty} un • {formatMoney(e.product.price)}</div>
                        </div>
                        <div className="text-sm font-black italic">{formatMoney(e.total)}</div>
                     </div>
                   ))}
                   
                   <div className="p-6 bg-zinc-900 text-white rounded-[2.5rem] mt-8 shadow-2xl">
                      <div className="flex justify-between mb-2 opacity-50 text-[10px] uppercase font-black tracking-widest">
                         <span>Subtotal</span>
                         <span>{formatMoney(cartTotal)}</span>
                      </div>
                      <div className="flex justify-between mb-6 text-xl font-black italic tracking-tighter">
                         <span>Total</span>
                         <span>{formatMoney(cartTotal)}</span>
                      </div>
                      <button 
                        onClick={handleCheckout}
                        disabled={isCheckingOut || cartTotal > wallet}
                        className="w-full bg-white text-zinc-900 py-4 rounded-2xl text-xs font-black uppercase tracking-widest flex items-center justify-center gap-2 active:scale-95 transition-all disabled:opacity-50"
                      >
                        {isCheckingOut ? <Zap className="animate-pulse h-4 w-4" /> : <CreditCard className="h-4 w-4" />}
                        {isCheckingOut ? "Confirmando..." : "Finalizar Pedido"}
                      </button>
                   </div>
                </div>
              )}
            </motion.div>
          )}

          {tab === "orders" && (
            <motion.div 
               key="orders"
               initial={{ opacity: 0, scale: 0.95 }}
               animate={{ opacity: 1, scale: 1 }}
               className="space-y-6"
            >
              <h2 className="text-xl font-black italic mb-6">Meus Pedidos</h2>
              {orders.map(order => (
                <div key={order.id} className="bg-white p-6 rounded-3xl ring-1 ring-zinc-200 flex items-center justify-between">
                   <div className="flex items-center gap-4">
                      <div className="h-12 w-12 rounded-2xl bg-zinc-100 flex items-center justify-center">
                         <Package className="h-6 w-6 text-zinc-400" />
                      </div>
                      <div>
                         <div className="text-sm font-black uppercase italic tracking-tighter">Pedido #{order.id}</div>
                         <div className="text-[10px] text-zinc-400 font-bold uppercase tracking-widest">{order.itemCount} Itens • {formatMoney(order.total)}</div>
                      </div>
                   </div>
                   <div className="px-3 py-1 bg-emerald-100 text-emerald-700 rounded-full text-[8px] font-black uppercase tracking-widest">
                      {order.status}
                   </div>
                </div>
              ))}
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {isMasterMode && tab === "catalog" && (
        <div className="p-6 bg-zinc-950 border-t border-white/10 mb-20">
           <div className="flex items-center justify-between">
              <div className="flex items-center gap-2 text-rose-500">
                 <ShieldCheck className="h-4 w-4" />
                 <span className="text-[10px] font-black uppercase tracking-widest tracking-tighter">Market Bypass</span>
              </div>
              <button 
                onClick={() => setWallet(w => w + 5000)}
                className="bg-rose-600 text-white px-4 py-1.5 rounded-full text-[9px] font-black uppercase tracking-widest"
              >
                Injetar Créditos
              </button>
           </div>
        </div>
      )}
    </div>
  );
}
