import Link from "next/link";
import type { ReactNode } from "react";
import { Banknote, ChevronDown, Gift, PackageCheck, RefreshCw } from "lucide-react";

import { ProductArt } from "@/components/blush/art";
import { BlushGallery } from "@/components/blush/gallery";
import { BlushCard, BlushGrid } from "@/components/blush/card";
import { Rail } from "@/components/blush/rail";
import { SafetyNotes } from "@/components/blush/safety-notes";
import { StickyBuy } from "@/components/blush/sticky-buy";
import { AddToCart } from "@/components/store/add-to-cart";
import { PlainText } from "@/components/store/plain-text";
import { Price } from "@/components/store/price";
import { percentOff } from "@/components/store/product-card";
import { ProductShare } from "@/components/store/product-share";
import { Stars } from "@/components/store/product-reviews";
import { WishlistButton } from "@/components/store/wishlist-button";
import type { DeliveryTerms, StoreProduct } from "@/lib/server/store-catalog";
import { deptOf } from "@/lib/store/blush";
import { rupees } from "@/lib/store/money";
import { cn } from "@/lib/utils";

type Option = { code: string; label: string; inStock: boolean; current: boolean };

const TRUST = [
  { icon: Banknote, title: "Cash on delivery", body: "Pay the rider when it arrives." },
  { icon: RefreshCw, title: "Easy replacement", body: "If anything arrives damaged." },
  { icon: PackageCheck, title: "Track your order", body: "Check it any time." },
  { icon: Gift, title: "Gift extras", body: "Cards and ribbons, sold separately." },
] as const;

/** The first sentence or two of the description, for the line under the price. */
function lead(text: string | null): string | null {
  if (!text) return null;
  const flat = text.replace(/\s+/g, " ").trim();
  if (!flat) return null;
  if (flat.length <= 170) return flat;
  const cut = flat.slice(0, 170);
  const stop = Math.max(cut.lastIndexOf(". "), cut.lastIndexOf("! "));
  return stop > 60 ? cut.slice(0, stop + 1) : `${cut.replace(/\s+\S*$/, "")}…`;
}

function Fold({ title, children, open = false }: { title: string; children: ReactNode; open?: boolean }) {
  return (
    <details open={open} className="group/fold border-b border-brand-ink/10 py-1">
      <summary className="flex cursor-pointer list-none items-center justify-between gap-4 py-3.5 text-[11px] font-semibold tracking-[0.2em] uppercase outline-none focus-visible:ring-3 focus-visible:ring-ring/30 [&::-webkit-details-marker]:hidden">
        {title}
        <ChevronDown aria-hidden className="size-4 text-brand-ink/50 transition-transform duration-500 group-open/fold:rotate-180" />
      </summary>
      <div className="pb-4 text-sm leading-[1.8] text-brand-ink/75">{children}</div>
    </details>
  );
}

