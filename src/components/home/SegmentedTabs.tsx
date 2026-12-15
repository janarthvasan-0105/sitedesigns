"use client";

import { useId, useRef, useState, type KeyboardEvent, type ReactNode } from "react";
import { cn } from "@/lib/cn";

export type Segment = {
  /** Stable, unique key (used in the element ids). */
  id: string;
  label: string;
  /** Rendered on the server and passed in; every panel stays in the HTML. */
  panel: ReactNode;
};

/**
 * Segmented control that switches between panels (WAI-ARIA tabs with
 * automatic activation). Left/Right arrows move between segments, Home and
 * End jump to the first and last. Panels open with a form control or link, so
 * Tab moves straight into them.
 */
export function SegmentedTabs({ segments, label, className }: { segments: readonly Segment[]; label: string; className?: string }) {
  const [active, setActive] = useState(0);
  const buttons = useRef<(HTMLButtonElement | null)[]>([]);
  const baseId = useId();

  const onKeyDown = (event: KeyboardEvent<HTMLButtonElement>, index: number) => {
    const last = segments.length - 1;
    const next =
      event.key === "ArrowRight" ? (index === last ? 0 : index + 1)
      : event.key === "ArrowLeft" ? (index === 0 ? last : index - 1)
      : event.key === "Home" ? 0
      : event.key === "End" ? last
      : null;
    if (next === null) return;
    event.preventDefault();
    setActive(next);
    buttons.current[next]?.focus();
  };

  return (
    <div className={className}>
      <div
        role="tablist"
        aria-label={label}
        className="grid gap-1 rounded-xl bg-[#edebe8] p-1"
        style={{ gridTemplateColumns: `repeat(${segments.length}, minmax(0, 1fr))` }}
      >
        {segments.map((segment, index) => {
          const selected = index === active;
          return (
            <button
              key={segment.id}
              ref={(el) => {
                buttons.current[index] = el;
              }}
              type="button"
              role="tab"
              id={`${baseId}-tab-${segment.id}`}
              aria-selected={selected}
              aria-controls={`${baseId}-panel-${segment.id}`}
              tabIndex={selected ? 0 : -1}
              onClick={() => setActive(index)}
              onKeyDown={(event) => onKeyDown(event, index)}
              className={cn(
                "h-11 rounded-lg px-4 type-body transition-colors duration-200",
                selected ? "bg-ink text-white" : "bg-white text-ink hover:bg-white/70",
              )}
            >
              {segment.label}
            </button>
          );
        })}
      </div>
      {segments.map((segment, index) => (
        <div
          key={segment.id}
          role="tabpanel"
          id={`${baseId}-panel-${segment.id}`}
          aria-labelledby={`${baseId}-tab-${segment.id}`}
          hidden={index !== active}
          className="animate-fade-up"
        >
          {segment.panel}
        </div>
      ))}
    </div>
  );
}
