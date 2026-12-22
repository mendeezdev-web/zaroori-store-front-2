"use client";

import Link from "next/link";
import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import { usePathname } from "next/navigation";
import { ChevronDown, ChevronRight, Menu, Search, ShoppingBag, UserRound } from "lucide-react";

import { DeptGlyph } from "@/components/blush/art";
import { BlushLogo } from "@/components/blush/logo";
import { Sheet, SheetContent, SheetDescription, SheetHeader, SheetTitle } from "@/components/ui/sheet";
import { cartCount, openCart, subscribeCart } from "@/lib/store/cart";
import { deptOf } from "@/lib/store/blush";
import { shopHref } from "@/lib/store/nav";
import { cn } from "@/lib/utils";

type Dept = { name: string; count: number };

const IDEAS = ["claw clips", "sheet masks", "scrunchies", "makeup brushes", "bracelets", "hair rollers", "nail files", "gift wrap"];

function SearchBox({ id, className, autoFocus }: { id: string; className?: string; autoFocus?: boolean }) {
  const [index, setIndex] = useState(0);
  const [focused, setFocused] = useState(false);
  useEffect(() => {
    const timer = setInterval(() => setIndex((n) => (n + 1) % IDEAS.length), 3200);
    return () => clearInterval(timer);
  }, []);
  return (
    <form action="/shop" role="search" className={cn("group/search relative", className)}>
      <input
        id={id}
        type="search"
        name="q"
        autoFocus={autoFocus}
        enterKeyHint="search"
        aria-label="Search the shop"
        placeholder={focused ? "Search the shop" : `Search “${IDEAS[index]}”`}
        onFocus={() => setFocused(true)}
        onBlur={() => setFocused(false)}
        className="h-11 w-full rounded-md border-0 bg-white pr-14 pl-4 text-sm text-brand-ink shadow-[inset_0_0_0_1px_rgb(38_27_58/0.2)] outline-none transition-shadow placeholder:text-brand-ink/45 focus:shadow-[inset_0_0_0_1.5px_var(--color-brand-ink)]"
      />
      <button type="submit" aria-label="Search" className="absolute top-1 right-1 grid size-9 place-items-center rounded-[0.3rem] bg-brand-ink text-brand-paper outline-none transition-colors duration-300 hover:bg-brand-yellow focus-visible:ring-3 focus-visible:ring-ring/40">
        <Search aria-hidden className="size-4" strokeWidth={1.8} />
      </button>
    </form>
  );
}

const iconButton = "relative grid size-11 place-items-center rounded-full text-brand-ink outline-none transition-colors duration-300 hover:bg-brand-ink/5 focus-visible:ring-3 focus-visible:ring-ring/30";

