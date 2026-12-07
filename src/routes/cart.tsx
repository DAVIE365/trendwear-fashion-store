import { createFileRoute, Link } from "@tanstack/react-router";
import { Trash2 } from "lucide-react";
import { useEffect, useState } from "react";
import { toast } from "sonner";
import { cartTotals, DISCOUNT_CODES, FREE_DELIVERY_THRESHOLD, formatKES, getProduct } from "@/lib/catalog";
import { useStore } from "@/lib/store";

export const Route = createFileRoute("/cart")({
  head: () => ({ meta: [{ title: "Your Cart | TrendWear" }, { name: "description", content: "Review the items in your TrendWear shopping cart." }, { property: "og:title", content: "Your Cart | TrendWear" }, { property: "og:description", content: "Review the items in your TrendWear shopping cart." }, { property: "og:type", content: "website" }, { name: "twitter:card", content: "summary_large_image" }] }),
  component: Cart,
});

function Cart() {
  const { cart, update, remove } = useStore();
  const [code, setCode] = useState("");
  const [active, setActive] = useState<string | null>(null);
  useEffect(() => setActive(sessionStorage.getItem("tw-code")), []);
  const lines = cart.map((c) => ({ ...c, p: getProduct(c.slug) })).filter((l) => l.p);
  const { subtotal, discount } = cartTotals(lines.map((l) => ({ price: l.p!.price, qty: l.qty })), active);

  if (lines.length === 0)
    return <div className="mx-auto max-w-xl px-4 py-24 text-center"><h1 className="text-3xl font-bold">Your cart is empty</h1><p className="mt-2 text-muted-foreground">Find something you love.</p><Link to="/shop" className="mt-6 inline-block rounded-full bg-gold px-8 py-3 font-semibold text-primary-foreground">Start shopping</Link></div>;

  return (
    <div className="mx-auto grid max-w-7xl grid-cols-[minmax(0,1fr)] gap-8 px-4 py-10 md:px-6 lg:grid-cols-[1fr_360px]">
      <div>
        <h1 className="mb-6 text-3xl font-bold">Shopping Cart</h1>
        <ul className="space-y-4">
          {lines.map((l, i) => { const p = l.p!; return (
            <li key={`${l.slug}-${l.size}-${l.color}`} className="grid grid-cols-[80px_minmax(0,1fr)] gap-4 rounded-2xl border border-border bg-card p-4 sm:grid-cols-[96px_minmax(0,1fr)_auto]">
              <img src={p.images[0]} alt={p.name} className="h-20 w-20 rounded-xl object-cover sm:h-24 sm:w-24" />
              <div className="min-w-0 space-y-2">
                <Link to="/product/$slug" params={{ slug: p.slug }} className="block truncate font-semibold hover:text-primary">{p.name}</Link>
                <p className="text-sm text-primary">{formatKES(p.price)}</p>
                <div className="flex flex-wrap gap-2 text-sm">
                  <select aria-label="Size" value={l.size} onChange={(e) => update(i, { size: e.target.value })} className="rounded-lg border border-input bg-background px-2 py-1">{p.sizes.map((s) => <option key={s}>{s}</option>)}</select>
                  <select aria-label="Colour" value={l.color} onChange={(e) => update(i, { color: e.target.value })} className="rounded-lg border border-input bg-background px-2 py-1">{p.colors.map((c) => <option key={c.name}>{c.name}</option>)}</select>
                  <input aria-label="Quantity" type="number" min={1} max={p.stock} value={l.qty} onChange={(e) => update(i, { qty: Math.max(1, Number(e.target.value) || 1) })} className="w-16 rounded-lg border border-input bg-background px-2 py-1" />
                </div>
              </div>
              <div className="col-span-2 flex items-center justify-between sm:col-span-1 sm:flex-col sm:items-end">
                <span className="font-bold">{formatKES(p.price * l.qty)}</span>
                <button aria-label="Remove item" onClick={() => remove(i)} className="text-muted-foreground hover:text-destructive"><Trash2 className="h-4 w-4" /></button>
              </div>
            </li>); })}
        </ul>
      </div>
      <aside className="h-fit space-y-4 rounded-2xl border border-border bg-card p-6">
        <h2 className="text-xl font-bold">Summary</h2>
        <form className="flex gap-2" onSubmit={(e) => { e.preventDefault(); const c = code.trim().toUpperCase(); if (DISCOUNT_CODES[c]) { setActive(c); sessionStorage.setItem("tw-code", c); toast.success(`Code ${c} applied`); } else toast.error("Invalid discount code"); }}>
          <input value={code} onChange={(e) => setCode(e.target.value)} placeholder="Discount code" aria-label="Discount code" className="min-w-0 flex-1 rounded-lg border border-input bg-background px-3 py-2 text-sm" />
          <button className="rounded-lg border border-primary px-4 text-sm text-primary">Apply</button>
        </form>
        <dl className="space-y-2 text-sm">
          <div className="flex justify-between"><dt>Subtotal</dt><dd>{formatKES(subtotal)}</dd></div>
          {discount > 0 && <div className="flex justify-between text-primary"><dt>Discount ({active})</dt><dd>-{formatKES(discount)}</dd></div>}
          <div className="flex justify-between text-muted-foreground"><dt>Delivery</dt><dd>Calculated at checkout</dd></div>
        </dl>
        {subtotal < FREE_DELIVERY_THRESHOLD && <p className="text-xs text-muted-foreground">Add {formatKES(FREE_DELIVERY_THRESHOLD - subtotal)} more for free standard delivery.</p>}
        <div className="flex justify-between border-t border-border pt-4 text-lg font-bold"><span>Total</span><span className="text-primary">{formatKES(subtotal - discount)}</span></div>
        <Link to="/checkout" className="block rounded-full bg-gold py-3 text-center font-semibold text-primary-foreground">Proceed to checkout</Link>
      </aside>
    </div>
  );
}
