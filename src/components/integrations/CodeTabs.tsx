"use client";

import { useId, useState, type KeyboardEvent, type ReactNode } from "react";
import { cn } from "@/lib/cn";
import { LanguageTag, WindowDots } from "./CodeBlock";

export type CodeTab = {
  id: string;
  /** Tab label, e.g. "API". */
  label: string;
  /** Language tag shown in the panel header. */
  language: string;
  /** Server-rendered panel content (code and caption). */
  panel: ReactNode;
};

/**
 * Dark code panel with tabs (WAI-ARIA tabs pattern, automatic activation):
 * arrow keys move between tabs, Home and End jump to the first and last.
 */
export function CodeTabs({ tabs, label, className }: { tabs: readonly CodeTab[]; label: string; className?: string }) {
  const baseId = useId();
  const [active, setActive] = useState(0);
  const tabId = (index: number) => `${baseId}-tab-${index}`;
  const panelId = (index: number) => `${baseId}-panel-${index}`;
  const current = tabs[active] ?? tabs[0];

  function select(index: number) {
    setActive(index);
    document.getElementById(tabId(index))?.focus();
  }

  function onKeyDown(event: KeyboardEvent<HTMLButtonElement>) {
    const last = tabs.length - 1;
    const keys: Record<string, number> = {
      ArrowRight: active === last ? 0 : active + 1,
      ArrowLeft: active === 0 ? last : active - 1,
      Home: 0,
      End: last,
    };
    const next = keys[event.key];
    if (next === undefined) return;
    event.preventDefault();
    select(next);
  }

  if (!current) return null;

  return (
    <div className={cn("on-dark overflow-hidden rounded-[var(--radius-panel)] bg-ink text-white shadow-frame", className)}>
      <div className="flex items-center gap-3 border-b border-white/10 px-2 py-1 sm:px-4">
        <span className="hidden pl-1 sm:block">
          <WindowDots />
        </span>
        {/* Padding leaves room for focus outlines, which the scroll container would otherwise clip. */}
        <div role="tablist" aria-label={label} className="flex min-w-0 gap-1 overflow-x-auto p-1.5 sm:ml-1">
          {tabs.map((tab, index) => {
            const selected = index === active;
            return (
              <button
                key={tab.id}
                id={tabId(index)}
                type="button"
                role="tab"
                aria-selected={selected}
                aria-controls={panelId(index)}
                tabIndex={selected ? 0 : -1}
                onClick={() => setActive(index)}
                onKeyDown={onKeyDown}
                className={cn(
                  "shrink-0 rounded-full px-3.5 py-1.5 text-sm font-semibold transition-colors",
                  selected ? "bg-white text-ink" : "text-white/65 hover:bg-white/[0.08] hover:text-white",
                )}
              >
                {tab.label}
              </button>
            );
          })}
        </div>
        <span className="ml-auto hidden sm:block">
          <LanguageTag language={current.language} />
        </span>
      </div>
      {tabs.map((tab, index) => (
        <div key={tab.id} id={panelId(index)} role="tabpanel" aria-labelledby={tabId(index)} hidden={index !== active}>
          {tab.panel}
        </div>
      ))}
    </div>
  );
}
