import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, Headphones, RotateCcw, ShieldCheck, Truck } from "lucide-react";
import { categoryCards, heroImage, images, products } from "@/lib/catalog";
import { ProductCard, Stars } from "@/components/site/ProductCard";

export const Route = createFileRoute("/")({
  head: () => ({ meta: [{ title: "Premium Fashion, Unbeatable Prices | TrendWear" }, { name: "description", content: "Shop the latest clothing, sneakers, shoes and accessories for men, women and kids. Fast delivery across Kenya." }, { property: "og:title", content: "Premium Fashion, Unbeatable Prices | TrendWear" }, { property: "og:description", content: "Shop the latest clothing, sneakers, shoes and accessories for men, women and kids. Fast delivery across Kenya." }, { property: "og:type", content: "website" }, { name: "twitter:card", content: "summary_large_image" }] }),
  component: Home,
});

const testimonials = [
  { name: "Sarah Wanjiku", text: "Amazing quality and fast delivery to Westlands. Highly recommended!" },
  { name: "David K. Mwangi", text: "Great service and stylish sneakers. Paying with M-Pesa was so easy." },
  { name: "Emily Achieng", text: "Trendy designs and excellent prices. My new favourite store." },
];

function Section({ title, sub, children }: { title: string; sub: string; children: React.ReactNode }) {
  return (
    <section className="mx-auto max-w-7xl px-4 pt-16 md:px-6">
      <div className="mb-6 flex items-end justify-between gap-4">
        <div><h2 className="text-2xl font-bold md:text-3xl">{title}</h2><p className="text-sm text-muted-foreground">{sub}</p></div>
        <Link to="/shop" className="flex shrink-0 items-center gap-1 rounded-full border border-primary px-4 py-1.5 text-xs font-semibold text-primary hover:bg-primary hover:text-primary-foreground">View all <ArrowRight className="h-3.5 w-3.5" /></Link>
      </div>
      {children}
    </section>
  );
}

const Grid = ({ items }: { items: typeof products }) => (
  <div className="grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-6">{items.map((p) => <ProductCard key={p.slug} product={p} />)}</div>
);

