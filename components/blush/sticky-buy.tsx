"use client";

import { useEffect, useRef, useState } from "react";
import { Check, ShoppingBag } from "lucide-react";

import { addToCart, openCart } from "@/lib/store/cart";
import { rupees } from "@/lib/store/money";
import { trackPixel } from "@/lib/store/pixels";
import { cn } from "@/lib/utils";

/**
 * A bar along the bottom of a phone that keeps "Add to bag" in reach once the real button has scrolled out of view.
 * It watches the element with id="buy-box", so it stays hidden while that is on screen.
 */
export function StickyBuy({ code, name, price, stock }: { code: string; name: string; price: number; stock: number }) {
  const [away, setAway] = useState(false);
  const [added, setAdded] = useState(false);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    const target = document.getElementById("buy-box");
    if (!target) return;
    const watcher = new IntersectionObserver(([entry]) => setAway(!entry.isIntersecting && entry.boundingClientRect.top < 0), { threshold: 0 });
    watcher.observe(target);
    return () => watcher.disconnect();
  }, []);
  useEffect(() => () => { if (timer.current) clearTimeout(timer.current); }, []);

  if (stock < 1) return null;
  return (
    <div
      aria-hidden={!away}
      inert={!away}
      className={cn(
        "fixed inset-x-0 bottom-0 z-50 flex items-center gap-3 border-t border-brand-ink/10 bg-brand-paper/95 px-4 pt-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] backdrop-blur transition-transform duration-500 ease-out md:hidden",
        away ? "translate-y-0" : "translate-y-full",
      )}
    >
      <div className="min-w-0 flex-1">
        <p className="truncate text-[13px] font-medium text-brand-ink">{name}</p>
        <p className="font-serif text-lg font-semibold text-brand-ink tabular-nums">{rupees(price)}</p>
      </div>
      <button
        type="button"
        className="bl-btn h-11 shrink-0 px-6"
        onClick={() => {
          addToCart(code, 1);
          trackPixel("AddToCart", { value: price, codes: [code] });
          setAdded(true);
          if (timer.current) clearTimeout(timer.current);
          timer.current = setTimeout(() => setAdded(false), 1800);
          openCart();
        }}
      >
        {added ? <Check aria-hidden className="size-4" /> : <ShoppingBag aria-hidden className="size-4" strokeWidth={1.6} />}
        {added ? "Added" : "Add to bag"}
      </button>
    </div>
  );
}
