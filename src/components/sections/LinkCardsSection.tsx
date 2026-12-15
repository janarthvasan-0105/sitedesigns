import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { isLive } from "@/content/registry";
import type { IconName } from "@/lib/icons";
import { cn } from "@/lib/cn";
import { Copy } from "@/components/ui/Copy";
import { Icon } from "@/components/ui/Icon";
import { Section, SectionHeading } from "@/components/ui/Section";

export type RouteLink = {
  title: string;
  description: string;
  href: string;
  icon: IconName;
};

/** Keeps internal links that point at live pages (or anchors on them) and every external link. */
export function liveRoutes<T extends { href: string }>(items: readonly T[]): T[] {
  return items.filter((item) => /^https?:\/\//.test(item.href) || isLive(item.href));
}

/** Large-screen column count for a card grid, as static class names Tailwind can see. */
export function gridColumns(count: number) {
  if (count >= 4) return "lg:grid-cols-4";
  if (count === 3) return "lg:grid-cols-3";
  return "lg:grid-cols-2";
}

/**
 * Ink section of link cards ("Looking for something else?", "Still need help?").
 * Links to non-live pages are dropped; the section disappears if none remain.
 */
export function LinkCardsSection({
  id,
  eyebrow,
  title,
  description,
  items,
}: {
  id: string;
  eyebrow: string;
  title: string;
  description?: string;
  items: readonly RouteLink[];
}) {
  const links = liveRoutes(items);
  if (links.length === 0) return null;
  return (
    <Section tone="ink" labelledBy={id}>
      <SectionHeading id={id} dark eyebrow={eyebrow} title={title} description={description} />
      <ul className={cn("mt-12 grid gap-4 sm:grid-cols-2", gridColumns(links.length))}>
        {links.map((link) => (
          <li key={link.href}>
            <Link
              href={link.href}
              className="group flex h-full flex-col rounded-[var(--radius-card)] bg-ink-soft p-6 ring-1 ring-white/10 transition-[box-shadow,transform] duration-200 hover:-translate-y-0.5 hover:ring-white/30"
            >
              <span className="flex items-start justify-between gap-4">
                <span className="flex size-10 items-center justify-center rounded-xl bg-white/10 text-brand-300">
                  <Icon name={link.icon} />
                </span>
                <ArrowUpRight
                  aria-hidden="true"
                  className="size-5 text-white/40 transition-[color,transform] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-white"
                />
              </span>
              <h3 className="mt-5 type-title text-white">{link.title}</h3>
              <p className="mt-2 type-body text-white/65">
                <Copy dark>{link.description}</Copy>
              </p>
            </Link>
          </li>
        ))}
      </ul>
    </Section>
  );
}
