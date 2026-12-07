import { Link } from "@tanstack/react-router";
import { Facebook, Instagram, Mail, MapPin, Phone, Twitter, Youtube } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";
import { Logo } from "./Logo";

export function Footer() {
  const [email, setEmail] = useState("");
  return (
    <footer className="mt-20 border-t border-border bg-card/40">
      <div className="mx-auto grid max-w-7xl grid-cols-[minmax(0,1fr)] gap-10 px-6 py-12 md:grid-cols-2 lg:grid-cols-4">
        <div className="space-y-4">
          <Logo />
          <p className="text-sm text-muted-foreground">Premium fashion, unbeatable prices. Clothing, footwear and accessories for men, women and kids, delivered across Kenya.</p>
          <div className="flex gap-3 text-muted-foreground">
            {[Facebook, Instagram, Twitter, Youtube].map((I, i) => (
              <a key={i} href="#" aria-label="Social link" className="rounded-full border border-border p-2 hover:border-primary hover:text-primary"><I className="h-4 w-4" /></a>
            ))}
          </div>
        </div>
        <div>
          <h3 className="mb-4 font-semibold">Shop</h3>
          <ul className="space-y-2 text-sm text-muted-foreground">
            {(["men", "women", "shoes", "accessories", "kids"] as const).map((d) => (
              <li key={d}><Link to="/shop" search={{ dept: d }} className="capitalize hover:text-primary">{d}</Link></li>
            ))}
          </ul>
        </div>
        <div>
          <h3 className="mb-4 font-semibold">Customer care</h3>
          <ul className="space-y-2 text-sm text-muted-foreground">
            <li><Link to="/policies" hash="shipping" className="hover:text-primary">Shipping information</Link></li>
            <li><Link to="/policies" hash="returns" className="hover:text-primary">Returns policy</Link></li>
            <li><Link to="/policies" hash="privacy" className="hover:text-primary">Privacy policy</Link></li>
            <li><Link to="/policies" hash="terms" className="hover:text-primary">Terms & conditions</Link></li>
            <li><Link to="/contact" className="hover:text-primary">Contact support</Link></li>
          </ul>
        </div>
        <div className="space-y-4">
          <h3 className="font-semibold">Join our newsletter</h3>
          <p className="text-sm text-muted-foreground">Latest trends and exclusive offers.</p>
          <form
            className="flex overflow-hidden rounded-full border border-border bg-background"
            onSubmit={(e) => { e.preventDefault(); toast.success("Thanks for subscribing!"); setEmail(""); }}
          >
            <input type="email" required value={email} onChange={(e) => setEmail(e.target.value)} placeholder="Your email address" aria-label="Email address" className="min-w-0 flex-1 bg-transparent px-4 text-sm outline-hidden" />
            <button className="bg-gold px-4 py-2 text-sm font-semibold text-primary-foreground">Subscribe</button>
          </form>
          <ul className="space-y-2 text-sm text-muted-foreground">
            <li className="flex items-center gap-2"><Phone className="h-4 w-4 text-primary" /> +254 700 123 456</li>
            <li className="flex items-center gap-2"><Mail className="h-4 w-4 text-primary" /> hello@trendwear.co.ke</li>
            <li className="flex items-center gap-2"><MapPin className="h-4 w-4 text-primary" /> Moi Avenue, Nairobi</li>
          </ul>
        </div>
      </div>
      <div className="border-t border-border">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-3 px-6 py-5 text-xs text-muted-foreground sm:flex-row">
          <span>© {new Date().getFullYear()} TrendWear Fashion Store. All rights reserved.</span>
          <span className="flex gap-3 font-semibold text-foreground/80"><span>M-PESA</span><span>VISA</span><span>Mastercard</span><span>Cash on delivery</span></span>
        </div>
      </div>
    </footer>
  );
}

export function WhatsAppButton() {
  return (
    <a href="https://wa.me/254700123456" target="_blank" rel="noreferrer" aria-label="Chat on WhatsApp" className="fixed bottom-6 right-6 z-40 grid h-14 w-14 place-items-center rounded-full bg-[oklch(0.72_0.19_150)] shadow-lg transition-transform hover:scale-110">
      <svg viewBox="0 0 24 24" className="h-7 w-7 fill-foreground" aria-hidden><path d="M17.5 14.4c-.3-.1-1.7-.8-2-.9-.3-.1-.5-.1-.7.1-.2.3-.8.9-.9 1.1-.2.2-.3.2-.6.1-.3-.1-1.2-.5-2.3-1.4-.9-.8-1.4-1.7-1.6-2-.2-.3 0-.5.1-.6l.4-.5c.1-.2.2-.3.3-.5.1-.2 0-.4 0-.5l-.9-2.2c-.2-.6-.5-.5-.7-.5h-.6c-.2 0-.5.1-.8.4-.3.3-1 1-1 2.5s1.1 2.9 1.2 3.1c.1.2 2.1 3.2 5.1 4.5 2.5 1 3 .8 3.6.7.6-.1 1.7-.7 2-1.4.2-.7.2-1.3.2-1.4-.1-.1-.3-.2-.6-.3ZM12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2Z" /></svg>
    </a>
  );
}
