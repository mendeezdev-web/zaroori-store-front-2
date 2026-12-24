"use client";

import { useState, type ReactNode } from "react";
import { ChevronLeft, ChevronRight, ZoomIn } from "lucide-react";

import { Photo } from "@/components/store/photo";
import { cn } from "@/lib/utils";

const pill = "whitespace-nowrap rounded-[2px] px-2.5 py-1.5 text-[10px] leading-none font-semibold tracking-[0.14em] uppercase";

/**
 * The product's photos: a large frame that zooms toward the pointer, thumbnails beside it (under it on a phone) and arrows.
 * With no photo yet the frame shows what is passed as children, the soft art.
 */
export function BlushGallery({ name, photos, tags, children }: { name: string; photos: string[]; tags: { label: string; tone: "light" | "dark" | "accent" }[]; children?: ReactNode }) {
  const [index, setIndex] = useState(0);
  const [zoom, setZoom] = useState<{ x: number; y: number } | null>(null);
  const at = Math.min(index, Math.max(photos.length - 1, 0));
  const step = (by: number) => setIndex((at + by + photos.length) % photos.length);

  return (
    <div className="flex flex-col gap-3 lg:flex-row-reverse">
      <div
        className="group/frame relative aspect-square flex-1 overflow-hidden rounded-lg bg-white shadow-[0_0_0_1px_rgb(38_27_58/0.08)]"
        onMouseMove={(event) => {
          if (photos.length === 0 || !window.matchMedia("(hover: hover)").matches) return;
          const box = event.currentTarget.getBoundingClientRect();
          setZoom({ x: ((event.clientX - box.left) / box.width) * 100, y: ((event.clientY - box.top) / box.height) * 100 });
        }}
        onMouseLeave={() => setZoom(null)}
      >
        <span className="absolute top-3.5 left-3.5 z-10 flex flex-col items-start gap-1.5">
          {tags.map((tag) => (
            <span key={tag.label} className={cn(pill, tag.tone === "dark" && "bg-brand-ink text-brand-paper", tag.tone === "accent" && "bg-brand-yellow text-white", tag.tone === "light" && "bg-brand-paper/95 text-brand-ink")}>{tag.label}</span>
          ))}
        </span>
        {photos.length > 0 ? (
          // Asked for wider than it is shown, so zooming in stays sharp.
          <Photo
            key={photos[at]}
            src={photos[at]}
            alt={`${name}, photo ${at + 1} of ${photos.length}`}
            sizes="(min-width: 1024px) 80vw, 100vw"
            eager
            className="bl-fade object-contain p-4 transition-transform duration-300 ease-out md:p-7"
            style={zoom ? { transform: "scale(1.9)", transformOrigin: `${zoom.x}% ${zoom.y}%` } : undefined}
          />
        ) : (
          <div className="absolute inset-3 overflow-hidden rounded-md">{children}</div>
        )}
        {photos.length > 1 && (
          <>
            <button type="button" aria-label="Previous photo" onClick={() => step(-1)} className="absolute top-1/2 left-3 z-10 grid size-10 -translate-y-1/2 place-items-center rounded-full bg-brand-paper/90 text-brand-ink shadow-md outline-none transition-opacity focus-visible:ring-3 focus-visible:ring-ring/40 md:opacity-0 md:group-hover/frame:opacity-100"><ChevronLeft aria-hidden className="size-5" strokeWidth={1.5} /></button>
            <button type="button" aria-label="Next photo" onClick={() => step(1)} className="absolute top-1/2 right-3 z-10 grid size-10 -translate-y-1/2 place-items-center rounded-full bg-brand-paper/90 text-brand-ink shadow-md outline-none transition-opacity focus-visible:ring-3 focus-visible:ring-ring/40 md:opacity-0 md:group-hover/frame:opacity-100"><ChevronRight aria-hidden className="size-5" strokeWidth={1.5} /></button>
          </>
        )}
        {photos.length > 0 && (
          <span className="pointer-events-none absolute right-3.5 bottom-3.5 z-10 hidden items-center gap-1.5 rounded-full bg-brand-paper/90 px-3 py-1.5 text-[10px] font-medium tracking-[0.14em] text-brand-ink/70 uppercase opacity-0 transition-opacity duration-300 group-hover/frame:opacity-100 [@media(hover:hover)]:inline-flex">
            <ZoomIn aria-hidden className="size-3.5" strokeWidth={1.6} /> Move to zoom
          </span>
        )}
      </div>
      {photos.length > 1 && (
        <ul className="bl-rail flex gap-2 overflow-x-auto p-0.5 lg:max-h-[34rem] lg:w-[4.9rem] lg:flex-col lg:overflow-x-visible lg:overflow-y-auto">
          {photos.map((photo, i) => (
            <li key={photo} className="shrink-0">
              <button
                type="button"
                aria-label={`Show photo ${i + 1}`}
                aria-current={i === at ? "true" : undefined}
                onClick={() => setIndex(i)}
                className={cn("block size-[4.5rem] overflow-hidden rounded-md bg-white p-1 outline-none transition focus-visible:ring-3 focus-visible:ring-ring/30", i === at ? "shadow-[0_0_0_1.5px_var(--color-brand-ink)]" : "opacity-70 shadow-[0_0_0_1px_rgb(38_27_58/0.12)] hover:opacity-100")}
              >
                <span className="relative block size-full"><Photo src={photo} alt="" sizes="72px" className="object-cover" /></span>
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
