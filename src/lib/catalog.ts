import hero from "@/assets/hero.jpg.asset.json";
import sneaker from "@/assets/sneaker.jpg.asset.json";
import hoodie from "@/assets/hoodie.jpg.asset.json";
import dress from "@/assets/dress.jpg.asset.json";
import hightop from "@/assets/hightop.jpg.asset.json";
import tracksuit from "@/assets/tracksuit.jpg.asset.json";
import handbag from "@/assets/handbag.jpg.asset.json";
import formal from "@/assets/formal.jpg.asset.json";
import kids from "@/assets/kids.jpg.asset.json";
import watch from "@/assets/watch.jpg.asset.json";

export const heroImage = hero.url;
export const images = {
  sneaker: sneaker.url,
  hoodie: hoodie.url,
  dress: dress.url,
  hightop: hightop.url,
  tracksuit: tracksuit.url,
  handbag: handbag.url,
  formal: formal.url,
  kids: kids.url,
  watch: watch.url,
};

export type Department = "men" | "women" | "shoes" | "kids" | "accessories";

export type Product = {
  slug: string;
  name: string;
  brand: string;
  department: Department;
  subcategory: string;
  price: number;
  oldPrice?: number;
  rating: number;
  reviews: number;
  sold: number;
  addedDaysAgo: number;
  colors: { name: string; hex: string }[];
  sizes: string[];
  stock: number;
  images: string[];
  description: string;
};

const CLOTH = ["XS", "S", "M", "L", "XL", "XXL"];
const SHOE = ["36", "37", "38", "39", "40", "41", "42", "43", "44", "45", "46"];
const KIDS = ["2-3Y", "4-5Y", "6-7Y", "8-9Y", "10-12Y"];
const ONE = ["One size"];

const black = { name: "Black", hex: "#111111" };
const white = { name: "White", hex: "#f4f4f4" };
const gold = { name: "Gold", hex: "#d99a25" };
const beige = { name: "Beige", hex: "#cdb79a" };
const red = { name: "Red", hex: "#c0262d" };
const navy = { name: "Navy", hex: "#1d2a4a" };

const p = (x: Omit<Product, "description"> & { description?: string }): Product => ({
  description:
    x.description ??
    `The ${x.name} by ${x.brand} pairs premium materials with a modern fit. Built for everyday confidence, it's a TrendWear staple you'll reach for again and again.`,
  ...x,
});

export const products: Product[] = [
  p({ slug: "air-force-classic", name: "Air Force Classic", brand: "Nike", department: "shoes", subcategory: "Sneakers", price: 7999, oldPrice: 9999, rating: 4.8, reviews: 124, sold: 540, addedDaysAgo: 40, colors: [white, black], sizes: SHOE, stock: 32, images: [images.sneaker, images.hightop] }),
  p({ slug: "crown-hoodie", name: "Crown Logo Hoodie", brand: "Adidas", department: "men", subcategory: "Hoodies", price: 5999, oldPrice: 7999, rating: 4.7, reviews: 98, sold: 410, addedDaysAgo: 12, colors: [black, navy], sizes: CLOTH, stock: 18, images: [images.hoodie, images.tracksuit] }),
  p({ slug: "elegant-red-dress", name: "Elegant Midi Dress", brand: "Zara", department: "women", subcategory: "Dresses", price: 3499, oldPrice: 4999, rating: 4.6, reviews: 76, sold: 290, addedDaysAgo: 3, colors: [red, black], sizes: CLOTH, stock: 9, images: [images.dress] }),
  p({ slug: "jordan-high-retro", name: "Retro High OG", brand: "Jordan", department: "shoes", subcategory: "Sneakers", price: 11999, oldPrice: 13999, rating: 4.9, reviews: 112, sold: 620, addedDaysAgo: 6, colors: [red, black, white], sizes: SHOE, stock: 14, images: [images.hightop, images.sneaker] }),
  p({ slug: "sand-tracksuit", name: "Sand Tracksuit Set", brand: "Puma", department: "women", subcategory: "Tracksuits", price: 4999, oldPrice: 6999, rating: 4.7, reviews: 89, sold: 330, addedDaysAgo: 2, colors: [beige, black], sizes: CLOTH, stock: 22, images: [images.tracksuit, images.hoodie] }),
  p({ slug: "designer-handbag", name: "Structured Designer Handbag", brand: "Michael Kors", department: "accessories", subcategory: "Handbags", price: 5999, oldPrice: 7999, rating: 4.8, reviews: 67, sold: 260, addedDaysAgo: 20, colors: [black, beige], sizes: ONE, stock: 7, images: [images.handbag] }),
  p({ slug: "oxford-leather", name: "Oxford Leather Shoes", brand: "Clarks", department: "shoes", subcategory: "Formal shoes", price: 8999, rating: 4.5, reviews: 41, sold: 150, addedDaysAgo: 1, colors: [black], sizes: SHOE, stock: 11, images: [images.formal] }),
  p({ slug: "kids-street-set", name: "Kids Street Set", brand: "H&M", department: "kids", subcategory: "Boys' clothing", price: 1999, oldPrice: 2499, rating: 4.6, reviews: 33, sold: 180, addedDaysAgo: 4, colors: [navy, white], sizes: KIDS, stock: 25, images: [images.kids] }),
  p({ slug: "gold-chrono-watch", name: "Gold Chronograph Watch", brand: "Fossil", department: "accessories", subcategory: "Watches", price: 14999, oldPrice: 18999, rating: 4.9, reviews: 54, sold: 120, addedDaysAgo: 9, colors: [gold, black], sizes: ONE, stock: 5, images: [images.watch] }),
  p({ slug: "essential-black-hoodie", name: "Essential Pullover Hoodie", brand: "Nike", department: "men", subcategory: "Hoodies", price: 4499, rating: 4.4, reviews: 28, sold: 95, addedDaysAgo: 0, colors: [black, beige], sizes: CLOTH, stock: 0, images: [images.hoodie] }),
  p({ slug: "court-runner", name: "Court Runner Sports Shoe", brand: "Adidas", department: "shoes", subcategory: "Sports shoes", price: 6499, oldPrice: 7499, rating: 4.5, reviews: 62, sold: 210, addedDaysAgo: 15, colors: [white, navy], sizes: SHOE, stock: 19, images: [images.sneaker] }),
  p({ slug: "mens-tracksuit", name: "Men's Lounge Tracksuit", brand: "Puma", department: "men", subcategory: "Tracksuits", price: 5499, oldPrice: 6499, rating: 4.3, reviews: 19, sold: 70, addedDaysAgo: 5, colors: [beige, black], sizes: CLOTH, stock: 13, images: [images.tracksuit] }),
];

