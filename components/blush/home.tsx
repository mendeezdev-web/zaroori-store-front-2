import Link from "next/link";
import { ArrowRight, Banknote, Gift, PackageCheck, RefreshCw } from "lucide-react";

import { DeptGlyph, ProductArt } from "@/components/blush/art";
import { BlushCard, BlushGrid } from "@/components/blush/card";
import { HeroSlider } from "@/components/blush/hero-slider";
import { PickTabs } from "@/components/blush/pick-tabs";
import { Rail } from "@/components/blush/rail";
import { Reveal } from "@/components/blush/reveal";
import { Photo } from "@/components/store/photo";
import type { StoreCategory, StoreProduct, StoreSale } from "@/lib/server/store-catalog";
import { bandHref, deptOf, deptOrder, PRICE_BANDS } from "@/lib/store/blush";
import { shopHref } from "@/lib/store/nav";
import { cn } from "@/lib/utils";

const SECTION = "store-wrap mt-12 md:mt-16";

function Head({ title, accent, href, label, eyebrow }: { title: string; accent?: string; href?: string; label?: string; eyebrow?: string }) {
  return (
    <div className="flex items-end justify-between gap-4 border-b border-brand-ink/10 pb-3">
      <div>
        {eyebrow && <p className="eyebrow">{eyebrow}</p>}
        <h2 className="mt-1 font-serif text-[1.8rem] leading-none md:text-[2.4rem]">
          {title}
          {accent && <> <span className="bl-script text-brand-yellow">{accent}</span></>}
        </h2>
      </div>
      {href && label && (
        <Link href={href} className="bl-link group/more inline-flex shrink-0 items-center gap-1.5 pb-0.5 text-[11px] font-semibold tracking-[0.17em] whitespace-nowrap text-brand-ink uppercase">
          {label}
          <ArrowRight aria-hidden className="size-3.5 transition-transform duration-500 group-hover/more:translate-x-1" />
        </Link>
      )}
    </div>
  );
}

/** The product's photo, or the soft art when it has none yet. */
function Picture({ product, className }: { product?: StoreProduct; className?: string }) {
  if (!product) return null;
  return (
    <span className={cn("relative block overflow-hidden bg-bl-rose", className)}>
      {product.image_url ? (
        <Photo src={product.image_url} alt="" sizes="(min-width: 768px) 28vw, 40vw" eager className="bl-drift object-cover" />
      ) : (
        <ProductArt code={product.code} category={product.category} />
      )}
    </span>
  );
}

type Promo = {
  tone: string; tone2: string; deep: string; eyebrow: string; title: string; accent: string; body: string; href: string; label: string;
  tags: { label: string; href: string }[]; product?: StoreProduct; product2?: StoreProduct; from?: number;
};

