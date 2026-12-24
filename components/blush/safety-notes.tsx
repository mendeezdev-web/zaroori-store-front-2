import { ShieldAlert } from "lucide-react";

import { safetyNotes } from "@/lib/store/safety";

/** Age and use notices for a product, when it needs any. */
export function SafetyNotes({ name, category }: { name: string; category: string }) {
  const { notes } = safetyNotes(name, category);
  if (notes.length === 0) return null;
  return (
    <div className="mt-4 flex items-start gap-3 rounded-md border border-brand-ink/15 p-3.5 text-[13px] leading-relaxed">
      <ShieldAlert aria-hidden className="mt-0.5 size-[1.15rem] shrink-0 text-bl-berry" strokeWidth={1.5} />
      <div>
        <p className="font-semibold">Age and safety</p>
        <ul className="mt-0.5 grid gap-0.5 text-brand-ink/70">
          {notes.map((note) => <li key={note}>{note}</li>)}
        </ul>
      </div>
    </div>
  );
}
