import { createFileRoute } from "@tanstack/react-router";
import { heroImage } from "@/lib/catalog";

export const Route = createFileRoute("/about")({
  head: () => ({ meta: [{ title: "About Us | TrendWear" }, { name: "description", content: "TrendWear Fashion Store brings premium fashion at unbeatable prices to customers across Kenya." }, { property: "og:title", content: "About Us | TrendWear" }, { property: "og:description", content: "TrendWear Fashion Store brings premium fashion at unbeatable prices to customers across Kenya." }, { property: "og:type", content: "website" }, { name: "twitter:card", content: "summary_large_image" }] }),
  component: () => (
    <div className="mx-auto max-w-5xl px-4 py-14 md:px-6">
      <h1 className="text-4xl font-bold">About <span className="text-primary">TrendWear</span></h1>
      <img src={heroImage} alt="TrendWear models" className="mt-8 aspect-[16/7] w-full rounded-2xl object-cover" />
      <div className="mt-8 space-y-4 text-lg text-muted-foreground">
        <p>TrendWear Fashion Store was born in Nairobi with one idea: everyone deserves to look great without overpaying. We curate the latest clothing, sneakers, shoes, bags and accessories for men, women and kids.</p>
        <p>New arrivals land every week, every order is checked by hand, and we deliver countrywide — with M-Pesa, card or cash on delivery.</p>
      </div>
    </div>
  ),
});