/** One banner of the hero: a colour-blocked panel with the message and links on the left and two products framed on the right. */
function Slide({ promo }: { promo: Promo }) {
  const photo = promo.product ? `/shop/${encodeURIComponent(promo.product.code)}` : promo.href;
  return (
    <div className="relative size-full overflow-hidden" style={{ background: `linear-gradient(115deg, ${promo.tone} 0%, ${promo.tone} 38%, ${promo.tone2} 100%)` }}>
      <span aria-hidden className="bl-orb -top-24 -right-16 size-[26rem] opacity-70" style={{ background: `radial-gradient(circle at 35% 35%, rgb(255 255 255 / 0.85), transparent 68%)` }} />
      <span aria-hidden className="bl-orb -bottom-32 left-[28%] size-[22rem] opacity-60" style={{ background: `radial-gradient(circle, ${promo.tone2}, transparent 70%)`, animationDelay: "-6s" }} />
      <span aria-hidden className="bl-ring top-6 right-[8%] size-48 max-md:hidden" />
      <span aria-hidden className="bl-ring right-[26%] bottom-8 size-24 max-md:hidden" />
      <span aria-hidden className="absolute inset-3 rounded-sm border border-white/60 md:inset-4" />

      <div className="relative z-10 flex h-full max-w-[64%] flex-col justify-center px-7 pb-9 md:max-w-[55%] md:px-14">
        <span className="inline-flex w-fit items-center gap-2 rounded-full bg-white/70 px-3 py-1.5 text-[10px] font-semibold tracking-[0.2em] uppercase backdrop-blur" style={{ color: promo.deep }}>
          <span aria-hidden className="size-1.5 rounded-full bg-current" />{promo.eyebrow}
        </span>
        <h2 className="mt-4 font-serif text-[2.1rem] leading-[1] md:text-[3.4rem]">
          {promo.title} <span className="bl-script" style={{ color: promo.deep }}>{promo.accent}</span>
        </h2>
        <p className="mt-3 hidden max-w-sm text-sm leading-[1.7] text-brand-ink/70 sm:block">{promo.body}</p>
        <div className="mt-5 flex flex-wrap items-center gap-x-3 gap-y-2 md:mt-7">
          <Link href={promo.href} className="bl-btn h-11 px-5 md:px-6">{promo.label} <ArrowRight aria-hidden className="size-4" /></Link>
          <span className="hidden flex-wrap gap-1.5 lg:flex">
            {promo.tags.map((tag) => <Link key={tag.label} href={tag.href} className="rounded-full bg-white/65 px-3 py-1.5 text-[11.5px] font-medium backdrop-blur transition-colors hover:bg-white">{tag.label}</Link>)}
          </span>
        </div>
      </div>

      <Link href={photo} aria-label={promo.product?.name ?? promo.label} tabIndex={-1} className="absolute top-6 right-5 bottom-14 w-[34%] md:top-9 md:right-[7%] md:bottom-14 md:w-[26%]">
        <Picture product={promo.product} className="size-full rounded-t-[999px] rounded-b-sm shadow-[0_30px_50px_-24px_rgb(38_27_58/0.55)] ring-[5px] ring-white/70" />
      </Link>
      {promo.product2 && (
        <Picture product={promo.product2} className="absolute right-[34%] bottom-9 hidden size-28 rounded-full shadow-[0_20px_36px_-16px_rgb(38_27_58/0.5)] ring-4 ring-white/80 md:block lg:size-36" />
      )}
      {promo.from != null && promo.from > 0 && (
        <span className="absolute top-8 right-[30%] z-10 hidden rotate-[-6deg] flex-col items-center bg-brand-ink px-4 py-2.5 text-brand-paper shadow-lg md:flex lg:right-[31%]">
          <span className="text-[9px] font-medium tracking-[0.22em] uppercase opacity-70">From</span>
          <span className="font-serif text-2xl leading-none">Rs {promo.from}</span>
        </span>
      )}
    </div>
  );
}

function Tile({ href, tone, deep, eyebrow, title, product }: { href: string; tone: string; deep: string; eyebrow: string; title: string; product?: StoreProduct }) {
  return (
    <Link href={href} className="group/tile relative flex min-h-52 items-end overflow-hidden rounded-md p-5 outline-none focus-visible:ring-3 focus-visible:ring-brand-yellow lg:min-h-0" style={{ background: tone }}>
      <Picture product={product} className="absolute top-4 right-4 aspect-square w-[30%] lg:w-[40%] rounded-full ring-4 ring-white/60 transition-transform duration-700 group-hover/tile:scale-105" />
      <span className="relative max-w-full lg:max-w-[60%]">
        <span className="eyebrow !text-[10px]" style={{ color: deep }}>{eyebrow}</span>
        <span className="mt-1 block font-serif text-[1.55rem] leading-[1.05]">{title}</span>
        <span className="bl-link mt-2 inline-flex items-center gap-1.5 text-[10.5px] font-semibold tracking-[0.17em] uppercase">Shop now <ArrowRight aria-hidden className="size-3.5" /></span>
      </span>
    </Link>
  );
}

