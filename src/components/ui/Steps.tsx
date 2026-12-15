import { Check } from "lucide-react";
import type { Pair } from "@/content/types";
import { cn } from "@/lib/cn";
import { Copy } from "./Copy";

/** Numbered workflow steps: hairline-topped columns with a mono step number. */
export function Steps({ items, dark, className }: { items: readonly Pair[]; dark?: boolean; className?: string }) {
  return (
    <ol className={cn("grid gap-x-8 gap-y-10 md:grid-cols-2 lg:grid-cols-4", className)}>
      {items.map(([title, description], index) => (
        <li key={title} className={cn("border-t pt-6", dark ? "border-white/25" : "border-ink/20")}>
          <span className={cn("font-mono type-small tabular-nums", dark ? "text-brand-300" : "text-muted")}>
            {String(index + 1).padStart(2, "0")}
          </span>
          <h3 className={cn("mt-6 type-title font-normal", dark && "text-white")}>{title}</h3>
          {description && (
            <p className={cn("mt-2 type-body", dark ? "text-white/65" : "text-ink-2")}>
              <Copy dark={dark}>{description}</Copy>
            </p>
          )}
        </li>
      ))}
    </ol>
  );
}

/**
 * Check-marked list. size "body" (default) for content lists; "small" for
 * dense lists such as plan inclusions (14px on a 1.5 line height).
 */
export function CheckList({
  items,
  className,
  dark,
  size = "body",
}: {
  items: readonly string[];
  className?: string;
  dark?: boolean;
  size?: "body" | "small";
}) {
  return (
    <ul className={cn(size === "small" ? "space-y-2 type-small leading-[1.5]" : "space-y-3 type-body", className)}>
      {items.map((item) => (
        <li key={item} className="flex items-start gap-3">
          <span className={cn("mt-[0.15em] flex shrink-0", dark ? "text-brand-300" : "text-ink")}>
            <Check aria-hidden="true" className="size-4" strokeWidth={1.75} />
          </span>
          <span className={dark ? "text-white/80" : "text-ink-2"}>
            <Copy dark={dark}>{item}</Copy>
          </span>
        </li>
      ))}
    </ul>
  );
}
