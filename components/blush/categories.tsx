import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

import { DeptGlyph } from "@/components/blush/art";
import { Reveal } from "@/components/blush/reveal";
import type { StoreCategory } from "@/lib/server/store-catalog";
import { deptOf, deptOrder } from "@/lib/store/blush";
import { shopHref } from "@/lib/store/nav";

/** The categories page of a soft store: one calm tile per department. */
export function BlushCategories({ categories, ready }: { categories: StoreCategory[]; ready: Record<string, number> }) {
  const list = categories.filter((item) => item.count > 0).sort((a, b) => deptOrder(a.name, b.name));
  return (
    <div className="store-wrap py-12 md:py-20">
      <header className="max-w-2xl">
        <p className="eyebrow bl-in">Shop</p>
        <h1 className="bl-in mt-3 font-serif text-[3.2rem] leading-[1] md:text-[5.2rem]" style={{ "--d": "100ms" } as React.CSSProperties}>
          Pick a <span className="bl-script text-brand-yellow">department</span>
        </h1>
        <p className="bl-in mt-5 max-w-lg text-base leading-[1.8] text-brand-ink/65" style={{ "--d": "200ms" } as React.CSSProperties}>{list.length} departments, from skincare tools to hair accessories, jewellery and gifts.</p>
      </header>
      <div className="mt-12 grid grid-cols-2 gap-3 sm:gap-5 md:grid-cols-3 lg:grid-cols-4">
        {list.map((item, index) => {
          const meta = deptOf(item.name);
          const now = ready[item.name] ?? 0;
          return (
            <Reveal key={item.name} delay={(index % 4) * 80} className="flex">
              <Link
                href={shopHref({ category: item.name })}
                className="group/tile relative isolate flex min-h-52 w-full flex-col justify-between overflow-hidden rounded-md p-5 outline-none transition-colors duration-700 focus-visible:ring-3 focus-visible:ring-brand-yellow sm:min-h-64 sm:p-6"
                style={{ background: meta.tone }}
              >
                <span aria-hidden className="absolute inset-2.5 -z-10 rounded-sm border border-white/60 transition-colors duration-700 group-hover/tile:border-white" />
                <span className="grid size-12 place-items-center rounded-full bg-brand-paper/75 transition-transform duration-700 group-hover/tile:scale-105" style={{ color: meta.deep }}>
                  <DeptGlyph category={item.name} className="size-6" strokeWidth={1.3} />
                </span>
                <span>
                  <span className="block font-serif text-[1.65rem] leading-[1.08] break-words sm:text-[1.9rem]">{item.name}</span>
                  <span className="mt-2 hidden text-[13px] leading-snug text-brand-ink/65 sm:block">{meta.blurb}</span>
                  <span className="mt-4 flex items-center justify-between text-[10.5px] font-semibold tracking-[0.16em] uppercase" style={{ color: meta.deep }}>
                    <span>{item.count} pieces{now > 0 ? ` · ${now} ready` : ""}</span>
                    <ArrowUpRight aria-hidden className="size-4 transition-transform duration-500 group-hover/tile:translate-x-0.5 group-hover/tile:-translate-y-0.5" />
                  </span>
                </span>
              </Link>
            </Reveal>
          );
        })}
      </div>
    </div>
  );
}
