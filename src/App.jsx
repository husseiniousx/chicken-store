import React, { useMemo, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ShoppingCart, Minus, Plus, Search, Filter, Star, Truck, Clock, Phone, MapPin, X, Menu } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";

// --- Mock Data ---
const CATEGORIES = [
  { id: "all", label: "All" },
  { id: "fried", label: "Fried" },
  { id: "grilled", label: "Grilled" },
  { id: "spicy", label: "Spicy" },
  { id: "sides", label: "Sides" },
  { id: "drinks", label: "Drinks" },
];

const PRODUCTS = [
  { id: "c1", name: "Crispy Bucket (8 pcs)", price: 19.99, rating: 4.8, category: "fried", img: "https://images.unsplash.com/photo-1604908554035-9271922d8d30?q=80&w=1200&auto=format&fit=crop" },
  { id: "c2", name: "Grilled Quarter Meal", price: 9.5, rating: 4.6, category: "grilled", img: "https://images.unsplash.com/photo-1544025162-d76694265947?q=80&w=1200&auto=format&fit=crop" },
  { id: "c3", name: "Spicy Wings (6 pcs)", price: 7.99, rating: 4.7, category: "spicy", img: "https://images.unsplash.com/photo-1562967914-608f82629710?q=80&w=1200&auto=format&fit=crop" },
  { id: "c4", name: "Chicken Sandwich", price: 6.25, rating: 4.5, category: "fried", img: "https://images.unsplash.com/photo-1606756790138-261c1136b3ba?q=80&w=1200&auto=format&fit=crop" },
  { id: "c5", name: "Grilled Breast Box", price: 11.75, rating: 4.4, category: "grilled", img: "https://images.unsplash.com/photo-1613478223719-2ab802602423?q=80&w=1200&auto=format&fit=crop" },
  { id: "c6", name: "Loaded Fries", price: 4.5, rating: 4.2, category: "sides", img: "https://images.unsplash.com/photo-1550547660-d9450f859349?q=80&w=1200&auto=format&fit=crop" },
  { id: "c7", name: "Coleslaw", price: 2.25, rating: 4.1, category: "sides", img: "https://images.unsplash.com/photo-1544025164-237f83b661c2?q=80&w=1200&auto=format&fit=crop" },
  { id: "c8", name: "Iced Tea", price: 1.99, rating: 4.0, category: "drinks", img: "https://images.unsplash.com/photo-1497534446932-c925b458314e?q=80&w=1200&auto=format&fit=crop" },
  { id: "c9", name: "Spicy Tender Wrap", price: 5.95, rating: 4.3, category: "spicy", img: "https://images.unsplash.com/photo-1544025163-3077fab980d1?q=80&w=1200&auto=format&fit=crop" },
];

function formatPrice(n) {
  return new Intl.NumberFormat(undefined, { style: "currency", currency: "USD" }).format(n);
}

function useCart() {
  const [items, setItems] = useState({}); // id -> qty

  const add = (id) => setItems((s) => ({ ...s, [id]: (s[id] || 0) + 1 }));
  const dec = (id) => setItems((s) => {
    const next = { ...s };
    if (!next[id]) return s;
    next[id] -= 1;
    if (next[id] <= 0) delete next[id];
    return next;
  });
  const clear = () => setItems({});

  const entries = useMemo(() => {
    return Object.entries(items).map(([id, qty]) => ({
      product: PRODUCTS.find((p) => p.id === id),
      qty,
      lineTotal: (PRODUCTS.find((p) => p.id === id)?.price || 0) * qty,
    }));
  }, [items]);

  const subtotal = entries.reduce((a, e) => a + e.lineTotal, 0);
  const tax = subtotal * 0.07;
  const delivery = subtotal > 0 ? 2.5 : 0;
  const total = subtotal + tax + delivery;

  return { items, add, dec, clear, entries, subtotal, tax, delivery, total };
}

function NavBar({ onOpenCart, cartCount, onToggleMenu }) {
  return (
    <div className="sticky top-0 z-40 backdrop-blur bg-white/70 border-b">
      <div className="mx-auto max-w-6xl px-4 py-3 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <Button variant="ghost" size="icon" className="md:hidden" onClick={onToggleMenu}>
            <Menu className="h-5 w-5" />
          </Button>
          <div className="flex items-center gap-2">
            <div className="h-8 w-8 rounded-full bg-amber-400" />
            <span className="font-extrabold text-xl">Cluckin’ Good</span>
          </div>
        </div>
        <div className="hidden md:flex items-center gap-8 text-sm">
          <a className="hover:text-amber-600" href="#menu">Menu</a>
          <a className="hover:text-amber-600" href="#deals">Deals</a>
          <a className="hover:text-amber-600" href="#contact">Contact</a>
        </div>
        <Button onClick={onOpenCart} className="relative">
          <ShoppingCart className="h-4 w-4 mr-2" />
          Cart
          {cartCount > 0 && (
            <span className="absolute -top-2 -right-2 text-xs bg-amber-500 text-white rounded-full px-2 py-0.5">
              {cartCount}
            </span>
          )}
        </Button>
      </div>
    </div>
  );
}

