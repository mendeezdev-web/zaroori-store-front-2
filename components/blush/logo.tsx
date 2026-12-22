import { cn } from "@/lib/utils";

/** The shop's name as a quiet wordmark: capitals in a high-contrast serif with wide spacing. */
export function BlushLogo({ name, className }: { name: string; className?: string }) {
  return (
    <span className={cn("inline-flex items-baseline leading-none font-serif font-semibold tracking-[0.32em] text-brand-ink uppercase", className)}>
      {name}
    </span>
  );
}
