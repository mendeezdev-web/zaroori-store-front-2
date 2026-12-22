"use client";

import { useEffect, useState, type ReactNode } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";

import { cn } from "@/lib/utils";

/** The home page's banner: a few promotions that fade into each other, with arrows and dots. Stops while hovered or when the shopper prefers less motion. */
export function HeroSlider({ slides, label, className }: { slides: ReactNode[]; label: string; className?: string }) {
  const count = slides.length;
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused || count < 2) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const timer = setInterval(() => setIndex((n) => (n + 1) % count), 6500);
    return () => clearInterval(timer);
  }, [paused, count]);

  const go = (n: number) => setIndex(((n % count) + count) % count);
  const arrow = "absolute top-1/2 z-20 hidden size-10 -translate-y-1/2 place-items-center rounded-full bg-brand-paper/90 text-brand-ink shadow-[0_8px_20px_-10px_rgb(52_32_42/0.5)] outline-none transition-opacity duration-300 hover:bg-brand-paper focus-visible:ring-3 focus-visible:ring-ring/40 md:grid";

  return (
    <section
      aria-roledescription="carousel"
      aria-label={label}
      className={cn("group/hero relative overflow-hidden rounded-md", className)}
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocusCapture={() => setPaused(true)}
      onBlurCapture={() => setPaused(false)}
    >
      {slides.map((slide, i) => (
        <div
          key={i}
          role="group"
          aria-roledescription="slide"
          aria-label={`${i + 1} of ${count}`}
          inert={i !== index}
          className={cn("absolute inset-0 transition-[opacity,transform] duration-1000 ease-out", i === index ? "opacity-100" : "pointer-events-none scale-[1.02] opacity-0")}
        >
          {slide}
        </div>
      ))}
      {count > 1 && (
        <>
          <button type="button" aria-label="Previous banner" className={cn(arrow, "left-3 opacity-0 group-hover/hero:opacity-100 focus-visible:opacity-100")} onClick={() => go(index - 1)}><ChevronLeft aria-hidden className="size-5" strokeWidth={1.5} /></button>
          <button type="button" aria-label="Next banner" className={cn(arrow, "right-3 opacity-0 group-hover/hero:opacity-100 focus-visible:opacity-100")} onClick={() => go(index + 1)}><ChevronRight aria-hidden className="size-5" strokeWidth={1.5} /></button>
          <div className="absolute bottom-4 left-6 z-20 flex items-center gap-2 md:left-12">
            {slides.map((_, i) => (
              <button key={i} type="button" aria-label={`Banner ${i + 1}`} aria-current={i === index ? "true" : undefined} onClick={() => go(i)} className="grid h-5 place-items-center outline-none focus-visible:ring-3 focus-visible:ring-ring/40">
                <span className={cn("block h-[3px] rounded-full bg-brand-ink transition-all duration-500", i === index ? "w-8 opacity-90" : "w-4 opacity-25")} />
              </button>
            ))}
          </div>
        </>
      )}
    </section>
  );
}
