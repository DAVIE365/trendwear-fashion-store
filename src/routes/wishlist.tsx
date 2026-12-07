import { createFileRoute, Link } from "@tanstack/react-router";
import { getProduct } from "@/lib/catalog";
import { useStore } from "@/lib/store";
import { ProductCard } from "@/components/site/ProductCard";

export const Route = createFileRoute("/wishlist")({
  head: () => ({ meta: [{ title: "Wishlist | TrendWear" }, { name: "description", content: "Products you've saved at TrendWear." }, { property: "og:title", content: "Wishlist | TrendWear" }, { property: "og:description", content: "Products you've saved at TrendWear." }, { property: "og:type", content: "website" }, { name: "twitter:card", content: "summary_large_image" }] }),
  component: () => {
    const { wishlist } = useStore();
    const items = wishlist.map(getProduct).filter((p) => p !== undefined);
    return (
      <div className="mx-auto max-w-7xl px-4 py-10 md:px-6">
        <h1 className="mb-6 text-3xl font-bold">Your Wishlist</h1>
        {items.length === 0 ? <p className="text-muted-foreground">Nothing saved yet. <Link to="/shop" className="text-primary">Browse the shop</Link></p> :
          <div className="grid grid-cols-2 gap-4 md:grid-cols-4">{items.map((p) => <ProductCard key={p.slug} product={p} />)}</div>}
      </div>
    );
  },
});
