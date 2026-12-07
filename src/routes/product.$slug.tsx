import { createFileRoute, Link, notFound, useNavigate } from "@tanstack/react-router";
import { Heart, Minus, Plus } from "lucide-react";
import { useEffect, useState } from "react";
import { toast } from "sonner";
import { discountPct, formatKES, getProduct, products } from "@/lib/catalog";
import { useStore } from "@/lib/store";
import { ProductCard, Stars } from "@/components/site/ProductCard";

export const Route = createFileRoute("/product/$slug")({
  loader: ({ params }) => {
    const product = getProduct(params.slug);
    if (!product) throw notFound();
    return { slug: product.slug };
  },
  head: ({ loaderData }) => {
    const p = loaderData ? getProduct(loaderData.slug) : undefined;
    const title = p ? `${p.name} – ${p.brand} | TrendWear` : "Product | TrendWear";
    const desc = p ? `${p.name} by ${p.brand} for ${formatKES(p.price)}. Free delivery over KSh 5,000.` : "TrendWear product";
    return { meta: [{ title }, { name: "description", content: desc }, { property: "og:title", content: title }, { property: "og:description", content: desc }, { property: "og:type", content: "product" }, { name: "twitter:card", content: "summary_large_image" }, ...(p ? [] : [{ name: "robots", content: "noindex" }])] };
  },
  component: ProductPage,
  notFoundComponent: () => <div className="p-20 text-center"><h1 className="text-2xl font-bold">Product not found</h1><Link to="/shop" className="text-primary">Back to shop</Link></div>,
  errorComponent: () => <div className="p-20 text-center">Something went wrong loading this product.</div>,
});

const reviews = [
  { name: "Brian O.", rating: 5, text: "Fits perfectly and the quality is top notch." },
  { name: "Faith N.", rating: 4, text: "Looks exactly like the photos. Delivery took two days." },
];