function Hero() {
  return (
    <section className="bg-gradient-to-b from-amber-50 to-white">
      <div className="mx-auto max-w-6xl px-4 py-16 grid md:grid-cols-2 gap-10 items-center">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
          <h1 className="text-4xl md:text-5xl font-black leading-tight">
            Hot, Crispy, and <span className="text-amber-600">Made Fresh</span>.
          </h1>
          <p className="mt-4 text-gray-600 text-lg">
            Order signature fried and grilled chicken, sides, and drinks. Fast delivery in 30–40 minutes.
          </p>
          <div className="mt-6 flex gap-3">
            <Button className="bg-amber-600 hover:bg-amber-700">Order Now</Button>
            <Button variant="outline">View Deals</Button>
          </div>
          <div className="mt-8 grid grid-cols-3 gap-4 text-sm">
            <div className="flex items-center gap-2"><Truck className="h-4 w-4"/> Free delivery $20+</div>
            <div className="flex items-center gap-2"><Clock className="h-4 w-4"/> 30–40 min</div>
            <div className="flex items-center gap-2"><Star className="h-4 w-4"/> 4.7/5 rating</div>
          </div>
        </motion.div>
        <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.6, delay: 0.1 }} className="relative">
          <img src="https://images.unsplash.com/photo-1606756790138-261c1136b3ba?q=80&w=1600&auto=format&fit=crop" alt="Chicken" className="rounded-2xl shadow-xl w-full object-cover aspect-video"/>
          <Badge className="absolute top-4 right-4 bg-white text-amber-700 border">Best Seller</Badge>
        </motion.div>
      </div>
    </section>
  );
}

function Filters({ search, setSearch, category, setCategory }) {
  return (
    <div className="flex flex-col md:flex-row md:items-center gap-3">
      <div className="relative w-full md:w-80">
        <Input value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Search menu..." className="pl-9" />
        <Search className="h-4 w-4 absolute left-3 top-1/2 -translate-y-1/2 text-gray-500" />
      </div>
      <div className="flex flex-wrap gap-2 items-center">
        <Badge variant={category === "all" ? undefined : "outline"} className={category === "all" ? "bg-amber-600" : ""} onClick={() => setCategory("all")}>
          <Filter className="h-3 w-3 mr-1" /> All
        </Badge>
        {CATEGORIES.filter(c=>c.id!=="all").map((c) => (
          <Badge key={c.id} variant={category === c.id ? undefined : "outline"} className={category === c.id ? "bg-amber-600" : "cursor-pointer"} onClick={() => setCategory(c.id)}>
            {c.label}
          </Badge>
        ))}
      </div>
    </div>
  );
}

function ProductCard({ product, onAdd }) {
  return (
    <Card className="overflow-hidden hover:shadow-xl transition-shadow">
      <img src={product.img} alt={product.name} className="h-40 w-full object-cover" />
      <CardContent className="p-4">
        <div className="flex items-start justify-between gap-3">
          <div>
            <h3 className="font-bold leading-tight">{product.name}</h3>
            <div className="mt-1 flex items-center gap-1 text-amber-600 text-sm">
              <Star className="h-4 w-4 fill-amber-500" />
              <span>{product.rating}</span>
            </div>
          </div>
          <div className="text-right">
            <div className="text-lg font-extrabold">{formatPrice(product.price)}</div>
            <Button className="mt-2 bg-amber-600 hover:bg-amber-700" onClick={() => onAdd(product.id)}>Add</Button>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}

function MenuGrid({ list, onAdd }) {
  return (
    <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
      {list.map((p) => (
        <motion.div key={p.id} initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.2 }}>
          <ProductCard product={p} onAdd={onAdd} />
        </motion.div>
      ))}
    </div>
  );
}