const PERKS = [
  { icon: Banknote, title: "Cash on delivery", body: "Pay the rider when it arrives." },
  { icon: RefreshCw, title: "Easy replacement", body: "If anything arrives damaged." },
  { icon: PackageCheck, title: "Track your order", body: "Check it any time." },
  { icon: Gift, title: "Gift extras", body: "Cards and ribbons, sold separately." },
] as const;

const WORDS = ["Skincare", "Hair", "Nails", "Jewellery", "Stationery", "Gifts", "Bags", "Rituals", "Journals", "Charms"];

const STEPS = [
  { n: "1", title: "Choose", body: "Search or browse. Any delivery charge shows before you order." },
  { n: "2", title: "Check out", body: "Add your name, phone and address. No account needed." },
  { n: "3", title: "Pay on delivery", body: "The rider brings it to your door. Pay in cash." },
] as const;

/** Spreads a list across its departments so a short row of it is not all one kind of thing. */
function varied(products: StoreProduct[], limit: number): StoreProduct[] {
  const groups = new Map<string, StoreProduct[]>();
  for (const product of products) groups.set(product.category, [...(groups.get(product.category) ?? []), product]);
  const lists = [...groups.entries()].sort((a, b) => deptOrder(a[0], b[0])).map(([, list]) => list);
  const out: StoreProduct[] = [];
  for (let round = 0; out.length < limit && lists.some((list) => list.length > round); round += 1) {
    for (const list of lists) if (list[round] && out.length < limit) out.push(list[round]);
  }
  return out;
}

