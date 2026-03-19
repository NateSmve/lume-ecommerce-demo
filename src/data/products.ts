export interface Product {
  slug: string;
  name: string;
  price: number; // in cents
  description: string;
  details: string[];
  category: string;
  image: string; // emoji placeholder
  color: string; // tailwind bg color
}

export const products: Product[] = [
  {
    slug: "lumiere-desk-lamp",
    name: "Lumière Desk Lamp",
    price: 8900,
    description: "Minimalist LED desk lamp with adjustable color temperature and brightness. Machined aluminum body.",
    details: ["Adjustable 2700K–6500K color temperature", "Touch-sensitive dimmer", "USB-C charging port in base", "Machined aluminum + walnut accent"],
    category: "Lighting",
    image: "💡",
    color: "bg-amber-50",
  },
  {
    slug: "canvas-tote",
    name: "Everyday Canvas Tote",
    price: 4500,
    description: "Waxed canvas tote with leather handles. Water-resistant, built to last years of daily use.",
    details: ["18oz waxed canvas", "Vegetable-tanned leather handles", "Interior laptop sleeve (fits 15\")", "Water-resistant coating"],
    category: "Bags",
    image: "👜",
    color: "bg-stone-50",
  },
  {
    slug: "ceramic-pour-over",
    name: "Ceramic Pour-Over Set",
    price: 6200,
    description: "Hand-thrown ceramic dripper and carafe. Makes 2–4 cups of perfectly extracted coffee.",
    details: ["Hand-thrown stoneware", "Stainless steel mesh filter (no paper needed)", "600ml carafe included", "Dishwasher safe"],
    category: "Kitchen",
    image: "☕",
    color: "bg-orange-50",
  },
  {
    slug: "wool-throw-blanket",
    name: "Merino Wool Throw",
    price: 12900,
    description: "Lightweight merino wool throw blanket. Naturally temperature-regulating and incredibly soft.",
    details: ["100% extra-fine merino wool", "Temperature regulating", "60\" × 80\"", "OEKO-TEX certified"],
    category: "Home",
    image: "🧶",
    color: "bg-rose-50",
  },
  {
    slug: "brass-key-organizer",
    name: "Brass Key Organizer",
    price: 3200,
    description: "Compact key organizer in solid brass. Holds 2–6 keys, develops a beautiful patina over time.",
    details: ["Solid brass construction", "Holds 2–6 standard keys", "Develops natural patina", "Lifetime warranty"],
    category: "Accessories",
    image: "🔑",
    color: "bg-yellow-50",
  },
  {
    slug: "linen-notebook",
    name: "Linen-Bound Notebook",
    price: 2400,
    description: "A5 notebook with linen cover and 192 pages of fountain-pen-friendly paper.",
    details: ["100gsm acid-free paper", "192 pages, dot grid", "Linen hardcover", "Lay-flat binding"],
    category: "Stationery",
    image: "📓",
    color: "bg-blue-50",
  },
  {
    slug: "walnut-cutting-board",
    name: "Walnut Cutting Board",
    price: 7800,
    description: "End-grain walnut cutting board. Gentle on knife edges, built to last generations.",
    details: ["End-grain black walnut", "18\" × 12\" × 1.5\"", "Food-safe mineral oil finish", "Rubber grip feet"],
    category: "Kitchen",
    image: "🪵",
    color: "bg-amber-50",
  },
  {
    slug: "travel-tech-pouch",
    name: "Travel Tech Pouch",
    price: 5500,
    description: "Organized pouch for cables, chargers, and small tech. Clamshell opening for easy access.",
    details: ["Recycled nylon exterior", "Clamshell zip opening", "8 elastic loops + 3 mesh pockets", "Water-resistant YKK zippers"],
    category: "Bags",
    image: "🎒",
    color: "bg-slate-50",
  },
];

export function getProduct(slug: string): Product | undefined {
  return products.find((p) => p.slug === slug);
}

export function formatPrice(cents: number): string {
  return `$${(cents / 100).toFixed(2)}`;
}