/** The product page of a soft store: gallery, buy panel, trust points, expandable details, then related and other products. */
export function BlushProduct({ product, photos, options, description, reviews, delivery, related, more, reviewsNode }: {
  product: StoreProduct;
  photos: string[];
  options: Option[];
  description: string | null;
  reviews: { average: number; count: number };
  delivery: DeliveryTerms | null;
  related: StoreProduct[];
  more: StoreProduct[];
  reviewsNode: ReactNode;
}) {
  const meta = deptOf(product.category);
  const off = percentOff(product);
  const saved = product.compare_at != null && product.compare_at > product.sell_price ? product.compare_at - product.sell_price : 0;
  const soon = product.stock_qty < 1;
  const low = !soon && product.stock_qty <= 5;
  const short = lead(description);
  const tags: { label: string; tone: "light" | "dark" | "accent" }[] = [];
  if (soon) tags.push({ label: "Coming soon", tone: "light" });
  if (!soon && product.rank != null) tags.push({ label: `#${product.rank} seller`, tone: "dark" });
  if (!soon && off) tags.push({ label: `−${off}%`, tone: "accent" });
  if (!soon && product.is_new && product.rank == null) tags.push({ label: "New", tone: "light" });

  const deliveryLine = delivery?.freeOver
    ? <><b>Free delivery from {rupees(delivery.freeOver)}.</b> Under that, a flat {rupees(delivery.fee)}.</>
    : delivery && delivery.fee === 0
      ? <b>Free delivery on every order.</b>
      : <><b>Delivered to your door.</b> {delivery ? `A flat ${rupees(delivery.fee)} an order.` : "The charge shows at checkout, before you order."}</>;

  return (
    <div className="store-wrap py-5 md:py-8">
      <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-x-2 gap-y-1 text-[10.5px] font-medium tracking-[0.17em] text-brand-ink/55 uppercase">
        <Link href="/" className="hover:text-brand-ink">Home</Link><span aria-hidden>/</span>
        <Link href="/shop" className="hover:text-brand-ink">Shop</Link><span aria-hidden>/</span>
        <Link href={`/shop?category=${encodeURIComponent(product.category)}`} className="hover:text-brand-ink">{product.category}</Link><span aria-hidden>/</span>
        <span className="max-w-[14rem] truncate text-brand-ink">{product.name}</span>
      </nav>

      <div className="mt-5 grid items-start gap-8 lg:grid-cols-[1.12fr_1fr] lg:gap-14">
        <div className="lg:sticky lg:top-44">
          <BlushGallery name={product.name} photos={photos} tags={tags}>
            <ProductArt code={product.code} category={product.category} />
          </BlushGallery>
        </div>

        <div>
          <Link href={`/shop?category=${encodeURIComponent(product.category)}`} className="eyebrow" style={{ color: meta.deep }}>{product.category}</Link>
          <h1 className="mt-2.5 font-serif text-[2.2rem] leading-[1.02] md:text-[3rem]">{product.name}</h1>

          {reviews.count > 0 ? (
            <a href="#reviews" className="mt-3 inline-flex items-center gap-2 text-sm text-brand-ink/70 hover:text-brand-ink">
              <Stars rating={reviews.average} label={`${reviews.average.toFixed(1)} out of 5 stars`} className="size-4" />
              <span className="tabular-nums">{reviews.average.toFixed(1)}</span>
              <span className="underline underline-offset-4">{reviews.count} {reviews.count === 1 ? "review" : "reviews"}</span>
            </a>
          ) : (
            <a href="#reviews" className="mt-3 inline-block text-sm text-brand-ink/55 underline underline-offset-4 hover:text-brand-ink">Be the first to review</a>
          )}

          <div className="mt-5 flex flex-wrap items-end gap-x-3 gap-y-2 border-t border-brand-ink/10 pt-5">
            <Price amount={product.sell_price} compare={product.compare_at} className="font-serif text-[2.3rem] leading-none font-semibold md:text-[2.8rem]" />
            {saved > 0 && <span className="mb-1 rounded-[2px] bg-brand-yellow/12 px-2.5 py-1.5 text-[10.5px] font-semibold tracking-[0.12em] text-bl-berry uppercase">You save {rupees(saved)}{off ? ` (${off}%)` : ""}</span>}
          </div>
          <p className="mt-1.5 text-xs text-brand-ink/50">Price per piece. {delivery?.freeOver ? `Free delivery from ${rupees(delivery.freeOver)}.` : "Delivery charge shows at checkout."}</p>

          <p className="mt-4 flex items-center gap-2 text-sm font-medium">
            <span aria-hidden className={cn("size-2 rounded-full", soon ? "bg-brand-ink/30" : low ? "bg-[#d97706]" : "bg-success")} />
            <span className={soon ? "text-brand-ink/60" : undefined}>{soon ? "Coming soon. It can be ordered once it is in stock." : low ? `Only ${product.stock_qty} left` : "Ready to ship"}</span>
          </p>

          {short && <p className="mt-4 text-[15px] leading-[1.8] text-brand-ink/75">{short}</p>}

          {options.length > 1 && (
            <nav aria-label="Options" className="mt-6">
              <p className="eyebrow">Options</p>
              <ul className="mt-3 flex flex-wrap gap-2">
                {options.map((option) => (
                  <li key={option.code}>
                    <Link href={`/shop/${encodeURIComponent(option.code)}`} aria-current={option.current ? "true" : undefined} className={cn("bl-chip", !option.inStock && "line-through opacity-50")}>
                      {option.label}
                      {!option.inStock && <span className="sr-only"> (out of stock)</span>}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          )}

          <SafetyNotes name={product.name} category={product.category} />

          <div id="buy-box">
            <AddToCart code={product.code} name={product.name} stock={product.stock_qty} price={product.sell_price} soldOutLabel="Coming soon" />
          </div>
          <WishlistButton code={product.code} />
          <ProductShare product={product} />

          <ul className="mt-6 grid grid-cols-2 gap-px overflow-hidden rounded-md bg-brand-ink/10">
            {TRUST.map((item) => (
              <li key={item.title} className="flex items-start gap-3 bg-brand-paper p-3.5">
                <item.icon aria-hidden className="mt-0.5 size-[1.15rem] shrink-0 text-brand-yellow" strokeWidth={1.5} />
                <span><span className="block text-[13px] leading-tight font-semibold">{item.title}</span><span className="mt-0.5 block text-[11.5px] leading-snug text-brand-ink/55">{item.body}</span></span>
              </li>
            ))}
          </ul>

          <div className="mt-6 border-t border-brand-ink/10">
            <Fold title="Details" open>
              {description ? <PlainText body={description} className="gap-3 text-sm leading-[1.8] md:gap-3 md:text-sm md:leading-[1.8]" /> : <p>A piece from the {product.category} collection.</p>}
              <dl className="mt-4 grid grid-cols-[auto_1fr] gap-x-6 gap-y-1.5 text-[13px]">
                <dt className="text-brand-ink/50">Department</dt><dd className="text-end font-medium">{product.category}</dd>
                <dt className="text-brand-ink/50">Code</dt><dd className="text-end font-medium">{product.code}</dd>
                <dt className="text-brand-ink/50">Availability</dt><dd className="text-end font-medium">{soon ? "Coming soon" : low ? `Only ${product.stock_qty} left` : "Ready to ship"}</dd>
              </dl>
            </Fold>
            <Fold title="Delivery & payment">
              <p><Link href="/delivery" className="hover:underline">{deliveryLine}</Link></p>
              <p className="mt-2"><b>Cash on delivery.</b> Pay the rider when it arrives. No card needed.</p>
            </Fold>
            <Fold title="Returns & replacement">
              <p><Link href="/returns" className="hover:underline">If anything arrives damaged, we replace it. Read how it works.</Link></p>
            </Fold>
          </div>
        </div>
      </div>

      {related.length > 0 && (
        <section className="mt-16 md:mt-24">
          <div className="flex items-end justify-between gap-4 border-b border-brand-ink/10 pb-3">
            <div><p className="eyebrow">Same department</p><h2 className="mt-1 font-serif text-[1.8rem] leading-none md:text-[2.4rem]">More in <span className="bl-script text-brand-yellow">{product.category}</span></h2></div>
            <Link href={`/shop?category=${encodeURIComponent(product.category)}`} className="bl-link shrink-0 pb-0.5 text-[11px] font-semibold tracking-[0.17em] whitespace-nowrap uppercase">See all</Link>
          </div>
          <BlushGrid products={related} className="mt-6" />
        </section>
      )}

      {more.length > 0 && (
        <section className="mt-14 md:mt-20">
          <div className="border-b border-brand-ink/10 pb-3"><p className="eyebrow">Keep browsing</p><h2 className="mt-1 font-serif text-[1.8rem] leading-none md:text-[2.4rem]">You may also <span className="bl-script text-brand-yellow">like</span></h2></div>
          <div className="mt-6">
            <Rail label="You may also like">
              {more.map((item) => <BlushCard key={item.code} product={item} className="w-[10.6rem] shrink-0 sm:w-[13.5rem]" />)}
            </Rail>
          </div>
        </section>
      )}

      <div id="reviews" className="scroll-mt-44">{reviewsNode}</div>
      <StickyBuy code={product.code} name={product.name} price={product.sell_price} stock={product.stock_qty} />
    </div>
  );
}