export const departments: { key: Department; label: string }[] = [
  { key: "men", label: "Men" },
  { key: "women", label: "Women" },
  { key: "shoes", label: "Shoes" },
  { key: "accessories", label: "Accessories" },
  { key: "kids", label: "Kids" },
];

export const categoryCards = [
  { label: "Men's Clothing", image: images.hoodie, search: { dept: "men" } },
  { label: "Women's Clothing", image: images.dress, search: { dept: "women" } },
  { label: "Sneakers", image: images.sneaker, search: { dept: "shoes", sub: "Sneakers" } },
  { label: "Sports Shoes", image: images.hightop, search: { dept: "shoes", sub: "Sports shoes" } },
  { label: "Formal Shoes", image: images.formal, search: { dept: "shoes", sub: "Formal shoes" } },
  { label: "Kids' Fashion", image: images.kids, search: { dept: "kids" } },
  { label: "Bags", image: images.handbag, search: { dept: "accessories", sub: "Handbags" } },
  { label: "Accessories", image: images.watch, search: { dept: "accessories" } },
];

export const discountPct = (x: Product) =>
  x.oldPrice ? Math.round(((x.oldPrice - x.price) / x.oldPrice) * 100) : 0;

export const formatKES = (n: number) => `KSh ${n.toLocaleString("en-KE")}`;

export const getProduct = (slug: string) => products.find((x) => x.slug === slug);

export const DISCOUNT_CODES: Record<string, number> = { TREND10: 10, WELCOME15: 15 };
export const FREE_DELIVERY_THRESHOLD = 5000;
export const DELIVERY = {
  standard: { label: "Standard delivery (2–4 days)", fee: 300 },
  express: { label: "Express delivery (same/next day)", fee: 700 },
  pickup: { label: "Pickup at TrendWear store", fee: 0 },
} as const;
export type DeliveryKey = keyof typeof DELIVERY;

export function deliveryFee(method: DeliveryKey, subtotal: number) {
  if (method === "standard" && subtotal >= FREE_DELIVERY_THRESHOLD) return 0;
  return DELIVERY[method].fee;
}

export function cartTotals(lines: { price: number; qty: number }[], code: string | null) {
  const subtotal = lines.reduce((n, l) => n + l.price * l.qty, 0);
  const pct = code ? (DISCOUNT_CODES[code] ?? 0) : 0;
  const discount = Math.round((subtotal * pct) / 100);
  return { subtotal, discount };
}

