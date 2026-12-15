import { ArrowDown } from "lucide-react";
import { cn } from "@/lib/cn";

/** In-page navigation for long pages. Links are anchors on the current (live) page. */
export function OnThisPage({ items, className }: { items: readonly { id: string; label: string }[]; className?: string }) {
  return (
    <nav aria-label="On this page" className={cn("rounded-[var(--radius-panel)] bg-sand p-5 md:p-7", className)}>
      <p className="kicker">On this page</p>
      <ol className="mt-4 grid gap-1 sm:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2">
        {items.map((item, index) => (
          <li key={item.id}>
            <a
              href={`#${item.id}`}
              className="group flex items-center gap-3 rounded-lg px-3 py-2.5 transition-colors hover:bg-white"
            >
              <span aria-hidden="true" className="font-mono type-small text-muted tabular-nums">
                {String(index + 1).padStart(2, "0")}
              </span>
              <span className="flex-1 text-ink">{item.label}</span>
              <ArrowDown
                aria-hidden="true"
                className="size-4 text-line-strong transition-[color,transform] group-hover:translate-y-0.5 group-hover:text-ink"
              />
            </a>
          </li>
        ))}
      </ol>
    </nav>
  );
}
