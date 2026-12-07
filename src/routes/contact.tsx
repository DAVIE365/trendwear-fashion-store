import { createFileRoute } from "@tanstack/react-router";
import { Mail, MapPin, Phone } from "lucide-react";
import { toast } from "sonner";

export const Route = createFileRoute("/contact")({
  head: () => ({ meta: [{ title: "Contact Us | TrendWear" }, { name: "description", content: "Get in touch with TrendWear customer support by phone, email or WhatsApp." }, { property: "og:title", content: "Contact Us | TrendWear" }, { property: "og:description", content: "Get in touch with TrendWear customer support by phone, email or WhatsApp." }, { property: "og:type", content: "website" }, { name: "twitter:card", content: "summary_large_image" }] }),
  component: () => (
    <div className="mx-auto grid max-w-5xl gap-10 px-4 py-14 md:grid-cols-2 md:px-6">
      <div className="space-y-4">
        <h1 className="text-4xl font-bold">Contact <span className="text-primary">Us</span></h1>
        <p className="text-muted-foreground">Questions about an order, sizing or returns? We're here 24/7.</p>
        <p className="flex items-center gap-3"><Phone className="text-primary" /> +254 700 123 456</p>
        <p className="flex items-center gap-3"><Mail className="text-primary" /> hello@trendwear.co.ke</p>
        <p className="flex items-center gap-3"><MapPin className="text-primary" /> Moi Avenue, Nairobi CBD</p>
      </div>
      <form className="space-y-4 rounded-2xl border border-border bg-card p-6" onSubmit={(e) => { e.preventDefault(); toast.success("Message sent — we'll reply soon."); e.currentTarget.reset(); }}>
        {["Name", "Email"].map((l) => <label key={l} className="block text-sm">{l}<input required type={l === "Email" ? "email" : "text"} className="mt-1 w-full rounded-lg border border-input bg-background px-3 py-2.5" /></label>)}
        <label className="block text-sm">Message<textarea required rows={5} className="mt-1 w-full rounded-lg border border-input bg-background px-3 py-2.5" /></label>
        <button className="w-full rounded-full bg-gold py-3 font-semibold text-primary-foreground">Send message</button>
      </form>
    </div>
  ),
});
