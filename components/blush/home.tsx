import Link from "next/link";
import { ArrowRight, Banknote, Gift, PackageCheck, RefreshCw } from "lucide-react";

import { DeptGlyph, ProductArt } from "@/components/blush/art";
import { BlushCard, BlushGrid } from "@/components/blush/card";
import { Rail } from "@/components/blush/rail";
import { Reveal } from "@/components/blush/reveal";
import { Price } from "@/components/store/price";
import type { StoreCategory, StoreProduct, StoreSale } from "@/lib/server/store-catalog";
import { bandHref, deptOf, deptOrder, PRICE_BANDS } from "@/lib/store/blush";
import { shopHref } from "@/lib/store/nav";
import { cn } from "@/lib/utils";

const SECTION = "store-wrap mt-20 md:mt-32";

function Head({ eyebrow, title, accent, href, label }: { eyebrow?: string; title: string; accent?: string; href?: string; label?: string }) {
  return (
    <div className="flex items-end justify-between gap-4">
      <div>
        {eyebrow && <p className="eyebrow">{eyebrow}</p>}
        <h2 className="mt-2 font-serif text-[2.2rem] leading-[1.02] md:text-[3.2rem]">
          {title}
          {accent && <> <span className="bl-script text-brand-yellow">{accent}</span></>}
        </h2>
      </div>
      {href && label && (
        <Link href={href} className="bl-link group/more hidden shrink-0 items-center gap-2 pb-1 text-[11px] font-semibold tracking-[0.17em] text-brand-ink uppercase sm:inline-flex">
          {label}
          <ArrowRight aria-hidden className="size-3.5 transition-transform duration-500 group-hover/more:translate-x-1" />
        </Link>
      )}
    </div>
  );
}

/** A product photo in a hero frame, or the soft art when it has none yet. The photo drifts very slowly. */
function Shot({ product, className, shape }: { product: StoreProduct; className?: string; shape: string }) {
  return (
    <Link href={`/shop/${encodeURIComponent(product.code)}`} aria-label={product.name} className={cn("group/shot relative block overflow-hidden bg-bl-rose outline-none focus-visible:ring-3 focus-visible:ring-brand-yellow", shape, className)}>
      {product.image_url ? (
        // Signed store photo. next/image would need a remote pattern for every Supabase host.
        <img src={product.image_url} alt={product.name} className="bl-drift absolute inset-0 size-full object-cover" />
      ) : (
        <ProductArt code={product.code} category={product.category} />
      )}
    </Link>
  );
}

const PERKS = [
  { icon: Banknote, title: "Cash on delivery", body: "Pay the rider when it arrives." },
  { icon: RefreshCw, title: "Easy replacement", body: "If anything arrives damaged." },
  { icon: PackageCheck, title: "Track your order", body: "Check it any time with your number." },
  { icon: Gift, title: "Gift-ready", body: "Cards, tags, ribbons and boxes." },
] as const;

const STEPS = [
  { n: "01", title: "Choose your pieces", body: "Search or browse a department. The price on the card is the price you pay." },
  { n: "02", title: "Leave your details", body: "Add your name, phone and address at checkout. No account needed." },
  { n: "03", title: "Pay on delivery", body: "The rider brings it to your door and you pay in cash." },
] as const;

