// The look of the "blush" (soft, editorial, gently animated) shop: each department's colour, icon and one-line blurb.
// Pure and safe on the client. The department names are the ones scripts/girls-store/plan.ts in the dashboard gives products.

export type DeptIcon =
  | "droplets" | "brush" | "wand" | "flower" | "hand-heart" | "bath" | "crown" | "gem" | "bag"
  | "pencil" | "notebook" | "phone" | "luggage" | "gift" | "gamepad" | "sparkles";

export type Dept = {
  icon: DeptIcon;
  /** Soft background of the department's tiles. */
  tone: string;
  /** A stronger shade of the same colour, for the icon and small accents. */
  deep: string;
  blurb: string;
};

const DEPTS: Record<string, Dept> = {
  "Skincare & Face": { icon: "droplets", tone: "#e1e9e1", deep: "#5f7d64", blurb: "Masks, patches and tools for a calmer skincare ritual." },
  "Makeup & Tools": { icon: "brush", tone: "#f0e0f0", deep: "#9a4f93", blurb: "Brushes, sponges, lashes and everything for the vanity." },
  "Hair Care": { icon: "wand", tone: "#e8e0f5", deep: "#6a45b0", blurb: "Brushes, rollers, curl sets and wraps for healthy-looking hair." },
  "Hair Accessories": { icon: "flower", tone: "#e4d6f2", deep: "#7a52b8", blurb: "Claw clips, scrunchies, bows and headbands in soft colours." },
  Nails: { icon: "hand-heart", tone: "#f5e5d8", deep: "#a9663f", blurb: "Files, kits and nail art for a neat manicure at home." },
  "Body & Self-care": { icon: "bath", tone: "#e0e7ec", deep: "#55728a", blurb: "Bath, foot care and soft little treats for you." },
  "Beauty Sets": { icon: "crown", tone: "#f3ebd8", deep: "#9a7a3c", blurb: "Ready-made sets, so the hard choosing is done." },
  "Jewelry & Charms": { icon: "gem", tone: "#e8e0f5", deep: "#6a45b0", blurb: "Bracelets and charms to wear, stack and share." },
  "Bags & Accessories": { icon: "bag", tone: "#f5e5d8", deep: "#a9663f", blurb: "Mini bags, pouches, wallets and everyday extras." },
  "Stationery & Study": { icon: "pencil", tone: "#e0e7ec", deep: "#55728a", blurb: "Considered pens, pencils, pouches and study extras." },
  "Journaling & Crafts": { icon: "notebook", tone: "#f3ebd8", deep: "#9a7a3c", blurb: "Diaries, stickers, washi tape and creative kits." },
  "Phone & Desk": { icon: "phone", tone: "#e1e9e1", deep: "#5f7d64", blurb: "Stands, grips and tidy-ups for your phone and desk." },
  "Travel & Daily": { icon: "luggage", tone: "#e0e7ec", deep: "#55728a", blurb: "Lunch bags, bottles and carry-everywhere helpers." },
  "Gifts & Wrapping": { icon: "gift", tone: "#e4d6f2", deep: "#7a52b8", blurb: "Cards, tags, ribbons and boxes to wrap it beautifully." },
  "Fun & Fidgets": { icon: "gamepad", tone: "#e8e0f5", deep: "#6a45b0", blurb: "Clickers, pop-its and little things to play with." },
};

const FALLBACK: Dept = { icon: "sparkles", tone: "#f0e0f0", deep: "#9a4f93", blurb: "Beautiful everyday things." };

export function deptOf(category: string): Dept {
  return DEPTS[category] ?? FALLBACK;
}

/** Where the departments sit in menus and lists. Anything not named goes after them, by name. */
const ORDER = Object.keys(DEPTS);

export function deptOrder(a: string, b: string): number {
  const ia = ORDER.indexOf(a);
  const ib = ORDER.indexOf(b);
  if (ia !== -1 || ib !== -1) return (ia === -1 ? 999 : ia) - (ib === -1 ? 999 : ib);
  return a.localeCompare(b);
}

/** A short stable number from a product code, so a product always gets the same decoration. */
export function codeHash(code: string): number {
  let hash = 0;
  for (const char of code) hash = (hash * 31 + char.charCodeAt(0)) >>> 0;
  return hash;
}

const PASTELS = ["#f0e0f0", "#e8e0f5", "#f5e5d8", "#e1e9e1", "#f3ebd8", "#e0e7ec", "#e4d6f2"];

/** The pastel behind a product that has no photo yet. Mostly its department's own colour, with some variety. */
export function artTone(category: string, code: string): string {
  const hash = codeHash(code);
  return hash % 3 === 0 ? PASTELS[hash % PASTELS.length] : deptOf(category).tone;
}

/** Price steps the home page and the filter sidebar offer, taken from the buying plan's price ladder. */
export const PRICE_BANDS = [
  { key: "199", label: "Under Rs 200", big: "199", min: undefined, max: 199 },
  { key: "299", label: "Rs 200 to 299", big: "299", min: 200, max: 299 },
  { key: "499", label: "Rs 300 to 499", big: "499", min: 300, max: 499 },
  { key: "999", label: "Rs 500 and up", big: "999", min: 500, max: undefined },
] as const;

export function bandHref(band: (typeof PRICE_BANDS)[number]): string {
  const params = new URLSearchParams();
  if (band.min != null) params.set("min", String(band.min));
  if (band.max != null) params.set("max", String(band.max));
  return `/shop?${params.toString()}`;
}
