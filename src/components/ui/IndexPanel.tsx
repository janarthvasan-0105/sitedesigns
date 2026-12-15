import Link from "next/link";
import { ArrowDown, ArrowUpRight } from "lucide-react";
import type { Tint } from "@/content/types";
import type { IconName } from "@/lib/icons";
import { cn } from "@/lib/cn";
import { TintIcon } from "./Icon";

export type IndexPanelItem = {
  href: string;
  name: string;
  meta?: string;
  icon: IconName;
  tint: Tint;
  /** Marks the page the visitor is on (sibling navigation). */
  current?: boolean;
};

/**
 * Dark index card used as a hero aside: jump links to sections further down
 * the page (`#id` hrefs), or links between sibling directory pages. The visible
 * title names the navigation landmark.
 */
export function IndexPanel({
  id,
  title,
  items,
  className,
}: {
  /** Id of the visible title, used as the landmark's accessible name. Must be unique on the page. */
  id: string;
  title: string;
  items: readonly IndexPanelItem[];
  className?: string;
}) {
  return (
    <nav
      aria-labelledby={id}
      className={cn("on-dark relative overflow-hidden rounded-[var(--radius-panel)] bg-ink p-5 text-white sm:p-7", className)}
    >
      <p id={id} className="kicker relative text-brand-300">
        {title}
      </p>
      <ul className="relative mt-5 grid gap-2.5 sm:grid-cols-2">
        {items.map((item) => {
          const anchor = item.href.startsWith("#");
          const Arrow = anchor ? ArrowDown : ArrowUpRight;
          return (
            <li key={item.href}>
              <Link
                href={item.href}
                aria-current={item.current ? "page" : undefined}
                className={cn(
                  "group flex h-full items-center gap-3 rounded-xl p-3 ring-1 transition-[background-color,box-shadow] duration-200",
                  item.current ? "bg-white text-ink ring-white" : "bg-ink-soft ring-white/10 hover:bg-white/[0.06] hover:ring-white/30",
                )}
              >
                <TintIcon name={item.icon} tint={item.tint} />
                <span className="min-w-0 flex-1">
                  <span className="block leading-snug font-semibold">{item.name}</span>
                  {item.meta && (
                    <span className={cn("mt-0.5 block type-small", item.current ? "text-muted" : "text-white/60")}>{item.meta}</span>
                  )}
                </span>
                <Arrow
                  aria-hidden="true"
                  className={cn(
                    "size-4 shrink-0 transition-[color,transform] duration-200",
                    item.current ? "text-ink" : "text-white/40 group-hover:text-brand-300",
                    anchor ? "group-hover:translate-y-0.5" : "group-hover:translate-x-0.5 group-hover:-translate-y-0.5",
                  )}
                />
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
