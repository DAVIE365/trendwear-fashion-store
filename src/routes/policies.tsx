import { createFileRoute } from "@tanstack/react-router";

const sections = [
  ["shipping", "Shipping information", "Standard delivery takes 2–4 working days countrywide and is free on orders over KSh 5,000. Express delivery within Nairobi arrives the same or next day. Store pickup is free."],
  ["returns", "Returns policy", "Return unworn items with tags within 30 days for an exchange or refund. Contact support to arrange collection."],
  ["privacy", "Privacy policy", "We only use your details to process orders and, if you opt in, to send offers. We never sell your data."],
  ["terms", "Terms & conditions", "Prices are in Kenyan Shillings and include VAT. Orders are confirmed once payment is verified or, for cash on delivery, once confirmed by phone."],
];

export const Route = createFileRoute("/policies")({
  head: () => ({ meta: [{ title: "Shipping, Returns & Policies | TrendWear" }, { name: "description", content: "TrendWear shipping, returns, privacy and terms." }, { property: "og:title", content: "Shipping, Returns & Policies | TrendWear" }, { property: "og:description", content: "TrendWear shipping, returns, privacy and terms." }, { property: "og:type", content: "website" }, { name: "twitter:card", content: "summary_large_image" }] }),
  component: () => (
    <div className="mx-auto max-w-3xl space-y-10 px-4 py-14 md:px-6">
      {sections.map(([id, t, body]) => <section key={id} id={id}><h2 className="text-2xl font-bold text-primary">{t}</h2><p className="mt-2 text-muted-foreground">{body}</p></section>)}
    </div>
  ),
});
