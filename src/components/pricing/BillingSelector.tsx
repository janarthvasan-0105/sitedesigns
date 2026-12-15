"use client";

import { useRef, type KeyboardEvent } from "react";
import { cn } from "@/lib/cn";
import type { Billing } from "./pricingView";

const OPTIONS: readonly { value: Billing; label: string }[] = [
  { value: "monthly", label: "Monthly" },
  { value: "annual", label: "Annual" },
];

/**
 * Monthly/annual billing selector (handoff section 4, item 2).
 *
 * A segmented control with radio semantics: one tab stop (roving tabindex),
 * Arrow keys move and select, Home/End jump to the first/last option.
 */
export function BillingSelector({
  value,
  onChange,
  label = "Billing period",
  className,
}: {
  value: Billing;
  onChange: (value: Billing) => void;
  label?: string;
  className?: string;
}) {
  const buttons = useRef<(HTMLButtonElement | null)[]>([]);

  function selectAt(index: number) {
    const next = (index + OPTIONS.length) % OPTIONS.length;
    onChange(OPTIONS[next].value);
    buttons.current[next]?.focus();
  }

  function onKeyDown(event: KeyboardEvent<HTMLButtonElement>, index: number) {
    switch (event.key) {
      case "ArrowRight":
      case "ArrowDown":
        event.preventDefault();
        selectAt(index + 1);
        break;
      case "ArrowLeft":
      case "ArrowUp":
        event.preventDefault();
        selectAt(index - 1);
        break;
      case "Home":
        event.preventDefault();
        selectAt(0);
        break;
      case "End":
        event.preventDefault();
        selectAt(OPTIONS.length - 1);
        break;
    }
  }

  return (
    <div role="radiogroup" aria-label={label} className={cn("inline-flex rounded-full bg-white p-1 ring-1 ring-line-strong/50", className)}>
      {OPTIONS.map((option, index) => {
        const checked = option.value === value;
        return (
          <button
            key={option.value}
            ref={(element) => {
              buttons.current[index] = element;
            }}
            type="button"
            role="radio"
            aria-checked={checked}
            tabIndex={checked ? 0 : -1}
            onClick={() => onChange(option.value)}
            onKeyDown={(event) => onKeyDown(event, index)}
            className={cn(
              "h-10 min-w-28 rounded-full px-5 type-small font-semibold transition-[background-color,color] duration-200",
              checked ? "bg-ink text-white" : "text-muted hover:bg-sand hover:text-ink",
            )}
          >
            {option.label}
          </button>
        );
      })}
    </div>
  );
}
