import { createFileRoute, Link } from "@tanstack/react-router";
import { CheckCircle2 } from "lucide-react";
import { useEffect, useState } from "react";
import { cartTotals, DELIVERY, deliveryFee, formatKES, getProduct, type DeliveryKey } from "@/lib/catalog";
import { useStore } from "@/lib/store";

export const Route = createFileRoute("/checkout")({
  head: () => ({ meta: [{ title: "Checkout | TrendWear" }, { name: "description", content: "Complete your TrendWear order with M-Pesa, card or cash on delivery." }, { property: "og:title", content: "Checkout | TrendWear" }, { property: "og:description", content: "Complete your TrendWear order with M-Pesa, card or cash on delivery." }, { property: "og:type", content: "website" }, { name: "twitter:card", content: "summary_large_image" }] }),
  component: Checkout,
});

const field = "w-full rounded-lg border border-input bg-background px-3 py-2.5 text-sm";

function Checkout() {
  const { cart, clear } = useStore();
  const [method, setMethod] = useState<DeliveryKey>("standard");
  const [pay, setPay] = useState("mpesa");
  const [code, setCode] = useState<string | null>(null);
  const [order, setOrder] = useState<string | null>(null);
  useEffect(() => setCode(sessionStorage.getItem("tw-code")), []);
  const lines = cart.map((c) => ({ ...c, p: getProduct(c.slug) })).filter((l) => l.p);
  const { subtotal, discount } = cartTotals(lines.map((l) => ({ price: l.p!.price, qty: l.qty })), code);
  const fee = deliveryFee(method, subtotal - discount);
  const total = subtotal - discount + fee;

  if (order)
    return (
      <div className="mx-auto max-w-xl px-4 py-24 text-center">
        <CheckCircle2 className="mx-auto h-16 w-16 text-primary" />
        <h1 className="mt-4 text-3xl font-bold">Order received!</h1>
        <p className="mt-2 text-muted-foreground">Your order number is <span className="font-bold text-foreground">{order}</span>. Payment status: <span className="text-primary">Pending</span>. We'll contact you to confirm.</p>
        <Link to="/shop" className="mt-6 inline-block rounded-full bg-gold px-8 py-3 font-semibold text-primary-foreground">Continue shopping</Link>
      </div>
    );
  if (lines.length === 0) return <div className="py-24 text-center"><h1 className="text-2xl font-bold">Your cart is empty</h1><Link to="/shop" className="text-primary">Go shopping</Link></div>;

  return (
    <form
      className="mx-auto grid max-w-7xl grid-cols-[minmax(0,1fr)] gap-8 px-4 py-10 md:px-6 lg:grid-cols-[1fr_380px]"
      onSubmit={(e) => {
        e.preventDefault();
        const d = new Date();
        setOrder(`TW-${d.getFullYear()}${String(d.getMonth() + 1).padStart(2, "0")}-${Math.floor(100000 + Math.random() * 900000)}`);
        clear(); sessionStorage.removeItem("tw-code");
      }}
    >
      <div className="space-y-8">
        <h1 className="text-3xl font-bold">Checkout</h1>
        <fieldset className="grid gap-4 rounded-2xl border border-border bg-card p-6 sm:grid-cols-2">
          <legend className="px-2 font-semibold">Delivery details</legend>
          <label className="text-sm">Full name<input required className={field} /></label>
          <label className="text-sm">Phone number<input required type="tel" placeholder="07XX XXX XXX" className={field} /></label>
          <label className="text-sm sm:col-span-2">Email address<input required type="email" className={field} /></label>
          <label className="text-sm">County<input required className={field} /></label>
          <label className="text-sm">Town<input required className={field} /></label>
          <label className="text-sm">Estate / neighbourhood<input required className={field} /></label>
          <label className="text-sm">Building / house<input className={field} /></label>
          <label className="text-sm sm:col-span-2">Delivery instructions<textarea rows={2} className={field} /></label>
        </fieldset>
        <fieldset className="space-y-3 rounded-2xl border border-border bg-card p-6">
          <legend className="px-2 font-semibold">Delivery option</legend>
          {(Object.keys(DELIVERY) as DeliveryKey[]).map((k) => (
            <label key={k} className={`flex cursor-pointer items-center justify-between rounded-xl border p-4 ${method === k ? "border-primary" : "border-border"}`}>
              <span className="flex items-center gap-3"><input type="radio" name="delivery" checked={method === k} onChange={() => setMethod(k)} className="accent-primary" />{DELIVERY[k].label}</span>
              <span className="text-sm">{deliveryFee(k, subtotal - discount) === 0 ? "Free" : formatKES(deliveryFee(k, subtotal - discount))}</span>
            </label>
          ))}
        </fieldset>
        <fieldset className="space-y-3 rounded-2xl border border-border bg-card p-6">
          <legend className="px-2 font-semibold">Payment</legend>
          {[["mpesa", "M-Pesa (STK Push)"], ["card", "Debit / credit card"], ["cod", "Cash on delivery"]].map(([k, label]) => (
            <label key={k} className={`flex cursor-pointer items-center gap-3 rounded-xl border p-4 ${pay === k ? "border-primary" : "border-border"}`}><input type="radio" name="pay" checked={pay === k} onChange={() => setPay(k!)} className="accent-primary" />{label}</label>
          ))}
          {pay === "mpesa" && <label className="block text-sm">Safaricom number for the payment prompt<input required type="tel" placeholder="2547XXXXXXXX" className={field} /></label>}
        </fieldset>
      </div>
      <aside className="h-fit space-y-4 rounded-2xl border border-border bg-card p-6">
        <h2 className="text-xl font-bold">Order summary</h2>
        <ul className="space-y-3">{lines.map((l) => <li key={`${l.slug}-${l.size}-${l.color}`} className="flex gap-3 text-sm"><img src={l.p!.images[0]} alt="" className="h-14 w-14 rounded-lg object-cover" /><span className="min-w-0 flex-1"><span className="block truncate font-medium">{l.p!.name}</span><span className="text-muted-foreground">{l.size} · {l.color} · ×{l.qty}</span></span><span>{formatKES(l.p!.price * l.qty)}</span></li>)}</ul>
        <dl className="space-y-2 border-t border-border pt-4 text-sm">
          <div className="flex justify-between"><dt>Subtotal</dt><dd>{formatKES(subtotal)}</dd></div>
          {discount > 0 && <div className="flex justify-between text-primary"><dt>Discount</dt><dd>-{formatKES(discount)}</dd></div>}
          <div className="flex justify-between"><dt>Delivery</dt><dd>{fee === 0 ? "Free" : formatKES(fee)}</dd></div>
        </dl>
        <div className="flex justify-between border-t border-border pt-4 text-lg font-bold"><span>Total payable</span><span className="text-primary">{formatKES(total)}</span></div>
        <button className="w-full rounded-full bg-gold py-3 font-semibold text-primary-foreground">Place order</button>
      </aside>
    </form>
  );
}