export function BlushHome({ products, categories, sales, name }: { products: StoreProduct[]; categories: StoreCategory[]; sales: StoreSale[]; name: string }) {
  const ready = products.filter((product) => product.stock_qty > 0);
  const soon = products.filter((product) => product.stock_qty < 1);
  const depts = categories.filter((item) => item.count > 0).sort((a, b) => deptOrder(a.name, b.name));
  const photoOf = (category: string) => {
    const mine = ready.filter((product) => product.category === category);
    return mine.find((product) => product.image_url) ?? mine[0] ?? products.find((product) => product.category === category);
  };
  const cheapestIn = (category: string) => {
    const prices = products.filter((product) => product.category === category).map((product) => product.sell_price);
    return prices.length ? Math.min(...prices) : 0;
  };
  const sale = sales[0] ?? null;
  const cheap = ready.filter((product) => product.sell_price <= 199);
  const deals = varied(cheap, 12);
  const ranked = ready.filter((product) => product.rank != null).sort((a, b) => (a.rank ?? 99) - (b.rank ?? 99)).slice(0, 10);
  const next = varied(soon, 12);
  const bands = PRICE_BANDS.map((band) => ({ band, count: products.filter((p) => (band.min == null || p.sell_price >= band.min) && (band.max == null || p.sell_price <= band.max)).length })).filter((item) => item.count > 0);

  const has = (category: string) => products.some((product) => product.category === category);
  const skincareReady = ready.some((product) => product.category === "Skincare & Face");
  const second = (category: string, first?: StoreProduct) => products.filter((product) => product.category === category && product.code !== first?.code && product.image_url).at(1);
  const link = (category: string) => shopHref({ category });
  const look = (category: string) => { const meta = deptOf(category); return { tone: meta.tone, tone2: `color-mix(in oklab, ${meta.tone} 78%, ${meta.deep})`, deep: meta.deep }; };
  const candidates: (Promo | false)[] = [
    has("Hair Accessories") && { ...look("Hair Accessories"), eyebrow: "New season", title: "Clips, scrunchies", accent: "& bows", body: "Claw clips, scrunchies, bows and headbands in soft colours.", href: link("Hair Accessories"), label: "Shop hair", tags: [{ label: "Claw clips", href: "/shop?q=claw" }, { label: "Scrunchies", href: "/shop?q=scrunchie" }, { label: "Headbands", href: "/shop?q=headband" }], product: photoOf("Hair Accessories"), product2: second("Hair Accessories", photoOf("Hair Accessories")), from: cheapestIn("Hair Accessories") },
    has("Skincare & Face") && { ...look("Skincare & Face"), eyebrow: "Skincare", title: "Masks, patches", accent: "& tools", body: `Small rituals for calmer, fresher-looking skin.${skincareReady ? " Ready to ship." : ""}`, href: link("Skincare & Face"), label: "Shop skincare", tags: [{ label: "Sheet masks", href: "/shop?q=mask" }, { label: "Face tools", href: "/shop?q=roller" }, { label: "Pore care", href: "/shop?q=pore" }], product: photoOf("Skincare & Face"), product2: second("Skincare & Face", photoOf("Skincare & Face")), from: cheapestIn("Skincare & Face") },
    has("Jewelry & Charms") && { ...look("Jewelry & Charms"), eyebrow: "Jewellery", title: "Bracelets", accent: "& charms", body: "Pieces to wear, stack and share.", href: link("Jewelry & Charms"), label: "Shop jewellery", tags: [{ label: "Bracelets", href: "/shop?q=bracelet" }, { label: "Charms", href: "/shop?q=charm" }, { label: "Rings", href: "/shop?q=ring" }], product: photoOf("Jewelry & Charms"), product2: second("Jewelry & Charms", photoOf("Jewelry & Charms")), from: cheapestIn("Jewelry & Charms") },
  ];
  const promos = candidates.filter((promo): promo is Promo => Boolean(promo));

  const tabDepts = depts.filter((dept) => ready.some((product) => product.category === dept.name)).slice(0, 7);
  const tabs = [
    { name: "All", items: varied(ready, 10), href: "/shop?stock=1" },
    ...tabDepts.map((dept) => ({ name: dept.name, items: ready.filter((product) => product.category === dept.name).slice(0, 10), href: shopHref({ category: dept.name }) })),
  ].filter((tab) => tab.items.length > 0);

  return (
    <div className="overflow-x-clip">
      {/* ---------- hero: banners and two promo tiles ---------- */}
      <section className="store-wrap pt-4 md:pt-6">
        <div className="grid gap-3 lg:grid-cols-[2.1fr_1fr] lg:gap-4">
          {promos.length > 0 ? (
            <HeroSlider label="Offers" slides={promos.map((promo) => <Slide key={promo.title} promo={promo} />)} className="h-[20rem] md:h-[27rem]" />
          ) : (
            <div className="grid h-[20rem] place-items-center rounded-md bg-bl-rose p-8 text-center md:h-[27rem]">
              <div><h1 className="font-serif text-5xl">{name}</h1><Link href="/shop" className="bl-btn mt-6">Shop now</Link></div>
            </div>
          )}
          <div className="grid grid-cols-2 gap-3 lg:grid-cols-1 lg:grid-rows-2 lg:gap-4">
            {has("Makeup & Tools") && <Tile href={shopHref({ category: "Makeup & Tools" })} tone={deptOf("Makeup & Tools").tone} deep={deptOf("Makeup & Tools").deep} eyebrow="Makeup & tools" title="Brushes, lashes" product={photoOf("Makeup & Tools")} />}
            <Tile href={bandHref(PRICE_BANDS[0])} tone="#f3ebd8" deep="#8a6b2c" eyebrow="Pocket friendly" title="Everything under Rs 199" product={cheap.find((product) => product.image_url) ?? cheap[0]} />
          </div>
        </div>
      </section>

      {/* ---------- perks ---------- */}
      <section className="store-wrap mt-4 md:mt-6" aria-label="Why shop here">
        <div className="grid grid-cols-2 rounded-md bg-brand-ink/[0.035] lg:grid-cols-4">
          {PERKS.map((perk, index) => (
            <div key={perk.title} className={cn("flex items-center gap-3 px-4 py-3.5 md:px-6", index % 2 === 1 && "max-lg:border-l max-lg:border-brand-ink/10", index > 1 && "max-lg:border-t max-lg:border-brand-ink/10", index > 0 && "lg:border-l lg:border-brand-ink/10")}>
              <perk.icon aria-hidden className="size-5 shrink-0 text-brand-yellow" strokeWidth={1.5} />
              <span className="min-w-0"><span className="block text-[13px] leading-tight font-semibold">{perk.title}</span><span className="mt-0.5 block text-[11.5px] leading-snug text-brand-ink/55">{perk.body}</span></span>
            </div>
          ))}
        </div>
      </section>

      {/* ---------- categories ---------- */}
      {depts.length > 0 && (
        <section className={SECTION}>
          <Reveal><Head eyebrow="Departments" title="Shop by" accent="category" href="/categories" label="All categories" /></Reveal>
          <div className="mt-6 grid grid-cols-3 gap-2.5 sm:gap-4 md:grid-cols-4 lg:grid-cols-6">
            {depts.slice(0, 12).map((dept, index) => {
              const meta = deptOf(dept.name);
              const shot = photoOf(dept.name);
              return (
                <Reveal key={dept.name} delay={(index % 6) * 60} className="flex">
                  <Link href={shopHref({ category: dept.name })} className="group/cat relative isolate flex aspect-[4/5] w-full flex-col justify-end overflow-hidden rounded-md outline-none focus-visible:ring-3 focus-visible:ring-brand-yellow" style={{ background: meta.tone }}>
                    {shot && (shot.image_url ? (
                      <Photo src={shot.image_url} alt="" sizes="(min-width: 1024px) 17vw, (min-width: 768px) 25vw, 33vw" className="-z-10 object-cover transition-transform duration-[1400ms] ease-out group-hover/cat:scale-[1.06]" />
                    ) : (
                      <span className="absolute inset-0 -z-10"><ProductArt code={shot.code} category={shot.category} /></span>
                    ))}
                    <span aria-hidden className="absolute inset-0 -z-10 bg-[linear-gradient(to_top,rgb(38_27_58/0.72)_0%,rgb(38_27_58/0.12)_52%,transparent_75%)]" />
                    <span className="absolute top-2.5 left-2.5 grid size-8 place-items-center rounded-full bg-brand-paper/90 backdrop-blur" style={{ color: meta.deep }}><DeptGlyph category={dept.name} className="size-4" strokeWidth={1.4} /></span>
                    <span className="p-3 text-brand-paper sm:p-4">
                      <span className="block font-serif text-[1.05rem] leading-[1.1] font-semibold sm:text-[1.3rem]">{dept.name}</span>
                      <span className="mt-1 flex items-center justify-between text-[10px] font-medium tracking-[0.16em] uppercase opacity-85">{dept.count} pieces<ArrowRight aria-hidden className="size-3.5 -translate-x-1 opacity-0 transition-all duration-500 group-hover/cat:translate-x-0 group-hover/cat:opacity-100" /></span>
                    </span>
                  </Link>
                </Reveal>
              );
            })}
          </div>
        </section>
      )}

      {/* ---------- best picks, by department ---------- */}
      {tabs.length > 0 && (
        <section className={SECTION}>
          <Reveal><Head eyebrow="Ready to ship" title="Our" accent="best picks" href="/shop?stock=1" label="View all" /></Reveal>
          <div className="mt-5">
            <PickTabs
              label="Best picks by department"
              tabs={tabs.map((tab) => ({
                name: tab.name,
                panel: (
                  <>
                    <BlushGrid products={tab.items} />
                    <div className="mt-8 text-center"><Link href={tab.href} className="bl-btn-soft">View all {tab.name === "All" ? "ready to ship" : tab.name} <ArrowRight aria-hidden className="size-4" /></Link></div>
                  </>
                ),
              }))}
            />
          </div>
        </section>
      )}

      {/* ---------- best sellers ---------- */}
      {ranked.length >= 4 && (
        <section className={SECTION}>
          <Reveal><Head eyebrow="Most loved" title="Best" accent="sellers" href="/shop?stock=1" label="Shop all" /></Reveal>
          <div className="mt-5">
            <Rail label="Best sellers">
              {ranked.map((product, index) => (
                <div key={product.code} className="relative w-[10.6rem] shrink-0 sm:w-[13.5rem]">
                  <span aria-hidden className="pointer-events-none absolute -top-3 -left-1 z-10 font-serif text-[3.6rem] leading-none font-semibold text-brand-paper [text-shadow:0_2px_14px_rgb(38_27_58/0.45)]">{String(index + 1).padStart(2, "0")}</span>
                  <BlushCard product={product} className="w-full" />
                </div>
              ))}
            </Rail>
          </div>
        </section>
      )}

      {/* ---------- under Rs 199 ---------- */}
      {deals.length >= 4 && (
        <section className={SECTION}>
          <Reveal><Head eyebrow="Pocket friendly" title="Under" accent="Rs 199" href={bandHref(PRICE_BANDS[0])} label="See all" /></Reveal>
          <div className="mt-5">
            <Rail label="Under Rs 199">
              {deals.map((product) => <BlushCard key={product.code} product={product} className="w-[10.6rem] shrink-0 sm:w-[13.5rem]" />)}
            </Rail>
          </div>
        </section>
      )}

      {/* ---------- banners ---------- */}
      <section className={cn(SECTION, "grid gap-3 md:grid-cols-2 md:gap-4")}>
        <Reveal>
          {sale ? (
            <Link href={`/sale/${sale.slug}`} className="group/sale relative flex h-full min-h-44 flex-col justify-center overflow-hidden rounded-md bg-brand-ink p-7 text-brand-paper md:p-10">
              <span aria-hidden className="absolute inset-3 rounded-sm border border-bl-gold/40" />
              <span className="eyebrow relative !text-bl-gold">On sale now</span>
              <span className="relative mt-2 block font-serif text-3xl md:text-4xl">{sale.title}</span>
              {sale.blurb && <span className="relative mt-2 block max-w-sm text-sm text-brand-paper/75">{sale.blurb}</span>}
              <span className="relative mt-5 inline-flex items-center gap-2 text-[11px] font-semibold tracking-[0.17em] uppercase">See the sale <ArrowRight aria-hidden className="size-4 transition-transform duration-500 group-hover/sale:translate-x-1.5" /></span>
            </Link>
          ) : (
            <Link href={shopHref({ category: "Gifts & Wrapping" })} className="group/gift relative flex h-full min-h-44 flex-col justify-center overflow-hidden rounded-md bg-brand-ink p-7 text-brand-paper md:p-10">
              <span aria-hidden className="absolute inset-3 rounded-sm border border-bl-gold/40" />
              <span className="eyebrow relative !text-bl-gold">Gift extras</span>
              <span className="relative mt-2 block font-serif text-3xl md:text-4xl">Cards, tags, ribbons &amp; boxes</span>
              <span className="relative mt-5 inline-flex items-center gap-2 text-[11px] font-semibold tracking-[0.17em] uppercase">Shop gifts <ArrowRight aria-hidden className="size-4 transition-transform duration-500 group-hover/gift:translate-x-1.5" /></span>
            </Link>
          )}
        </Reveal>
        <Reveal delay={100}>
          <Link href={shopHref({ category: "Skincare & Face" })} className="group/beauty relative flex h-full min-h-44 flex-col justify-center overflow-hidden rounded-md bg-bl-rose p-7 md:p-10">
            <span aria-hidden className="absolute inset-3 rounded-sm border border-bl-gold/45" />
            <span className="eyebrow relative">Beauty corner</span>
            <span className="relative mt-2 block font-serif text-3xl leading-[1.05] md:text-4xl">Formulas are <span className="bl-script text-brand-yellow">on their way</span></span>
            <span className="relative mt-3 block max-w-sm text-sm leading-[1.7] text-brand-ink/70">Lip gloss, cleansers and sunscreen are listed once they are checked.{skincareReady ? " Some tools, masks and patches are ready now." : ""}</span>
            <span className="relative mt-5 inline-flex items-center gap-2 text-[11px] font-semibold tracking-[0.17em] uppercase">Shop skincare tools <ArrowRight aria-hidden className="size-4 transition-transform duration-500 group-hover/beauty:translate-x-1.5" /></span>
          </Link>
        </Reveal>
      </section>

      {/* ---------- ticker band ---------- */}
      <div aria-hidden className="mt-12 overflow-hidden bg-brand-ink py-4 text-brand-paper md:mt-16 md:py-5">
        <div className="bl-marquee [animation-duration:60s]">
          {[0, 1].map((copy) => (
            <div key={copy} className="flex shrink-0 items-center">
              {[...WORDS, ...WORDS].map((word, index) => (
                <span key={`${copy}-${index}`} className="flex items-center whitespace-nowrap">
                  <span className="bl-script px-7 text-3xl md:text-4xl">{word}</span>
                  <span className="size-1.5 rotate-45 bg-bl-gold" />
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>

      {/* ---------- price ladder ---------- */}
      {bands.length > 1 && (
        <section className={SECTION}>
          <Reveal><Head title="Shop by" accent="price" /></Reveal>
          <div className="mt-5 grid grid-cols-2 gap-3 md:grid-cols-4 md:gap-4">
            {bands.map(({ band, count }, index) => {
              const tones = ["bg-bl-rose", "bg-bl-lilac", "bg-bl-peach", "bg-bl-mint"];
              return (
                <Reveal key={band.key} delay={index * 80}>
                  <Link href={bandHref(band)} className={cn("group/band relative grid h-full min-h-32 content-between overflow-hidden rounded-md p-5 transition-colors duration-500 md:min-h-36", tones[index % tones.length])}>
                    <span className="text-[10.5px] font-semibold tracking-[0.2em] text-brand-ink/65 uppercase">{band.label}</span>
                    <span className="flex items-end justify-between">
                      <span className="font-serif text-4xl leading-none transition-transform duration-700 group-hover/band:translate-x-1 md:text-5xl">{band.big}</span>
                      <span className="flex items-center gap-1.5 text-xs text-brand-ink/60">{count} <ArrowRight aria-hidden className="size-4 -translate-x-1 opacity-0 transition-all duration-500 group-hover/band:translate-x-0 group-hover/band:opacity-100" /></span>
                    </span>
                  </Link>
                </Reveal>
              );
            })}
          </div>
        </section>
      )}

      {/* ---------- arriving soon ---------- */}
      {next.length > 0 && (
        <section className={SECTION}>
          <Reveal><Head eyebrow="Peek ahead" title="Arriving" accent="soon" href="/shop?category=Jewelry%20%26%20Charms" label="See jewellery" /></Reveal>
          <div className="mt-5">
            <Rail label="Arriving soon">
              {next.map((product) => <BlushCard key={product.code} product={product} className="w-[10.6rem] shrink-0 sm:w-[13.5rem]" />)}
            </Rail>
          </div>
        </section>
      )}

      {/* ---------- how it works ---------- */}
      <section className={SECTION}>
        <Reveal>
          <div className="grid gap-px overflow-hidden rounded-md bg-brand-ink/10 md:grid-cols-3">
            {STEPS.map((step) => (
              <div key={step.n} className="flex items-start gap-4 bg-brand-paper p-5 md:p-7">
                <span className="grid size-9 shrink-0 place-items-center rounded-full border border-bl-gold font-serif text-lg text-bl-gold">{step.n}</span>
                <div><h3 className="font-serif text-xl">{step.title}</h3><p className="mt-1 text-sm leading-[1.7] text-brand-ink/65">{step.body}</p></div>
              </div>
            ))}
          </div>
        </Reveal>
        <Reveal className="mt-10 text-center"><Link href="/shop" className="bl-btn">Start shopping at {name}</Link></Reveal>
      </section>
    </div>
  );
}
