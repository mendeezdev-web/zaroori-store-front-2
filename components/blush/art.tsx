import { Bath, Brush, Crown, Gamepad2, Gem, Gift, Luggage, NotebookPen, Pencil, ShoppingBag, Smartphone, Sparkles, WandSparkles, Droplets, Flower2, HandHeart, type LucideIcon, type LucideProps } from "lucide-react";

import { artTone, codeHash, deptOf, type DeptIcon } from "@/lib/store/blush";
import { cn } from "@/lib/utils";

const ICONS: Record<DeptIcon, LucideIcon> = {
  droplets: Droplets, brush: Brush, wand: WandSparkles, flower: Flower2, "hand-heart": HandHeart, bath: Bath, crown: Crown,
  gem: Gem, bag: ShoppingBag, pencil: Pencil, notebook: NotebookPen, phone: Smartphone, luggage: Luggage, gift: Gift,
  gamepad: Gamepad2, sparkles: Sparkles,
};

/** A department's icon. */
export function DeptGlyph({ category, className, ...props }: { category: string } & LucideProps) {
  const Icon = ICONS[deptOf(category).icon];
  return <Icon aria-hidden className={className} {...props} />;
}

/**
 * Stands in for a product photo until the shop has one: the department's soft colour with a fine frame, its icon in
 * thin line and a light sheen. Each product gets its own angle of light, so a grid of them still has some life.
 */
export function ProductArt({ code, category, className }: { code: string; category: string; className?: string }) {
  const dept = deptOf(category);
  const hash = codeHash(code);
  const tone = artTone(category, code);
  const angle = 140 + (hash % 5) * 18;
  return (
    <div
      aria-hidden
      className={cn("bl-art absolute inset-0 overflow-hidden", className)}
      style={{ background: `linear-gradient(${angle}deg, color-mix(in oklab, ${tone} 55%, #fff) 0%, ${tone} 58%, color-mix(in oklab, ${tone} 85%, ${dept.deep}) 130%)` }}
    >
      <span className="absolute inset-3 rounded-[2px] border border-white/70" />
      <span className="absolute top-1/2 left-1/2 grid size-[42%] -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full bg-white/45">
        <DeptGlyph category={category} className="size-[48%]" strokeWidth={1.15} style={{ color: dept.deep }} />
      </span>
    </div>
  );
}
