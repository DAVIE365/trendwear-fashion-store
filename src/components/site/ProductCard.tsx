import { Link } from "@tanstack/react-router";
import { Heart, Star } from "lucide-react";
import { toast } from "sonner";
import { discountPct, formatKES, type Product } from "@/lib/catalog";
import { useStore } from "@/lib/store";

export function Stars({ rating }: { rating: number }) {
  return (
    <span className="flex text-primary" aria-label={`${rating} out of 5`}>
      {[1, 2, 3, 4, 5].map((i) => <Star key={i} className={`h-3.5 w-3.5 ${i <= Math.round(rating) ? "fill-primary" : ""}`} />)}
    </span>
  );
}

export function ProductCard({ product }: { product: Product }) {
  const { add, wishlist, toggleWish } = useStore();
  const d = discountPct(product);
  const wished = wishlist.includes(product.slug);
  const out = product.stock === 0;
  return (
    <article className="group flex flex-col overflow-hidden rounded-2xl border border-border bg-card transition-all hover:-translate-y-1 hover:border-primary/60 hover:shadow-gold">
      <div className="relative aspect-square overflow-hidden bg-muted">
        <Link to="/product/$slug" params={{ slug: product.slug }}>
          <img src={product.images[0]} alt={product.name} loading="lazy" width={600} height={600} className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105" />
        </Link>
        <button aria-label={wished ? "Remove from wishlist" : "Add to wishlist"} onClick={() => toggleWish(product.slug)} className="absolute right-3 top-3 rounded-full bg-background/80 p-2 backdrop-blur hover:text-primary">
          <Heart className={`h-4 w-4 ${wished ? "fill-primary text-primary" : ""}`} />
        </button>
        {d > 0 && <span className="absolute bottom-3 left-3 rounded-full bg-gold px-2.5 py-0.5 text-xs font-bold text-primary-foreground">-{d}%</span>}
        <Link to="/product/$slug" params={{ slug: product.slug }} className="absolute inset-x-3 bottom-3 translate-y-3 rounded-full bg-background/90 py-1.5 text-center text-xs font-semibold opacity-0 transition-all group-hover:translate-y-0 group-hover:opacity-100 max-md:hidden">Quick view</Link>
      </div>
      <div className="flex flex-1 flex-col gap-1.5 p-4">
        <span className="text-[11px] uppercase tracking-wider text-muted-foreground">{product.brand}</span>
        <Link to="/product/$slug" params={{ slug: product.slug }} className="truncate font-semibold hover:text-primary">{product.name}</Link>
        <div className="flex items-center gap-1.5 text-xs text-muted-foreground"><Stars rating={product.rating} /> ({product.reviews})</div>
        <div className="flex items-baseline gap-2">
          <span className="font-bold text-primary">{formatKES(product.price)}</span>
          {product.oldPrice && <span className="text-xs text-muted-foreground line-through">{formatKES(product.oldPrice)}</span>}
        </div>
        <div className="flex gap-1.5">
          {product.colors.map((c) => <span key={c.name} title={c.name} className="h-3.5 w-3.5 rounded-full border border-border" style={{ backgroundColor: c.hex }} />)}
        </div>
        <button
          disabled={out}
          onClick={() => {
            const size = product.sizes[Math.floor(product.sizes.length / 2)] ?? "One size";
            add({ slug: product.slug, size, color: product.colors[0]?.name ?? "", qty: 1 });
            toast.success(`${product.name} added to cart (size ${size})`);
          }}
          className="mt-auto rounded-full bg-gold py-2 text-sm font-semibold text-primary-foreground transition-opacity hover:opacity-90 disabled:opacity-40"
        >
          {out ? "Out of stock" : "Add to Cart"}
        </button>
      </div>
    </article>
  );
}