function Home() {
  const featured = products.filter((p) => p.oldPrice).slice(0, 6);
  const newest = [...products].sort((a, b) => a.addedDaysAgo - b.addedDaysAgo).slice(0, 6);
  const best = [...products].sort((a, b) => b.sold - a.sold).slice(0, 6);
  return (
    <>
      <section className="relative overflow-hidden">
        <img src={heroImage} alt="Models wearing TrendWear streetwear and sneakers" fetchPriority="high" width={1672} height={941} className="absolute inset-0 h-full w-full object-cover object-right" />
        <div className="absolute inset-0 bg-linear-to-r from-background via-background/80 to-transparent" />
        <div className="relative mx-auto max-w-7xl px-4 py-20 md:px-6 md:py-28">
          <div className="max-w-xl animate-in fade-in slide-in-from-bottom-4 duration-700">
            <h1 className="text-5xl font-extrabold leading-tight md:text-6xl">STEP UP YOUR STYLE</h1>
            <p className="mt-3 text-2xl font-bold text-primary md:text-3xl">Premium Fashion. Unbeatable Prices.</p>
            <p className="mt-4 text-lg text-muted-foreground">Discover the latest trends in clothing and footwear. Look great. Feel confident.</p>
            <div className="mt-8 flex flex-wrap gap-4">
              <Link to="/shop" className="flex items-center gap-2 rounded-full bg-gold px-7 py-3 font-semibold text-primary-foreground shadow-gold hover:opacity-90">Shop Now <ArrowRight className="h-4 w-4" /></Link>
              <Link to="/shop" search={{ sort: "newest" }} className="rounded-full border border-foreground px-7 py-3 font-semibold hover:border-primary hover:text-primary">Explore Collection</Link>
            </div>
          </div>
          <div className="absolute right-6 top-10 hidden rounded-2xl border-2 border-primary bg-background/80 px-6 py-4 text-center backdrop-blur md:block">
            <span className="block text-sm">Up to</span><span className="block text-4xl font-extrabold text-primary">50%</span><span className="block font-bold">OFF</span>
          </div>
          <div className="mt-14 grid max-w-2xl grid-cols-2 gap-4 text-sm sm:grid-cols-4">
            {[[Truck, "Free delivery", "Over KSh 5,000"], [ShieldCheck, "Secure payments", "M-Pesa & card"], [RotateCcw, "Easy returns", "30 days"], [Headphones, "24/7 support", "Always here"]].map(([I, a, b]) => {
              const Icon = I as typeof Truck;
              return <div key={a as string} className="flex items-center gap-2"><Icon className="h-6 w-6 shrink-0 text-primary" /><span><span className="block font-semibold">{a as string}</span><span className="text-muted-foreground">{b as string}</span></span></div>;
            })}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 pt-10 md:px-6">
        <div className="grid grid-cols-4 gap-3 lg:grid-cols-8">
          {categoryCards.map((c) => (
            <Link key={c.label} to="/shop" search={c.search} className="group overflow-hidden rounded-2xl border border-border bg-card text-center transition-colors hover:border-primary">
              <img src={c.image} alt={c.label} loading="lazy" width={300} height={300} className="aspect-square w-full object-cover transition-transform duration-500 group-hover:scale-110" />
              <span className="block px-1 py-2 text-xs font-semibold">{c.label}</span>
            </Link>
          ))}
        </div>
      </section>

      <Section title="Featured Products" sub="Top picks for you"><Grid items={featured} /></Section>

      <section className="mx-auto mt-16 grid max-w-7xl gap-4 px-4 md:grid-cols-3 md:px-6">
        {[
          { t: "Seasonal Sale", s: "Up to 50% OFF", d: "On selected items", img: images.dress, search: { sort: "discount" } },
          { t: "New Arrivals", s: "Be the First to Wear It", d: "Fresh drops every week", img: images.hightop, search: { sort: "newest" } },
          { t: "Free Delivery", s: "On orders over KSh 5,000", d: "Standard delivery countrywide", img: images.sneaker, search: {} },
        ].map((b) => (
          <Link key={b.t} to="/shop" search={b.search} className="group relative h-52 overflow-hidden rounded-2xl border border-border">
            <img src={b.img} alt="" loading="lazy" className="absolute inset-0 h-full w-full object-cover opacity-60 transition-transform duration-700 group-hover:scale-105" />
            <div className="absolute inset-0 bg-linear-to-r from-background to-transparent" />
            <div className="relative flex h-full flex-col justify-center p-6">
              <h3 className="text-2xl font-bold">{b.t}</h3><p className="text-lg font-bold text-primary">{b.s}</p><p className="text-sm text-muted-foreground">{b.d}</p>
              <span className="mt-4 inline-flex w-fit items-center gap-1 rounded-full border border-foreground px-4 py-1 text-xs font-semibold">Shop now <ArrowRight className="h-3 w-3" /></span>
            </div>
          </Link>
        ))}
      </section>

      <Section title="New Arrivals" sub="Just landed this week"><Grid items={newest} /></Section>
      <Section title="Best Sellers" sub="What everyone's wearing"><Grid items={best} /></Section>

      <section className="mx-auto max-w-7xl px-4 pt-16 md:px-6">
        <h2 className="text-2xl font-bold md:text-3xl">What Our Customers Say</h2>
        <p className="mb-6 text-sm text-muted-foreground">Trusted by thousands of happy customers</p>
        <div className="grid gap-4 md:grid-cols-3">
          {testimonials.map((t) => (
            <figure key={t.name} className="rounded-2xl border border-border bg-card p-6">
              <Stars rating={5} />
              <blockquote className="mt-3 text-muted-foreground">"{t.text}"</blockquote>
              <figcaption className="mt-4 flex items-center gap-3 font-semibold"><span className="grid h-10 w-10 place-items-center rounded-full bg-gold text-primary-foreground">{t.name[0]}</span>{t.name}</figcaption>
            </figure>
          ))}
        </div>
      </section>
    </>
  );
}