/** The soft shop's header: a thin announcement, the wordmark in the middle with search and the bag either side, then the departments. */
export function BlushHeader({ name, announcement, depts, total }: { name: string; announcement: string; depts: Dept[]; total: number }) {
  const pathname = usePathname();
  const inCart = useSyncExternalStore(subscribeCart, cartCount, () => 0);
  const [menu, setMenu] = useState(false);
  const [mega, setMega] = useState(false);
  const [searching, setSearching] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [line, setLine] = useState(0);
  const closeTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  const messages = [announcement, "Cash on delivery", "Easy replacement if anything arrives damaged"].filter((text) => text.trim() !== "");

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 6);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (messages.length < 2) return;
    const timer = setInterval(() => setLine((n) => (n + 1) % messages.length), 5000);
    return () => clearInterval(timer);
  }, [messages.length]);

  // A new page shuts the menu panels.
  // eslint-disable-next-line react-hooks/set-state-in-effect -- the panels have to shut when the page underneath changes
  useEffect(() => { setMenu(false); setMega(false); setSearching(false); }, [pathname]);

  useEffect(() => {
    if (!mega) return;
    const onKey = (event: KeyboardEvent) => { if (event.key === "Escape") setMega(false); };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [mega]);

  const openMega = () => { if (closeTimer.current) clearTimeout(closeTimer.current); setMega(true); };
  const closeMega = () => { if (closeTimer.current) clearTimeout(closeTimer.current); closeTimer.current = setTimeout(() => setMega(false), 160); };

  const cartIsPage = pathname === "/cart" || pathname.startsWith("/checkout");
  const cartLabel = inCart ? `Bag, ${inCart} items` : "Bag";
  const bag = (
    <>
      <ShoppingBag aria-hidden className="size-5" strokeWidth={1.6} />
      {inCart > 0 && (
        <span key={`n${inCart}`} className="bl-pop absolute top-1 left-[1.55rem] grid min-w-4.5 place-items-center rounded-full bg-brand-yellow px-1 text-[10px] leading-[1.125rem] font-semibold text-white tabular-nums max-lg:left-auto max-lg:right-0.5">{inCart > 99 ? "99+" : inCart}</span>
      )}
    </>
  );

  const shown = depts.filter((dept) => dept.count > 0);

  return (
    <header className="sticky top-0 z-40">
      <div className="bg-brand-ink px-4 py-2 text-center text-[10.5px] font-medium tracking-[0.22em] text-brand-paper uppercase">
        <p key={line} className="bl-fade" aria-live="off">{messages[line % Math.max(messages.length, 1)]}</p>
      </div>

      <div className={cn("bl-glass border-b transition-colors duration-300", scrolled ? "border-brand-ink/12" : "border-transparent")}>
        <div className="store-wrap flex h-[4.4rem] items-center gap-3 lg:gap-8">
          <button type="button" aria-label="Open menu" aria-expanded={menu} className={cn(iconButton, "-ml-2 lg:hidden")} onClick={() => setMenu(true)}>
            <Menu className="size-5" strokeWidth={1.6} />
          </button>
          <Link href="/" aria-label={`${name} home`} className="mr-auto rounded-sm py-2 text-[1.2rem] outline-none focus-visible:ring-3 focus-visible:ring-ring/30 md:text-[1.5rem] lg:mr-0">
            <BlushLogo name={name} />
          </Link>
          <SearchBox id="blush-search" className="hidden max-w-2xl flex-1 lg:block" />
          <div className="flex items-center justify-end lg:gap-1">
            <button type="button" aria-label="Search" aria-expanded={searching} className={cn(iconButton, "lg:hidden")} onClick={() => setSearching((v) => !v)}>
              <Search className="size-5" strokeWidth={1.6} />
            </button>
            <Link href="/account" aria-label="Your account" className={cn(iconButton, "max-sm:hidden lg:h-11 lg:w-auto lg:gap-2 lg:px-3")}>
              <UserRound aria-hidden className="size-5" strokeWidth={1.6} />
              <span className="hidden text-[11px] font-semibold tracking-[0.14em] uppercase lg:inline">Account</span>
            </Link>
            {cartIsPage ? (
              <Link href="/cart" aria-label={cartLabel} className={cn(iconButton, "-mr-2 lg:mr-0 lg:h-11 lg:w-auto lg:gap-2 lg:px-3")}>{bag}<span className="hidden text-[11px] font-semibold tracking-[0.14em] uppercase lg:inline">Bag</span></Link>
            ) : (
              <button type="button" aria-label={cartLabel} className={cn(iconButton, "-mr-2 lg:mr-0 lg:h-11 lg:w-auto lg:gap-2 lg:px-3")} onClick={openCart}>{bag}<span className="hidden text-[11px] font-semibold tracking-[0.14em] uppercase lg:inline">Bag</span></button>
            )}
          </div>
        </div>
        {searching && <div className="store-wrap bl-fade pb-3 lg:hidden"><SearchBox id="blush-search-small" autoFocus /></div>}

        <nav aria-label="Departments" className="relative hidden border-t border-brand-ink/8 lg:block" onMouseEnter={openMega} onMouseLeave={closeMega}>
          <div className="store-wrap flex h-12 items-center gap-6 text-[11px] font-medium tracking-[0.17em] uppercase xl:gap-8">
            <button
              type="button"
              aria-expanded={mega}
              aria-controls="blush-mega"
              onClick={() => setMega((v) => !v)}
              className="-ml-1 inline-flex h-9 items-center gap-2 rounded-[0.3rem] bg-brand-ink px-4 text-brand-paper outline-none transition-colors duration-300 hover:bg-brand-yellow focus-visible:ring-3 focus-visible:ring-ring/30"
            >
              <Menu aria-hidden className="size-4" strokeWidth={1.7} />
              All categories
              <ChevronDown aria-hidden className={cn("size-3.5 transition-transform duration-500", mega && "rotate-180")} />
            </button>
            {shown.slice(0, 6).map((dept) => (
              <Link key={dept.name} href={shopHref({ category: dept.name })} className="bl-link whitespace-nowrap text-brand-ink/80 outline-none transition-colors hover:text-brand-ink focus-visible:ring-3 focus-visible:ring-ring/30">
                {dept.name}
              </Link>
            ))}
            <Link href="/sale" className="ml-auto inline-flex h-8 items-center gap-2 rounded-full bg-brand-yellow/10 px-4 font-semibold text-brand-yellow outline-none transition-colors hover:bg-brand-yellow hover:text-white focus-visible:ring-3 focus-visible:ring-ring/30"><span aria-hidden className="size-1.5 rounded-full bg-current" />Sale</Link>
          </div>

          <div
            id="blush-mega"
            aria-hidden={!mega}
            className={cn(
              "absolute inset-x-0 top-full origin-top transition-[opacity,transform,visibility] duration-500 ease-out",
              mega ? "visible translate-y-0 opacity-100" : "invisible -translate-y-1.5 opacity-0",
            )}
          >
            <div className="store-wrap pb-6">
              <div className="rounded-md border border-brand-ink/10 bg-brand-paper p-6 shadow-[0_30px_60px_-30px_rgb(38_27_58/0.35)]">
                <div className="grid grid-cols-5 gap-x-4 gap-y-1">
                  {shown.map((dept) => {
                    const meta = deptOf(dept.name);
                    return (
                      <Link
                        key={dept.name}
                        href={shopHref({ category: dept.name })}
                        tabIndex={mega ? 0 : -1}
                        className="group/tile flex items-center gap-3 rounded-md p-2.5 outline-none transition-colors duration-300 hover:bg-brand-ink/[0.035] focus-visible:ring-3 focus-visible:ring-ring/30"
                      >
                        <span className="grid size-10 shrink-0 place-items-center rounded-full transition-transform duration-500 group-hover/tile:scale-105" style={{ background: meta.tone, color: meta.deep }}>
                          <DeptGlyph category={dept.name} className="size-[1.1rem]" strokeWidth={1.5} />
                        </span>
                        <span className="min-w-0">
                          <span className="block truncate text-[13px] font-medium text-brand-ink">{dept.name}</span>
                          <span className="block text-[11px] text-brand-ink/50">{dept.count} {dept.count === 1 ? "piece" : "pieces"}</span>
                        </span>
                      </Link>
                    );
                  })}
                </div>
                <div className="mt-4 flex items-center justify-between border-t border-brand-ink/10 pt-4 text-sm">
                  <span className="text-brand-ink/55">{total} pieces, chosen with care</span>
                  <Link href="/shop" tabIndex={mega ? 0 : -1} className="bl-link inline-flex items-center gap-1 text-[11px] font-semibold tracking-[0.17em] text-brand-ink uppercase">Shop everything <ChevronRight aria-hidden className="size-3.5" /></Link>
                </div>
              </div>
            </div>
          </div>
        </nav>
      </div>

      <Sheet open={menu} onOpenChange={setMenu}>
        <SheetContent side="left" className="gap-0 bg-brand-paper p-0">
          <SheetHeader className="border-b border-brand-ink/10 px-5 py-5">
            <SheetTitle className="text-lg leading-none"><BlushLogo name={name} /></SheetTitle>
            <SheetDescription className="sr-only">Menu</SheetDescription>
          </SheetHeader>
          <div className="flex-1 overflow-y-auto overscroll-contain px-5 py-4">
            <SearchBox id="blush-menu-search" />
            <p className="eyebrow mt-7">Shop by category</p>
            <div className="mt-2 grid">
              {shown.map((dept, index) => {
                const meta = deptOf(dept.name);
                return (
                  <Link key={dept.name} href={shopHref({ category: dept.name })} onClick={() => setMenu(false)} className="bl-in flex items-center gap-3 border-b border-brand-ink/8 py-3" style={{ "--d": `${index * 30}ms` } as React.CSSProperties}>
                    <span className="grid size-8 shrink-0 place-items-center rounded-full" style={{ background: meta.tone, color: meta.deep }}><DeptGlyph category={dept.name} className="size-4" strokeWidth={1.5} /></span>
                    <span className="text-[14px] font-medium text-brand-ink">{dept.name}</span>
                    <ChevronRight aria-hidden className="ml-auto size-4 text-brand-ink/30" />
                  </Link>
                );
              })}
            </div>
            <nav aria-label="More" className="mt-6 grid text-[13px] text-brand-ink/75">
              {[{ href: "/shop", label: "Shop everything" }, { href: "/sale", label: "Sale" }, { href: "/order", label: "Track an order" }, { href: "/delivery", label: "Delivery & COD" }, { href: "/returns", label: "Returns" }, { href: "/contact", label: "Contact us" }].map((item) => (
                <Link key={item.href} href={item.href} onClick={() => setMenu(false)} className="py-2.5">
                  {item.label}
                </Link>
              ))}
            </nav>
          </div>
        </SheetContent>
      </Sheet>
    </header>
  );
}
