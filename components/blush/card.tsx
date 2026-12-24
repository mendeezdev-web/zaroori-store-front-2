import Link from "next/link";

import { ProductArt } from "@/components/blush/art";
import { BlushAdd } from "@/components/blush/add-button";
import { Reveal } from "@/components/blush/reveal";
import { Photo } from "@/components/store/photo";
import { Price } from "@/components/store/price";
import { ProductGrid, percentOff } from "@/components/store/product-card";
import type { StoreProduct } from "@/lib/server/store-catalog";
import { storeStyle } from "@/lib/server/store-extras";
import { deptOf } from "@/lib/store/blush";
import { safetyNotes } from "@/lib/store/safety";
import { cn } from "@/lib/utils";

const LOW_STOCK = 5;
const pill = "whitespace-nowrap rounded-[2px] px-2 py-1.5 text-[9.5px] leading-none font-semibold tracking-[0.14em] uppercase";

/** A product as the blush shop lists it: a tall photo with its badges, the name, the price and an Add to bag pill. */
export function BlushCard({ product, className }: { product: StoreProduct; className?: string }) {
  const soon = product.stock_qty < 1;
  const low = !soon && product.stock_qty <= LOW_STOCK;
  const off = percentOff(product);
  const dept = deptOf(product.category);
  const { adult } = safetyNotes(product.name, product.category);
  return (
    <article className={cn("bl-card group", className)}>
      <Link href={`/shop/${encodeURIComponent(product.code)}`} className="block rounded-lg outline-none focus-visible:ring-3 focus-visible:ring-ring/30">
        <div className="bl-media relative aspect-[4/5]" style={{ background: dept.tone }}>
          {product.image_url ? (
            <Photo src={product.image_url} alt={product.name} sizes="(min-width: 1024px) 22vw, (min-width: 640px) 33vw, 50vw" className={cn("object-cover", soon && "opacity-70 saturate-[0.7]")} />
          ) : (
            <ProductArt code={product.code} category={product.category} />
          )}
          <span className="absolute top-2.5 left-2.5 z-10 flex flex-col items-start gap-1.5">
            {adult && <span className={cn(pill, "bg-brand-paper/95 text-bl-berry")}>For adults</span>}
            {soon && <span className={cn(pill, "bg-brand-paper/95 text-brand-ink")}>Coming soon</span>}
            {!soon && product.rank != null && <span className={cn(pill, "bg-brand-ink text-brand-paper")}>#{product.rank} seller</span>}
            {off != null && !soon && <span className={cn(pill, "bg-brand-yellow text-white")}>−{off}%</span>}
          </span>
          {!soon && product.is_new && product.rank == null && <span className={cn(pill, "absolute top-2.5 right-2.5 z-10 bg-brand-paper/95 text-brand-ink")}>New</span>}
          {low && <span className={cn(pill, "absolute bottom-2.5 left-2.5 z-10 bg-brand-paper/95 text-[#8a4b12]")}>Only {product.stock_qty} left</span>}
          <span className="bl-quick bl-glass absolute inset-x-2.5 bottom-2.5 z-10 hidden items-center justify-center rounded-[2px] py-2.5 text-[10px] font-semibold tracking-[0.2em] text-brand-ink uppercase md:inline-flex">
            Quick look
          </span>
        </div>
        <div className="px-3.5 pt-3.5">
          <p className="text-[10px] font-medium tracking-[0.18em] uppercase" style={{ color: dept.deep }}>{product.category}</p>
          <h3 className="mt-1.5 line-clamp-2 min-h-[2.6em] text-[0.9rem] leading-[1.3] font-medium text-brand-ink">{product.name}</h3>
        </div>
      </Link>
      <div className="mt-auto grid gap-3 px-3.5 pt-2.5 pb-3.5">
        <Price amount={product.sell_price} compare={product.compare_at} className="font-serif text-[1.2rem] font-semibold tabular-nums" />
        {soon ? (
          <span className="inline-flex h-10 w-full items-center justify-center rounded-[2px] bg-brand-ink/[0.04] text-[10.5px] font-semibold tracking-[0.17em] text-brand-ink/50 uppercase">Coming soon</span>
        ) : (
          <BlushAdd code={product.code} name={product.name} price={product.sell_price} />
        )}
      </div>
    </article>
  );
}

/** Cards in a grid that fade up one after the other as the page scrolls. `wide` leaves room for a sidebar. */
export function BlushGrid({ products, className, wide = false }: { products: StoreProduct[]; className?: string; wide?: boolean }) {
  return (
    <div className={cn("grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-5", wide ? "xl:grid-cols-4" : "lg:grid-cols-4 xl:grid-cols-5", className)}>
      {products.map((product, index) => (
        <Reveal key={product.code} delay={(index % 4) * 70} className="flex min-w-0">
          <BlushCard product={product} className="w-full" />
        </Reveal>
      ))}
    </div>
  );
}

/** The right grid for the store: blush cards in a blush shop, the usual cards everywhere else. */
export async function StyledGrid({ products, className, numbered = false }: { products: StoreProduct[]; className?: string; numbered?: boolean }) {
  return (await storeStyle()) === "blush" ? <BlushGrid products={products} className={className} /> : <ProductGrid products={products} className={className} numbered={numbered} />;
}
