"use client";

import { useEffect, useRef, useState } from "react";
import { Check, ShoppingBag } from "lucide-react";
import { toast } from "sonner";

import { addToCart, openCart } from "@/lib/store/cart";
import { trackPixel } from "@/lib/store/pixels";
import { cn } from "@/lib/utils";

/** The button under a blush product card. Puts one in the bag, pops, and says so. */
export function BlushAdd({ code, name, price, className }: { code: string; name: string; price: number; className?: string }) {
  const [added, setAdded] = useState(false);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);
  useEffect(() => () => { if (timer.current) clearTimeout(timer.current); }, []);

  return (
    <>
      <button
        type="button"
        aria-label={`Add ${name} to bag`}
        className={cn(
          "inline-flex h-10 w-full items-center justify-center gap-2 rounded-[2px] text-[10.5px] font-semibold tracking-[0.17em] uppercase outline-none transition-[background-color,color,box-shadow] duration-300 focus-visible:ring-3 focus-visible:ring-ring/30 active:scale-[0.985]",
          added ? "bg-success text-white" : "text-brand-ink shadow-[inset_0_0_0_1px_color-mix(in_oklab,var(--color-brand-ink)_30%,transparent)] hover:bg-brand-ink hover:text-brand-paper hover:shadow-[inset_0_0_0_1px_var(--color-brand-ink)]",
          className,
        )}
        onClick={() => {
          addToCart(code, 1);
          trackPixel("AddToCart", { value: price, codes: [code] });
          setAdded(true);
          if (timer.current) clearTimeout(timer.current);
          timer.current = setTimeout(() => setAdded(false), 1700);
          toast.success("Added to your bag", { description: name, action: { label: "View bag", onClick: openCart } });
        }}
      >
        <span key={added ? "done" : "idle"} className="bl-pop inline-flex">
          {added ? <Check aria-hidden strokeWidth={3} className="size-4" /> : <ShoppingBag aria-hidden className="size-4" strokeWidth={1.6} />}
        </span>
        {added ? "Added" : "Add to bag"}
      </button>
      <span role="status" className="sr-only">{added ? `${name} added to bag` : ""}</span>
    </>
  );
}
