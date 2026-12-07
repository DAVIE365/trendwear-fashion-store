import { Link, useNavigate } from "@tanstack/react-router";
import { Heart, Menu, Search, ShoppingBag, Truck, ShieldCheck, Headphones, X } from "lucide-react";
import { useState } from "react";
import { useStore } from "@/lib/store";
import { Logo } from "./Logo";

const nav = [
  { label: "Home", to: "/" as const },
  { label: "Shop", to: "/shop" as const },
  { label: "Men", to: "/shop" as const, dept: "men" },
  { label: "Women", to: "/shop" as const, dept: "women" },
  { label: "Shoes", to: "/shop" as const, dept: "shoes" },
  { label: "Accessories", to: "/shop" as const, dept: "accessories" },
  { label: "Kids", to: "/shop" as const, dept: "kids" },
  { label: "About", to: "/about" as const },
  { label: "Contact", to: "/contact" as const },
];

export function Header() {
  const { cart, wishlist } = useStore();
  const count = cart.reduce((n, i) => n + i.qty, 0);
  const [open, setOpen] = useState(false);
  const [q, setQ] = useState("");
  const navigate = useNavigate();
  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    setOpen(false);
    void navigate({ to: "/shop", search: { q } });
  };

  return (
    <header className="sticky top-0 z-40 border-b border-border bg-background/95 backdrop-blur">
      <div className="hidden border-b border-border bg-card/60 text-xs text-muted-foreground md:block">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-2">
          <span className="flex items-center gap-2"><Truck className="h-3.5 w-3.5 text-primary" /> Free delivery on orders over KSh 5,000</span>
          <span className="font-medium text-foreground">Discover Your Style | New Arrivals Every Week | <Link to="/shop" className="text-primary">Shop Now</Link></span>
          <span className="flex items-center gap-4">
            <span className="flex items-center gap-1.5"><ShieldCheck className="h-3.5 w-3.5 text-primary" /> 30-day returns</span>
            <span className="flex items-center gap-1.5"><Headphones className="h-3.5 w-3.5 text-primary" /> 24/7 support</span>
          </span>
        </div>
      </div>
      <div className="mx-auto flex max-w-7xl items-center gap-4 px-4 py-3 md:px-6">
        <button className="lg:hidden" aria-label="Open menu" onClick={() => setOpen(true)}><Menu /></button>
        <Logo />
        <nav className="mx-auto hidden items-center gap-6 text-sm lg:flex">
          {nav.map((n) => (
            <Link
              key={n.label}
              to={n.to}
              search={n.dept ? { dept: n.dept } : {}}
              activeOptions={{ exact: true, includeSearch: true }}
              className="py-2 text-foreground/85 transition-colors hover:text-primary data-[status=active]:border-b-2 data-[status=active]:border-primary data-[status=active]:text-primary"
            >
              {n.label}
            </Link>
          ))}
        </nav>
        <form onSubmit={submit} className="ml-auto hidden items-center gap-2 rounded-full border border-border bg-card px-4 py-2 xl:flex">
          <Search className="h-4 w-4 text-muted-foreground" />
          <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search products…" aria-label="Search products" className="w-44 bg-transparent text-sm outline-hidden placeholder:text-muted-foreground" />
        </form>
        <div className="ml-auto flex items-center gap-2 xl:ml-0">
          <Link to="/wishlist" aria-label="Wishlist" className="relative rounded-full border border-border p-2 hover:border-primary">
            <Heart className="h-5 w-5" />
            {wishlist.length > 0 && <span className="absolute -right-1 -top-1 grid h-5 w-5 place-items-center rounded-full bg-primary text-[10px] font-bold text-primary-foreground">{wishlist.length}</span>}
          </Link>
          <Link to="/cart" aria-label="Cart" className="relative rounded-full border border-border p-2 hover:border-primary">
            <ShoppingBag className="h-5 w-5" />
            {count > 0 && <span data-testid="cart-count" className="absolute -right-1 -top-1 grid h-5 w-5 place-items-center rounded-full bg-destructive text-[10px] font-bold text-destructive-foreground">{count}</span>}
          </Link>
        </div>
      </div>
      {open && (
        <div className="fixed inset-0 z-50 bg-background p-6 lg:hidden">
          <div className="flex items-center justify-between"><Logo /><button aria-label="Close menu" onClick={() => setOpen(false)}><X /></button></div>
          <form onSubmit={submit} className="mt-6 flex items-center gap-2 rounded-full border border-border bg-card px-4 py-3">
            <Search className="h-4 w-4 text-muted-foreground" />
            <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search products…" className="w-full bg-transparent outline-hidden" />
          </form>
          <nav className="mt-6 flex flex-col">
            {nav.map((n) => (
              <Link key={n.label} to={n.to} search={n.dept ? { dept: n.dept } : {}} onClick={() => setOpen(false)} className="border-b border-border py-4 text-xl font-semibold hover:text-primary">{n.label}</Link>
            ))}
          </nav>
        </div>
      )}
    </header>
  );
}
