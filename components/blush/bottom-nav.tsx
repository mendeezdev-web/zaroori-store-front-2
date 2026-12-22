"use client";

import Link from "next/link";
import { useSyncExternalStore } from "react";
import { usePathname } from "next/navigation";
import { Heart, House, LayoutGrid, ShoppingBag, UserRound } from "lucide-react";

import { cartCount, openCart, subscribeCart } from "@/lib/store/cart";
import { cn } from "@/lib/utils";

const TABS = [
  { href: "/", label: "Home", icon: House },
  { href: "/categories", label: "Categories", icon: LayoutGrid },
  { href: "/sale", label: "Sale", icon: Heart },
  { href: "/account", label: "Account", icon: UserRound },
] as const;

/** The tab bar along the bottom of a phone: home, categories, sale, account, and the bag. Hidden on wider screens and at checkout. */
export function BlushBottomNav() {
  const pathname = usePathname();
  const inCart = useSyncExternalStore(subscribeCart, cartCount, () => 0);
  if (pathname.startsWith("/checkout") || /^\/shop\/[^/]+/.test(pathname)) return null;
  const current = (href: string) => (href === "/" ? pathname === "/" : pathname === href || pathname.startsWith(`${href}/`));
  const item = "relative flex flex-1 flex-col items-center gap-1 rounded-md py-2 text-[10px] font-medium tracking-[0.08em] uppercase outline-none transition-colors focus-visible:ring-3 focus-visible:ring-ring/30";
  return (
    <nav aria-label="Quick links" className="bl-glass fixed inset-x-3 bottom-[max(0.75rem,env(safe-area-inset-bottom))] z-40 flex items-center rounded-lg px-1.5 py-1 shadow-[0_18px_40px_-18px_rgb(38_27_58/0.5)] ring-1 ring-brand-ink/10 md:hidden">
      {TABS.slice(0, 2).map((tab) => (
        <Link key={tab.href} href={tab.href} aria-current={current(tab.href) ? "page" : undefined} className={cn(item, current(tab.href) ? "text-brand-ink" : "text-brand-ink/50")}>
          <tab.icon aria-hidden strokeWidth={1.5} className="size-5" />
          {tab.label}
          {current(tab.href) && <span aria-hidden className="bl-pop absolute -bottom-0.5 h-px w-5 bg-brand-ink" />}
        </Link>
      ))}
      <button type="button" aria-label={inCart ? `Open bag, ${inCart} items` : "Open bag"} onClick={openCart} className="relative -mt-6 grid size-13 shrink-0 place-items-center rounded-full bg-brand-ink text-brand-paper shadow-[0_14px_24px_-12px_rgb(38_27_58/0.7)] outline-none ring-4 ring-brand-paper transition-transform duration-300 active:scale-95 focus-visible:ring-ring/50">
        <ShoppingBag aria-hidden className="size-5.5" strokeWidth={1.5} />
        {inCart > 0 && <span key={inCart} className="bl-pop absolute -top-0.5 -right-0.5 grid min-w-5 place-items-center rounded-full bg-brand-yellow px-1 text-[10px] leading-5 font-semibold text-white tabular-nums">{inCart > 99 ? "99+" : inCart}</span>}
      </button>
      {TABS.slice(2).map((tab) => (
        <Link key={tab.href} href={tab.href} aria-current={current(tab.href) ? "page" : undefined} className={cn(item, current(tab.href) ? "text-brand-ink" : "text-brand-ink/50")}>
          <tab.icon aria-hidden strokeWidth={1.5} className="size-5" />
          {tab.label}
          {current(tab.href) && <span aria-hidden className="bl-pop absolute -bottom-0.5 h-px w-5 bg-brand-ink" />}
        </Link>
      ))}
    </nav>
  );
}