function CartDrawer({ open, onClose, cart }) {
  return (
    <AnimatePresence>
      {open && (
        <motion.aside className="fixed inset-0 z-50" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
          <div className="absolute inset-0 bg-black/40" onClick={onClose} />
          <motion.div initial={{ x: 380 }} animate={{ x: 0 }} exit={{ x: 380 }} transition={{ type: "spring", stiffness: 260, damping: 25 }} className="absolute right-0 top-0 h-full w-full max-w-md bg-white shadow-2xl p-6 overflow-y-auto">
            <div className="flex items-center justify-between">
              <h3 className="text-xl font-bold">Your Order</h3>
              <Button variant="ghost" size="icon" onClick={onClose}><X className="h-5 w-5"/></Button>
            </div>

            <div className="mt-4 space-y-4">
              {cart.entries.length === 0 && (
                <p className="text-gray-500">Your cart is empty. Add something tasty!</p>
              )}
              {cart.entries.map(({ product, qty, lineTotal }) => (
                <div key={product.id} className="flex items-center gap-3">
                  <img src={product.img} alt={product.name} className="w-16 h-16 object-cover rounded"/>
                  <div className="flex-1">
                    <div className="font-semibold leading-tight">{product.name}</div>
                    <div className="text-sm text-gray-500">{formatPrice(product.price)} each</div>
                  </div>
                  <div className="flex items-center gap-2">
                    <Button size="icon" variant="outline" onClick={() => cart.dec(product.id)}><Minus className="h-4 w-4"/></Button>
                    <span className="w-6 text-center">{qty}</span>
                    <Button size="icon" onClick={() => cart.add(product.id)}><Plus className="h-4 w-4"/></Button>
                  </div>
                  <div className="w-20 text-right font-semibold">{formatPrice(lineTotal)}</div>
                </div>
              ))}
            </div>

            <div className="mt-6 border-t pt-4 space-y-2 text-sm">
              <div className="flex justify-between"><span>Subtotal</span><span>{formatPrice(cart.subtotal)}</span></div>
              <div className="flex justify-between"><span>Tax (7%)</span><span>{formatPrice(cart.tax)}</span></div>
              <div className="flex justify-between"><span>Delivery</span><span>{formatPrice(cart.delivery)}</span></div>
              <div className="flex justify-between text-base font-bold border-t pt-2"><span>Total</span><span>{formatPrice(cart.total)}</span></div>
              <Button className="w-full mt-2 bg-amber-600 hover:bg-amber-700" disabled={cart.entries.length===0}>Checkout</Button>
              <Button className="w-full" variant="outline" onClick={cart.clear} disabled={cart.entries.length===0}>Clear Cart</Button>
            </div>
          </motion.div>
        </motion.aside>
      )}
    </AnimatePresence>
  );
}

function Footer() {
  return (
    <footer id="contact" className="mt-16 border-t">
      <div className="mx-auto max-w-6xl px-4 py-10 grid md:grid-cols-3 gap-6 text-sm">
        <div>
          <div className="font-black text-lg">Cluckin’ Good</div>
          <p className="text-gray-600 mt-2">The crunch you crave — every day.</p>
        </div>
        <div className="space-y-2">
          <div className="flex items-center gap-2"><MapPin className="h-4 w-4"/> 123 Flavor St, Food City</div>
          <div className="flex items-center gap-2"><Phone className="h-4 w-4"/> +1 (555) 123-4567</div>
          <div className="flex items-center gap-2"><Clock className="h-4 w-4"/> Daily 11:00–23:00</div>
        </div>
        <div>
          <div className="font-semibold">Newsletter</div>
          <div className="flex mt-2 gap-2">
            <Input placeholder="you@email.com"/>
            <Button>Subscribe</Button>
          </div>
        </div>
      </div>
      <div className="text-center text-xs text-gray-500 pb-6">© {new Date().getFullYear()} Cluckin’ Good. All rights reserved.</div>
    </footer>
  );
}

export default function ChickenStoreApp() {
  const cart = useCart();
  const [drawer, setDrawer] = useState(false);
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("all");
  const [showMenu, setShowMenu] = useState(false);

  const filtered = useMemo(() => {
    return PRODUCTS.filter((p) =>
      (category === "all" || p.category === category) &&
      p.name.toLowerCase().includes(search.toLowerCase())
    );
  }, [search, category]);

  return (
    <div className="min-h-dvh bg-background text-foreground">
      <NavBar onOpenCart={() => setDrawer(true)} cartCount={cart.entries.length} onToggleMenu={() => setShowMenu((s) => !s)} />

      {/* Mobile menu */}
      <AnimatePresence>
        {showMenu && (
          <motion.div initial={{ height: 0 }} animate={{ height: "auto" }} exit={{ height: 0 }} className="md:hidden overflow-hidden border-b">
            <div className="px-4 pb-4 pt-2 flex flex-col gap-2 text-sm">
              <a className="hover:text-amber-600" href="#menu" onClick={()=>setShowMenu(false)}>Menu</a>
              <a className="hover:text-amber-600" href="#deals" onClick={()=>setShowMenu(false)}>Deals</a>
              <a className="hover:text-amber-600" href="#contact" onClick={()=>setShowMenu(false)}>Contact</a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <Hero />

      <section id="menu" className="mx-auto max-w-6xl px-4 py-12">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-2xl md:text-3xl font-black">Menu</h2>
          <div className="hidden md:block"><Filters search={search} setSearch={setSearch} category={category} setCategory={setCategory} /></div>
        </div>
        <div className="md:hidden mb-4"><Filters search={search} setSearch={setSearch} category={category} setCategory={setCategory} /></div>
        <MenuGrid list={filtered} onAdd={cart.add} />
      </section>

      <section id="deals" className="mx-auto max-w-6xl px-4 pb-12">
        <Card className="bg-amber-50 border-amber-100">
          <CardContent className="p-6 flex flex-col md:flex-row items-center justify-between gap-4">
            <div>
              <div className="font-black text-xl">🔥 Midweek Deal</div>
              <p className="text-sm text-amber-900">Buy any grilled box, get a free coleslaw. Use code <b>GRILLLOVE</b>.</p>
            </div>
            <Button className="bg-amber-600 hover:bg-amber-700">Apply Code</Button>
          </CardContent>
        </Card>
      </section>

      <Footer />

      <CartDrawer open={drawer} onClose={() => setDrawer(false)} cart={cart} />
    </div>
  );
}
