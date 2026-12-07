import { createFileRoute, Link } from "@tanstack/react-router";
import { departments, discountPct, products, type Department } from "@/lib/catalog";
import { ProductCard } from "@/components/site/ProductCard";

type Search = { q?: string; dept?: string; sub?: string; brand?: string; size?: string; color?: string; max?: number; rating?: number; instock?: boolean; sort?: string };

export const Route = createFileRoute("/shop")({
  validateSearch: (s: Record<string, unknown>): Search => {
    const out: Search = {};
    for (const k of ["q", "dept", "sub", "brand", "size", "color", "sort"] as const) {
      const v = s[k];
      if (typeof v === "string" && v) out[k] = v;
    }
    const max = Number(s["max"]);
    if (s["max"] !== undefined && !Number.isNaN(max)) out.max = max;
    const rating = Number(s["rating"]);
    if (s["rating"] !== undefined && !Number.isNaN(rating)) out.rating = rating;
    if (s["instock"] === true || s["instock"] === "true") out.instock = true;
    return out;
  },
  head: () => ({ meta: [{ title: "Shop All Fashion | TrendWear" }, { name: "description", content: "Browse clothing, shoes, sneakers, bags and accessories. Filter by size, colour, brand and price." }, { property: "og:title", content: "Shop All Fashion | TrendWear" }, { property: "og:description", content: "Browse clothing, shoes, sneakers, bags and accessories. Filter by size, colour, brand and price." }, { property: "og:type", content: "website" }, { name: "twitter:card", content: "summary_large_image" }] }),
  component: Shop,
});

export function filterProducts(s: Search) {
  let list = products.filter((p) => {
    if (s.q && !`${p.name} ${p.brand} ${p.subcategory}`.toLowerCase().includes(s.q.toLowerCase())) return false;
    if (s.dept && p.department !== s.dept) return false;
    if (s.sub && p.subcategory !== s.sub) return false;
    if (s.brand && p.brand !== s.brand) return false;
    if (s.size && !p.sizes.includes(s.size)) return false;
    if (s.color && !p.colors.some((c) => c.name === s.color)) return false;
    if (s.max !== undefined && p.price > s.max) return false;
    if (s.rating !== undefined && p.rating < s.rating) return false;
    if (s.instock && p.stock === 0) return false;
    return true;
  });
  const sorters: Record<string, (a: (typeof products)[number], b: (typeof products)[number]) => number> = {
    newest: (a, b) => a.addedDaysAgo - b.addedDaysAgo,
    popular: (a, b) => b.sold - a.sold,
    "price-asc": (a, b) => a.price - b.price,
    "price-desc": (a, b) => b.price - a.price,
    discount: (a, b) => discountPct(b) - discountPct(a),
  };
  const sorter = s.sort ? sorters[s.sort] : undefined;
  if (sorter) list = [...list].sort(sorter);
  return list;
}

const uniq = (xs: string[]) => [...new Set(xs)].sort();