function ProductPage() {
  const { slug } = Route.useLoaderData();
  const p = getProduct(slug)!;
  const { add, wishlist, toggleWish } = useStore();
  const navigate = useNavigate();
  const [img, setImg] = useState(0);
  const [size, setSize] = useState<string | null>(p.sizes.length === 1 ? (p.sizes[0] ?? null) : null);
  const [color, setColor] = useState(p.colors[0]?.name ?? "");
  const [qty, setQty] = useState(1);
  const [recent, setRecent] = useState<string[]>([]);

  useEffect(() => {
    setImg(0); setQty(1); setSize(p.sizes.length === 1 ? (p.sizes[0] ?? null) : null); setColor(p.colors[0]?.name ?? "");
    const prev = (JSON.parse(localStorage.getItem("tw-recent") ?? "[]") as string[]).filter((s) => s !== slug);
    setRecent(prev.slice(0, 6));
    localStorage.setItem("tw-recent", JSON.stringify([slug, ...prev].slice(0, 10)));
  }, [slug]);

  const d = discountPct(p);
  const out = p.stock === 0;
  const doAdd = () => {
    if (!size) { toast.error("Please select a size"); return false; }
    add({ slug: p.slug, size, color, qty });
    toast.success(`${p.name} added to cart`);
    return true;
  };
  const related = products.filter((x) => x.department === p.department && x.slug !== p.slug).slice(0, 4);
  const recentList = recent.map(getProduct).filter((x) => x !== undefined).slice(0, 4);

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 md:px-6">
      <nav className="mb-6 text-sm text-muted-foreground"><Link to="/shop" className="hover:text-primary">Shop</Link> / <Link to="/shop" search={{ dept: p.department }} className="capitalize hover:text-primary">{p.department}</Link> / {p.name}</nav>
      <div className="grid gap-10 lg:grid-cols-2">
        <div>
          <div className="overflow-hidden rounded-2xl border border-border bg-card"><img src={p.images[img]} alt={p.name} width={800} height={800} className="aspect-square w-full object-cover" /></div>
          {p.images.length > 1 && <div className="mt-3 flex gap-3">{p.images.map((src, i) => <button key={src} onClick={() => setImg(i)} aria-label={`Image ${i + 1}`} className={`h-20 w-20 overflow-hidden rounded-xl border-2 ${i === img ? "border-primary" : "border-border"}`}><img src={src} alt="" className="h-full w-full object-cover" /></button>)}</div>}
        </div>
        <div className="space-y-5">
          <span className="text-sm uppercase tracking-widest text-muted-foreground">{p.brand}</span>
          <h1 className="text-3xl font-bold md:text-4xl">{p.name}</h1>
          <div className="flex items-center gap-2 text-sm text-muted-foreground"><Stars rating={p.rating} /> {p.rating} · {p.reviews} reviews</div>
          <div className="flex items-baseline gap-3">
            <span className="text-3xl font-bold text-primary">{formatKES(p.price)}</span>
            {p.oldPrice && <span className="text-muted-foreground line-through">{formatKES(p.oldPrice)}</span>}
            {d > 0 && <span className="rounded-full bg-gold px-2.5 py-0.5 text-xs font-bold text-primary-foreground">-{d}%</span>}
          </div>
          <p className="text-muted-foreground">{p.description}</p>
          <div>
            <p className="mb-2 text-sm font-semibold">Colour: <span className="text-muted-foreground">{color}</span></p>
            <div className="flex gap-2">{p.colors.map((c) => <button key={c.name} aria-label={c.name} onClick={() => setColor(c.name)} className={`h-9 w-9 rounded-full border-2 ${color === c.name ? "border-primary" : "border-border"}`} style={{ backgroundColor: c.hex }} />)}</div>
          </div>
          <div>
            <p className="mb-2 text-sm font-semibold">Size</p>
            <div className="flex flex-wrap gap-2">{p.sizes.map((s) => <button key={s} onClick={() => setSize(s)} className={`min-w-12 rounded-lg border px-3 py-2 text-sm ${size === s ? "border-primary bg-primary text-primary-foreground" : "border-border hover:border-primary"}`}>{s}</button>)}</div>
          </div>
          <p className={`text-sm font-medium ${out ? "text-destructive" : p.stock < 10 ? "text-primary" : "text-muted-foreground"}`}>{out ? "Out of stock" : p.stock < 10 ? `Only ${p.stock} left in stock` : "In stock"}</p>
          <div className="flex flex-wrap items-center gap-3">
            <div className="flex items-center rounded-full border border-border">
              <button aria-label="Decrease quantity" className="p-3" onClick={() => setQty((q) => Math.max(1, q - 1))}><Minus className="h-4 w-4" /></button>
              <span className="w-8 text-center">{qty}</span>
              <button aria-label="Increase quantity" className="p-3" onClick={() => setQty((q) => Math.min(p.stock || 1, q + 1))}><Plus className="h-4 w-4" /></button>
            </div>
            <button disabled={out} onClick={doAdd} className="flex-1 rounded-full bg-gold px-6 py-3 font-semibold text-primary-foreground disabled:opacity-40">Add to Cart</button>
            <button disabled={out} onClick={() => { if (doAdd()) void navigate({ to: "/checkout" }); }} className="flex-1 rounded-full border border-foreground px-6 py-3 font-semibold hover:border-primary hover:text-primary disabled:opacity-40">Buy Now</button>
            <button aria-label="Add to wishlist" onClick={() => toggleWish(p.slug)} className="rounded-full border border-border p-3 hover:border-primary"><Heart className={`h-5 w-5 ${wishlist.includes(p.slug) ? "fill-primary text-primary" : ""}`} /></button>
          </div>
        </div>
      </div>
      <section className="mt-16">
        <h2 className="mb-4 text-2xl font-bold">Customer reviews</h2>
        <div className="grid gap-4 md:grid-cols-2">{reviews.map((r) => <div key={r.name} className="rounded-2xl border border-border bg-card p-5"><Stars rating={r.rating} /><p className="mt-2 text-muted-foreground">{r.text}</p><p className="mt-2 text-sm font-semibold">{r.name}</p></div>)}</div>
      </section>
      {related.length > 0 && <section className="mt-16"><h2 className="mb-4 text-2xl font-bold">You may also like</h2><div className="grid grid-cols-2 gap-4 md:grid-cols-4">{related.map((x) => <ProductCard key={x.slug} product={x} />)}</div></section>}
      {recentList.length > 0 && <section className="mt-16"><h2 className="mb-4 text-2xl font-bold">Recently viewed</h2><div className="grid grid-cols-2 gap-4 md:grid-cols-4">{recentList.map((x) => <ProductCard key={x.slug} product={x} />)}</div></section>}
    </div>
  );
}
