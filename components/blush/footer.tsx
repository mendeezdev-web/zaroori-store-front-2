import Link from "next/link";
import { Mail, MapPin, MessageCircle, Phone } from "lucide-react";

import { BlushLogo } from "@/components/blush/logo";
import { waLink, waNumber } from "@/lib/store/checks";
import { shopHref } from "@/lib/store/nav";

type Contact = { email: string | null; phone: string | null; address: string | null };

const HELP = [
  { href: "/order", label: "Track your order" },
  { href: "/delivery", label: "Delivery & cash on delivery" },
  { href: "/returns", label: "Returns & replacement" },
  { href: "/contact", label: "Contact us" },
];

const heading = "text-[10.5px] font-semibold tracking-[0.22em] text-bl-gold uppercase";
const link = "text-brand-paper/70 transition-colors duration-300 hover:text-brand-paper";

/** The soft shop's footer: deep aubergine, the wordmark, the departments, help links and the shop's contact details. */
export function BlushFooter({ name, depts, contact }: { name: string; depts: string[]; contact: Contact }) {
  const hasContact = Boolean(contact.phone || contact.email || contact.address);
  const whatsapp = waNumber(contact.phone);
  return (
    <footer className="mt-24 bg-brand-ink text-brand-paper max-md:pb-24 md:mt-32">
      <div className="store-wrap flex flex-col gap-12 py-14 md:py-20 lg:flex-row lg:justify-between">
        <div className="max-w-xs">
          <div className="text-[1.5rem] [&_span]:text-brand-paper">
            <BlushLogo name={name} />
          </div>
          <p className="mt-5 text-sm leading-[1.8] text-brand-paper/65">Beauty, hair and little luxuries at honest prices. Choose it, order it, pay the rider when it arrives.</p>
        </div>
        <div className="grid grid-cols-2 gap-x-10 gap-y-9 sm:flex sm:gap-x-16">
          <div>
            <p className={heading}>Shop</p>
            <ul className="mt-4 grid gap-2.5 text-sm">
              {depts.slice(0, 7).map((dept) => <li key={dept}><Link href={shopHref({ category: dept })} className={link}>{dept}</Link></li>)}
              <li><Link href="/categories" className={`${link} underline decoration-bl-gold/60 underline-offset-4`}>All categories</Link></li>
            </ul>
          </div>
          <div>
            <p className={heading}>Help</p>
            <ul className="mt-4 grid gap-2.5 text-sm">
              {HELP.map((item) => <li key={item.href}><Link href={item.href} className={link}>{item.label}</Link></li>)}
            </ul>
          </div>
          {hasContact && (
            <div className="col-span-2">
              <p className={heading}>Say hello</p>
              <address className="mt-4 grid gap-3 text-sm not-italic">
                {whatsapp && <a href={waLink(whatsapp, "Assalam o alaikum, I have a question.")} target="_blank" rel="noreferrer" className={`${link} flex items-start gap-2.5`}><MessageCircle aria-hidden className="mt-0.5 size-4 shrink-0" strokeWidth={1.5} /><span>WhatsApp us</span></a>}
                {contact.phone && <a href={`tel:${contact.phone.replace(/[^0-9+]/g, "")}`} className={`${link} flex items-start gap-2.5`}><Phone aria-hidden className="mt-0.5 size-4 shrink-0" strokeWidth={1.5} /><span>{contact.phone}</span></a>}
                {contact.email && <a href={`mailto:${contact.email}`} className={`${link} flex items-start gap-2.5`}><Mail aria-hidden className="mt-0.5 size-4 shrink-0" strokeWidth={1.5} /><span className="break-all">{contact.email}</span></a>}
                {contact.address && <span className="flex items-start gap-2.5 text-brand-paper/70"><MapPin aria-hidden className="mt-0.5 size-4 shrink-0" strokeWidth={1.5} /><span className="max-w-xs whitespace-pre-line">{contact.address}</span></span>}
              </address>
            </div>
          )}
        </div>
      </div>
      <div className="border-t border-brand-paper/12">
        <ul className="store-wrap flex flex-wrap gap-x-7 gap-y-2 py-5 text-[12px] text-brand-paper/55">
          <li><Link href="/privacy" className="transition-colors hover:text-brand-paper">Privacy</Link></li>
          <li><Link href="/terms" className="transition-colors hover:text-brand-paper">Terms</Link></li>
          <li><Link href="/about" className="transition-colors hover:text-brand-paper">About</Link></li>
          <li><Link href="/account" className="transition-colors hover:text-brand-paper">Your account</Link></li>
          <li className="ml-auto">© {new Date().getFullYear()} {name}</li>
        </ul>
      </div>
    </footer>
  );
}
