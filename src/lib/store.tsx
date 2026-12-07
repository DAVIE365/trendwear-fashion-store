import { createContext, useContext, useEffect, useState, type ReactNode } from "react";

export type CartItem = { slug: string; size: string; color: string; qty: number };

type Store = {
  cart: CartItem[];
  wishlist: string[];
  add: (item: CartItem) => void;
  update: (index: number, patch: Partial<CartItem>) => void;
  remove: (index: number) => void;
  clear: () => void;
  toggleWish: (slug: string) => void;
};

const Ctx = createContext<Store | null>(null);

export function StoreProvider({ children }: { children: ReactNode }) {
  const [cart, setCart] = useState<CartItem[]>([]);
  const [wishlist, setWishlist] = useState<string[]>([]);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    try {
      setCart(JSON.parse(localStorage.getItem("tw-cart") ?? "[]") as CartItem[]);
      setWishlist(JSON.parse(localStorage.getItem("tw-wish") ?? "[]") as string[]);
    } catch {
      /* ignore corrupt storage */
    }
    setReady(true);
  }, []);
  useEffect(() => {
    if (ready) localStorage.setItem("tw-cart", JSON.stringify(cart));
  }, [cart, ready]);
  useEffect(() => {
    if (ready) localStorage.setItem("tw-wish", JSON.stringify(wishlist));
  }, [wishlist, ready]);

  const add = (item: CartItem) =>
    setCart((c) => {
      const i = c.findIndex((x) => x.slug === item.slug && x.size === item.size && x.color === item.color);
      if (i === -1) return [...c, item];
      return c.map((x, j) => (j === i ? { ...x, qty: x.qty + item.qty } : x));
    });
  const update = (index: number, patch: Partial<CartItem>) =>
    setCart((c) => c.map((x, j) => (j === index ? { ...x, ...patch } : x)));
  const remove = (index: number) => setCart((c) => c.filter((_, j) => j !== index));
  const clear = () => setCart([]);
  const toggleWish = (slug: string) =>
    setWishlist((w) => (w.includes(slug) ? w.filter((s) => s !== slug) : [...w, slug]));

  return (
    <Ctx.Provider value={{ cart, wishlist, add, update, remove, clear, toggleWish }}>{children}</Ctx.Provider>
  );
}

export function useStore() {
  const s = useContext(Ctx);
  if (!s) throw new Error("useStore must be inside StoreProvider");
  return s;
}