function Shop() {
  const s = Route.useSearch();
  const navigate = Route.useNavigate();
  const set = (patch: { [K in keyof Search]?: Search[K] | undefined }) =>
    void navigate({
      to: ".",
      search: (prev) => {
        const next: Record<string, unknown> = { ...prev, ...patch };
        for (const k of Object.keys(next)) if (next[k] === undefined) delete next[k];
        return next as Search;
      },
    });
  const list = filterProducts(s);
  const scope = s.dept ? products.filter((p) => p.department === s.dept) : products;
  const title = departments.find((d) => d.key === (s.dept as Department))?.label ?? "All Products";
  const sel = "w-full rounded-lg border border-input bg-card px-3 py-2 text-sm";

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 md:px-6">
      <h1 className="text-3xl font-bold">{title}{s.sub ? ` · ${s.sub}` : ""}</h1>
      <p className="text-sm text-muted-foreground">{list.length} products{s.q ? ` matching "${s.q}"` : ""}</p>
      <div className="mt-6 flex flex-wrap gap-2">
        <Link to="/shop" search={{}} className={`rounded-full border px-4 py-1.5 text-sm ${!s.dept ? "border-primary bg-primary text-primary-foreground" : "border-border"}`}>All</Link>
        {departments.map((d) => (
          <Link key={d.key} to="/shop" search={{ dept: d.key }} className={`rounded-full border px-4 py-1.5 text-sm ${s.dept === d.key ? "border-primary bg-primary text-primary-foreground" : "border-border hover:border-primary"}`}>{d.label}</Link>
        ))}
      </div>
      <div className="mt-6 grid grid-cols-[minmax(0,1fr)] gap-8 lg:grid-cols-[240px_1fr]">
        <aside className="space-y-4 rounded-2xl border border-border bg-card/50 p-5">
          <label className="block text-sm font-medium">Search<input className={sel + " mt-1"} defaultValue={s.q ?? ""} onKeyDown={(e) => { if (e.key === "Enter") set({ q: e.currentTarget.value || undefined }); }} placeholder="Product name…" /></label>
          <label className="block text-sm font-medium">Category
            <select aria-label="Category" className={sel + " mt-1"} value={s.sub ?? ""} onChange={(e) => set({ sub: e.target.value || undefined })}>
              <option value="">All</option>{uniq(scope.map((p) => p.subcategory)).map((x) => <option key={x}>{x}</option>)}
            </select></label>
          <label className="block text-sm font-medium">Brand
            <select aria-label="Brand" className={sel + " mt-1"} value={s.brand ?? ""} onChange={(e) => set({ brand: e.target.value || undefined })}>
              <option value="">All</option>{uniq(scope.map((p) => p.brand)).map((x) => <option key={x}>{x}</option>)}
            </select></label>
          <label className="block text-sm font-medium">Size
            <select aria-label="Size" className={sel + " mt-1"} value={s.size ?? ""} onChange={(e) => set({ size: e.target.value || undefined })}>
              <option value="">Any</option>{[...new Set(scope.flatMap((p) => p.sizes))].map((x) => <option key={x}>{x}</option>)}
            </select></label>
          <label className="block text-sm font-medium">Colour
            <select aria-label="Colour" className={sel + " mt-1"} value={s.color ?? ""} onChange={(e) => set({ color: e.target.value || undefined })}>
              <option value="">Any</option>{uniq(scope.flatMap((p) => p.colors.map((c) => c.name))).map((x) => <option key={x}>{x}</option>)}
            </select></label>
          <label className="block text-sm font-medium">Max price: KSh {(s.max ?? 20000).toLocaleString()}
            <input type="range" min={1000} max={20000} step={500} value={s.max ?? 20000} onChange={(e) => set({ max: Number(e.target.value) >= 20000 ? undefined : Number(e.target.value) })} className="mt-2 w-full accent-primary" /></label>
          <label className="block text-sm font-medium">Min rating
            <select aria-label="Min rating" className={sel + " mt-1"} value={s.rating ?? ""} onChange={(e) => set({ rating: e.target.value ? Number(e.target.value) : undefined })}>
              <option value="">Any</option><option value="4">4★ & up</option><option value="4.5">4.5★ & up</option>
            </select></label>
          <label className="flex items-center gap-2 text-sm"><input type="checkbox" checked={!!s.instock} onChange={(e) => set({ instock: e.target.checked || undefined })} className="accent-primary" /> In stock only</label>
          <Link to="/shop" search={s.dept ? { dept: s.dept } : {}} className="block text-center text-sm text-primary">Clear filters</Link>
        </aside>
        <div>
          <div className="mb-4 flex justify-end">
            <select aria-label="Sort by" className="rounded-lg border border-input bg-card px-3 py-2 text-sm" value={s.sort ?? ""} onChange={(e) => set({ sort: e.target.value || undefined })}>
              <option value="">Recommended</option><option value="newest">Newest</option><option value="popular">Most popular</option>
              <option value="price-asc">Price: low to high</option><option value="price-desc">Price: high to low</option><option value="discount">Biggest discount</option>
            </select>
          </div>
          {list.length === 0 ? <p className="rounded-2xl border border-border p-10 text-center text-muted-foreground">No products match these filters.</p> :
            <div className="grid grid-cols-2 gap-4 md:grid-cols-3">{list.map((p) => <ProductCard key={p.slug} product={p} />)}</div>}
        </div>
      </div>
    </div>
  );
}