const WORDS = ["Skincare", "Hair", "Nails", "Jewellery", "Stationery", "Gifts", "Bags", "Rituals", "Journals", "Charms"];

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
  const withPhoto = ready.filter((product) => product.image_url);
  const firstOf = (category: string) => withPhoto.find((product) => product.category === category) ?? ready.find((product) => product.category === category);
  const hero = [firstOf("Skincare & Face"), firstOf("Makeup & Tools"), firstOf("Hair Care")].filter((product): product is StoreProduct => !!product);
  const cheapest = products.length ? Math.min(...products.map((product) => product.sell_price)) : 0;
  const picks = varied(ready, 12);
  const sale = sales[0] ?? null;
  const bands = PRICE_BANDS.map((band) => ({ band, count: products.filter((p) => (band.min == null || p.sell_price >= band.min) && (band.max == null || p.sell_price <= band.max)).length })).filter((item) => item.count > 0);
  const spotlight = (["Skincare & Face", "Hair Care", "Makeup & Tools"] as const).map((dept) => ({ dept, items: ready.filter((product) => product.category === dept).slice(0, 4) })).filter((item) => item.items.length >= 2);
  const next = varied(soon, 12);

  return (
    <div className="overflow-x-clip">
      {/* ---------- hero ---------- */}
      <section className="relative">
        <div className="store-wrap grid items-center gap-12 pt-10 pb-4 md:pt-16 lg:grid-cols-[1.02fr_1fr] lg:gap-10 lg:pt-20">
          <div className="relative z-10">
            <p className="eyebrow bl-in" style={{ "--d": "60ms" } as React.CSSProperties}>Beauty · Hair · Little luxuries</p>
            <h1 className="bl-in mt-5 font-serif text-[3.2rem] leading-[0.98] sm:text-[4.4rem] lg:text-[5.4rem]" style={{ "--d": "160ms" } as React.CSSProperties}>
              Everyday beauty,{" "}
              <span className="bl-script text-brand-yellow">softly done.</span>
            </h1>
            <p className="bl-in mt-7 max-w-md text-[15px] leading-[1.8] text-brand-ink/70 md:text-base" style={{ "--d": "300ms" } as React.CSSProperties}>
              Skincare tools, hair accessories, jewellery and gifts, chosen in soft colours at honest prices. Order in a minute and pay the rider when it arrives.
            </p>
            <div className="bl-in mt-9 flex flex-wrap items-center gap-3" style={{ "--d": "440ms" } as React.CSSProperties}>
              <Link href="/shop" className="bl-btn">Shop the collection <ArrowRight aria-hidden className="size-4" /></Link>
              <Link href="/categories" className="bl-btn-soft">Browse categories</Link>
            </div>
            <dl className="bl-in mt-12 flex max-w-md gap-10 border-t border-brand-ink/12 pt-6" style={{ "--d": "560ms" } as React.CSSProperties}>
              <div><dt className="text-[10.5px] font-medium tracking-[0.2em] text-brand-ink/50 uppercase">Pieces</dt><dd className="mt-1 font-serif text-3xl tabular-nums">{products.length}</dd></div>
              <div><dt className="text-[10.5px] font-medium tracking-[0.2em] text-brand-ink/50 uppercase">Departments</dt><dd className="mt-1 font-serif text-3xl tabular-nums">{depts.length}</dd></div>
              {cheapest > 0 && <div><dt className="text-[10.5px] font-medium tracking-[0.2em] text-brand-ink/50 uppercase">From</dt><dd className="mt-1 font-serif text-3xl tabular-nums">Rs {cheapest}</dd></div>}
            </dl>
          </div>

          <div className="bl-fade relative mx-auto h-[27rem] w-full max-w-[33rem] sm:h-[34rem] lg:h-[36rem]" style={{ animationDelay: "200ms" }} aria-hidden={hero.length === 0}>
            <span aria-hidden className="absolute top-3 right-[-0.9rem] h-[86%] w-[60%] rounded-t-[999px] rounded-b-sm border border-bl-gold/70 sm:right-[-1.3rem]" />
            {hero[0] && <Shot product={hero[0]} shape="rounded-t-[999px] rounded-b-sm" className="absolute top-0 right-0 h-[86%] w-[60%]" />}
            {hero[1] && <Shot product={hero[1]} shape="rounded-sm" className="absolute bottom-[4%] left-0 h-[44%] w-[38%] ring-[6px] ring-brand-paper" />}
            {hero[2] && <Shot product={hero[2]} shape="rounded-full" className="absolute right-[48%] -bottom-1 hidden size-[23%] ring-[5px] ring-brand-paper sm:block" />}
            {cheapest > 0 && (
              <span className="absolute right-[2%] bottom-[2%] z-10 bg-brand-paper px-5 py-3.5 text-center shadow-[0_18px_34px_-22px_rgb(52_32_42/0.5)]">
                <span className="block text-[10px] font-medium tracking-[0.22em] text-brand-ink/55 uppercase">Prices from</span>
                <Price amount={cheapest} className="font-serif text-2xl" />
              </span>
            )}
          </div>
        </div>
      </section>

      {/* ---------- perks ---------- */}
      <section className="store-wrap mt-16 md:mt-24" aria-label="Why shop here">
        <div className="grid grid-cols-2 border-y border-brand-ink/10 lg:grid-cols-4">
          {PERKS.map((perk, index) => (
            <Reveal key={perk.title} delay={index * 90}>
              <div className={cn("flex h-full items-center gap-3.5 px-1 py-5 md:px-6 md:py-7", index > 0 && "lg:border-l lg:border-brand-ink/10", index % 2 === 1 && "max-lg:border-l max-lg:border-brand-ink/10 max-lg:pl-5", index > 1 && "max-lg:border-t max-lg:border-brand-ink/10")}>
                <perk.icon aria-hidden className="size-[1.35rem] shrink-0 text-brand-yellow" strokeWidth={1.4} />
                <span className="min-w-0"><span className="block text-[13px] leading-tight font-semibold">{perk.title}</span><span className="mt-1 block text-xs leading-snug text-brand-ink/55">{perk.body}</span></span>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* ---------- categories ---------- */}
      {depts.length > 0 && (
        <section className={SECTION}>
          <Reveal><Head eyebrow="Shop by category" title="Find your" accent="favourites" href="/categories" label="All categories" /></Reveal>
          <div className="mt-9">
            <Rail label="Categories" className="gap-5 sm:gap-8">
              {depts.map((dept, index) => {
                const meta = deptOf(dept.name);
                return (
                  <Reveal key={dept.name} delay={Math.min(index, 8) * 60} className="shrink-0">
                    <Link href={shopHref({ category: dept.name })} className="group/cat grid w-[6.4rem] justify-items-center gap-3 text-center outline-none sm:w-32">
                      <span className="relative grid size-[5.8rem] place-items-center rounded-full ring-1 ring-bl-gold/45 ring-offset-[5px] ring-offset-brand-paper transition-all duration-700 group-hover/cat:ring-bl-gold group-focus-visible/cat:ring-brand-yellow sm:size-[7rem]" style={{ background: meta.tone, color: meta.deep }}>
                        <DeptGlyph category={dept.name} className="size-8 transition-transform duration-700 group-hover/cat:scale-110 sm:size-10" strokeWidth={1.25} />
                      </span>
                      <span className="text-[12.5px] leading-tight font-medium">{dept.name}</span>
                      <span className="-mt-2 text-[11px] text-brand-ink/45">{dept.count} pieces</span>
                    </Link>
                  </Reveal>
                );
              })}
            </Rail>
          </div>
        </section>
      )}

      {/* ---------- sale ---------- */}
      {sale && (
        <section className="store-wrap mt-12 md:mt-16">
          <Reveal>
            <Link href={`/sale/${sale.slug}`} className="group/sale relative flex flex-wrap items-center justify-between gap-5 overflow-hidden rounded-md bg-brand-ink px-6 py-8 text-brand-paper md:px-12 md:py-11">
              <span aria-hidden className="absolute inset-3 rounded-sm border border-bl-gold/40" />
              <span className="relative"><span className="eyebrow !text-bl-gold">On sale now</span><span className="mt-2 block font-serif text-3xl md:text-5xl">{sale.title}</span>{sale.blurb && <span className="mt-2 block max-w-xl text-sm text-brand-paper/75">{sale.blurb}</span>}</span>
              <span className="relative inline-flex items-center gap-2 text-[11px] font-semibold tracking-[0.17em] uppercase">See the sale <ArrowRight aria-hidden className="size-4 transition-transform duration-500 group-hover/sale:translate-x-1.5" /></span>
            </Link>
          </Reveal>
        </section>
      )}

      {/* ---------- picks ---------- */}
      {picks.length > 0 && (
        <section className={SECTION}>
          <Reveal><Head eyebrow="Ready to ship" title="The" accent="edit" href="/shop?stock=1" label="See all ready now" /></Reveal>
          <div className="mt-8">
            <Rail label="The edit">
              {picks.map((product) => <BlushCard key={product.code} product={product} className="w-[10.6rem] shrink-0 sm:w-[13.5rem]" />)}
            </Rail>
          </div>
        </section>
      )}

      {/* ---------- price ladder ---------- */}
      {bands.length > 1 && (
        <section className={SECTION}>
          <Reveal><Head eyebrow="Shop by price" title="Lovely at" accent="every price" /></Reveal>
          <div className="mt-9 grid grid-cols-2 gap-3 md:grid-cols-4 md:gap-5">
            {bands.map(({ band, count }, index) => {
              const tones = ["bg-bl-rose", "bg-bl-lilac", "bg-bl-peach", "bg-bl-mint"];
              return (
                <Reveal key={band.key} delay={index * 90}>
                  <Link href={bandHref(band)} className={cn("group/band relative grid h-full min-h-40 content-between overflow-hidden rounded-md p-5 transition-colors duration-500 md:min-h-48 md:p-6", tones[index % tones.length])}>
                    <span className="text-[10.5px] font-semibold tracking-[0.2em] text-brand-ink/65 uppercase">{band.label}</span>
                    <span>
                      <span className="block font-serif text-5xl leading-none transition-transform duration-700 group-hover/band:translate-x-1 md:text-6xl">{band.big}</span>
                      <span className="mt-3 flex items-center justify-between text-xs text-brand-ink/60">{count} {count === 1 ? "piece" : "pieces"}<ArrowRight aria-hidden className="size-4 -translate-x-1 opacity-0 transition-all duration-500 group-hover/band:translate-x-0 group-hover/band:opacity-100" /></span>
                    </span>
                  </Link>
                </Reveal>
              );
            })}
          </div>
        </section>
      )}

      {/* ---------- word band ---------- */}
      <div aria-hidden className="mt-20 overflow-hidden border-y border-brand-ink/10 py-5 md:mt-32 md:py-6">
        <div className="bl-marquee">
          {[0, 1].map((copy) => (
            <div key={copy} className="flex shrink-0 items-center">
              {[...WORDS, ...WORDS].map((word, index) => (
                <span key={`${copy}-${index}`} className="flex items-center whitespace-nowrap">
                  <span className="bl-script px-8 text-4xl text-brand-ink/70 md:text-5xl">{word}</span>
                  <span className="size-1.5 rotate-45 bg-bl-gold" />
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>

      {/* ---------- spotlights ---------- */}
      {spotlight.map(({ dept, items }, index) => {
        const meta = deptOf(dept);
        return (
          <section key={dept} className={SECTION}>
            <div className={cn("grid gap-6 lg:gap-10", index % 2 === 1 ? "lg:grid-cols-[1fr_19rem]" : "lg:grid-cols-[19rem_1fr]")}>
              <Reveal className={cn(index % 2 === 1 && "lg:order-2")}>
                <div className="relative isolate flex h-full min-h-64 flex-col justify-between overflow-hidden rounded-md p-7" style={{ background: meta.tone }}>
                  <span className="grid size-12 place-items-center rounded-full bg-brand-paper/80" style={{ color: meta.deep }}><DeptGlyph category={dept} className="size-6" strokeWidth={1.3} /></span>
                  <div>
                    <h3 className="font-serif text-[2.1rem] leading-[1.05]">{dept}</h3>
                    <p className="mt-3 text-sm leading-relaxed text-brand-ink/70">{meta.blurb}</p>
                    <Link href={shopHref({ category: dept })} className="bl-link group/spot mt-6 inline-flex items-center gap-2 text-[11px] font-semibold tracking-[0.17em] uppercase" style={{ color: meta.deep }}>Shop {dept} <ArrowRight aria-hidden className="size-3.5 transition-transform duration-500 group-hover/spot:translate-x-1" /></Link>
                  </div>
                </div>
              </Reveal>
              <BlushGrid products={items} wide className="lg:grid-cols-4 xl:grid-cols-4" />
            </div>
          </section>
        );
      })}

      {/* ---------- arriving soon ---------- */}
      {next.length > 0 && (
        <section className={SECTION}>
          <Reveal><Head eyebrow="Peek ahead" title="Arriving" accent="soon" href="/shop?category=Jewelry%20%26%20Charms" label="See jewellery" /></Reveal>
          <div className="mt-8">
            <Rail label="Arriving soon">
              {next.map((product) => <BlushCard key={product.code} product={product} className="w-[10.6rem] shrink-0 sm:w-[13.5rem]" />)}
            </Rail>
          </div>
        </section>
      )}

      {/* ---------- cosmetics teaser ---------- */}
      <section className={SECTION}>
        <Reveal>
          <div className="relative isolate overflow-hidden rounded-md bg-bl-rose px-6 py-16 text-center md:px-16 md:py-24">
            <span aria-hidden className="absolute inset-4 rounded-sm border border-bl-gold/45 md:inset-6" />
            <p className="eyebrow">Beauty corner</p>
            <h2 className="mx-auto mt-4 max-w-2xl font-serif text-[2.4rem] leading-[1.05] md:text-6xl">Makeup and skincare formulas are <span className="bl-script text-brand-yellow">on their way</span></h2>
            <p className="mx-auto mt-6 max-w-xl text-sm leading-[1.85] text-brand-ink/70 md:text-base">Lip gloss, cleansers, sunscreen and more. We list a formula only once it has been checked, so they arrive a little slower than the hair clips. Until then, the tools, masks and patches are ready to ship.</p>
            <Link href={shopHref({ category: "Skincare & Face" })} className="bl-btn mt-9">Shop skincare tools</Link>
          </div>
        </Reveal>
      </section>

      {/* ---------- how it works ---------- */}
      <section className={SECTION}>
        <Reveal><Head eyebrow="How it works" title="Simple, from" accent="start to door" /></Reveal>
        <div className="mt-10 grid gap-8 md:grid-cols-3 md:gap-10">
          {STEPS.map((step, index) => (
            <Reveal key={step.n} delay={index * 110}>
              <div className="border-t border-brand-ink/15 pt-6">
                <span className="font-serif text-5xl leading-none text-bl-gold">{step.n}</span>
                <h3 className="mt-5 font-serif text-2xl">{step.title}</h3>
                <p className="mt-2 text-sm leading-[1.8] text-brand-ink/65">{step.body}</p>
              </div>
            </Reveal>
          ))}
        </div>
        <Reveal className="mt-14 text-center"><Link href="/shop" className="bl-btn">Start shopping at {name}</Link></Reveal>
      </section>
    </div>
  );
}
