"use client";

import { useState, type ReactNode } from "react";

import { cn } from "@/lib/utils";

/** Department tabs over a product grid. Every panel is drawn on the server; the tabs only decide which one shows. */
export function PickTabs({ tabs, label }: { tabs: { name: string; panel: ReactNode }[]; label: string }) {
  const [active, setActive] = useState(0);
  return (
    <div>
      <div role="tablist" aria-label={label} className="bl-rail -mx-5 flex gap-2 overflow-x-auto px-5 pb-1 md:mx-0 md:px-0">
        {tabs.map((tab, i) => (
          <button
            key={tab.name}
            type="button"
            role="tab"
            id={`pick-tab-${i}`}
            aria-selected={i === active}
            aria-controls={`pick-panel-${i}`}
            aria-current={i === active ? "true" : undefined}
            onClick={() => setActive(i)}
            className={cn("bl-chip shrink-0 cursor-pointer outline-none focus-visible:ring-3 focus-visible:ring-ring/30")}
          >
            {tab.name}
          </button>
        ))}
      </div>
      <div className="mt-6">
        {tabs.map((tab, i) => (
          <div key={tab.name} role="tabpanel" id={`pick-panel-${i}`} aria-labelledby={`pick-tab-${i}`} hidden={i !== active} className={i === active ? "bl-fade" : undefined}>
            {tab.panel}
          </div>
        ))}
      </div>
    </div>
  );
}
