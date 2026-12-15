"use client";

import Link from "next/link";
import { useId, useRef, useState, type KeyboardEvent } from "react";
import { ArrowRight, ChevronRight } from "lucide-react";
import type { IntegrationsMenu, NavGroup } from "@/content/navigation";
import { ArrowLink } from "@/components/ui/Button";
import { Icon, TintIcon } from "@/components/ui/Icon";
import { IntegrationLogo } from "@/components/ui/IntegrationTile";
import { cn } from "@/lib/cn";

export type TabbedMenu = {
  heading: string;
  intro: string;
  footerLink: { label: string; href: string };
  groups: NavGroup[];
};

/** Small muted column heading used across the mega-menus. */
const columnHeading = "type-small text-muted";

/**
 * Platform and Solutions mega-menu: a vertical tab list of categories on the
 * left and the active category's links on the right. Implements the WAI-ARIA
 * tabs pattern (arrow keys move between categories, Tab moves into the links).
 */
export function TabbedMegaMenu({
  menu,
  showDescriptions,
  onNavigate,
}: {
  menu: TabbedMenu;
  showDescriptions?: boolean;
  onNavigate: () => void;
}) {
  const [active, setActive] = useState(0);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);
  const id = useId();
  const group = menu.groups[active];

  const onKeyDown = (event: KeyboardEvent<HTMLButtonElement>, index: number) => {
    const last = menu.groups.length - 1;
    const next =
      event.key === "ArrowDown" ? (index === last ? 0 : index + 1)
      : event.key === "ArrowUp" ? (index === 0 ? last : index - 1)
      : event.key === "Home" ? 0
      : event.key === "End" ? last
      : null;
    if (next === null) return;
    event.preventDefault();
    setActive(next);
    tabs.current[next]?.focus();
  };

  return (
    <div className="grid grid-cols-[270px_1fr] gap-6 p-6 xl:grid-cols-[290px_1fr] xl:p-7">
      <div className="flex flex-col pt-3 pl-3">
        <p className={columnHeading}>{menu.heading}</p>
        <div role="tablist" aria-orientation="vertical" aria-label={`${menu.heading} categories`} className="-ml-3 mt-3 flex flex-col gap-0.5">
          {menu.groups.map((g, index) => {
            const selected = index === active;
            return (
              <button
                key={g.id}
                ref={(el) => {
                  tabs.current[index] = el;
                }}
                type="button"
                role="tab"
                id={`${id}-tab-${index}`}
                aria-selected={selected}
                aria-controls={`${id}-panel`}
                tabIndex={selected ? 0 : -1}
                onClick={() => setActive(index)}
                onPointerEnter={(e) => e.pointerType === "mouse" && setActive(index)}
                onKeyDown={(e) => onKeyDown(e, index)}
                className={cn(
                  "group flex items-center gap-3 rounded-lg px-3 py-2 text-left type-body transition-colors",
                  selected ? "bg-sand text-ink" : "text-ink-2 hover:bg-sand/70 hover:text-ink",
                )}
              >
                {g.icon && <TintIcon name={g.icon} tint={g.tint} size="sm" />}
                <span className="flex-1">{g.label}</span>
                <ChevronRight
                  aria-hidden="true"
                  strokeWidth={1.75}
                  className={cn("size-4 transition-[opacity,transform]", selected ? "opacity-100" : "opacity-0 group-hover:opacity-60")}
                />
              </button>
            );
          })}
        </div>
        <ArrowLink href={menu.footerLink.href} onClick={onNavigate} className="mt-auto pt-6">
          {menu.footerLink.label}
        </ArrowLink>
      </div>

      <div
        role="tabpanel"
        id={`${id}-panel`}
        aria-labelledby={`${id}-tab-${active}`}
        className="animate-fade-up rounded-xl bg-sand p-6"
        key={group.id}
      >
        <div className="flex items-start justify-between gap-6 border-b border-ink/10 pb-5">
          <div>
            {group.href ? (
              <Link href={group.href} onClick={onNavigate} className="font-display text-[1.625rem] leading-tight tracking-[-0.02em] hover:underline hover:decoration-1 hover:underline-offset-4">
                {group.label}
              </Link>
            ) : (
              <p className="font-display text-[1.625rem] leading-tight tracking-[-0.02em]">{group.label}</p>
            )}
            {group.description && <p className="mt-1 type-small text-muted">{group.description}</p>}
          </div>
          {group.href && (
            <Link
              href={group.href}
              onClick={onNavigate}
              className="group inline-flex shrink-0 items-center gap-1.5 rounded-lg px-3.5 py-2 type-small text-ink ring-1 ring-ink ring-inset transition-colors hover:bg-white"
            >
              {group.overviewLabel ?? "Overview"}
              <ArrowRight aria-hidden="true" className="size-3.5 transition-transform group-hover:translate-x-0.5" />
            </Link>
          )}
        </div>
        <ul className="mt-4 grid grid-cols-2 gap-x-4 gap-y-0.5 xl:grid-cols-3">
          {group.links.map((link) => (
            <li key={link.href}>
              <Link href={link.href} onClick={onNavigate} className="flex items-start gap-3 rounded-lg px-3 py-2.5 transition-colors hover:bg-white">
                {!showDescriptions && link.icon && <Icon name={link.icon} className="mt-0.5 size-4 text-muted" />}
                <span>
                  <span className="block type-body text-ink">{link.label}</span>
                  {showDescriptions && link.description && <span className="mt-0.5 line-clamp-1 block type-small text-ink-2/80">{link.description}</span>}
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

/** Integrations mega-menu: popular integrations, categories and developer ecosystem. */
export function IntegrationsMegaMenu({ menu, onNavigate }: { menu: IntegrationsMenu; onNavigate: () => void }) {
  return (
    <div className="grid grid-cols-[1.35fr_1fr_1fr] gap-8 p-8">
      <div>
        <p className={columnHeading}>{menu.heading}</p>
        <p className="mt-1 type-small text-ink-2">{menu.intro}</p>
        <p className={cn(columnHeading, "mt-6")}>Popular Integrations</p>
        <ul className="mt-3 grid grid-cols-2 gap-2">
          {menu.popular.map((item) => (
            <li key={item.href}>
              <Link
                href={item.href}
                onClick={onNavigate}
                className="flex items-center gap-3 rounded-lg bg-sand p-2.5 type-body text-ink transition-colors hover:bg-sand-2"
              >
                <IntegrationLogo monogram={item.monogram} tint={item.tint} size="sm" />
                {item.label}
              </Link>
            </li>
          ))}
        </ul>
      </div>
      <div>
        <p className={columnHeading}>Browse by Category</p>
        <ul className="mt-3 -ml-3 space-y-0.5">
          {menu.categories.map((item) => (
            <li key={item.href}>
              <Link href={item.href} onClick={onNavigate} className="flex items-center gap-3 rounded-lg px-3 py-2 type-body text-ink hover:bg-sand">
                {item.icon && <Icon name={item.icon} className="size-4 text-muted" />}
                {item.label}
              </Link>
            </li>
          ))}
        </ul>
      </div>
      <div className="flex flex-col">
        <Link
          href={menu.developerHeading.href}
          onClick={onNavigate}
          className={cn(columnHeading, "underline-offset-4 hover:text-ink hover:underline")}
        >
          {menu.developerHeading.label}
        </Link>
        <ul className="mt-3 -ml-3 space-y-0.5">
          {menu.developer.map((item) => (
            <li key={item.href}>
              <Link href={item.href} onClick={onNavigate} className="flex items-center gap-3 rounded-lg px-3 py-2 type-body text-ink hover:bg-sand">
                {item.icon && <Icon name={item.icon} className="size-4 text-muted" />}
                {item.label}
              </Link>
            </li>
          ))}
        </ul>
        <Link
          href={menu.footerLink.href}
          onClick={onNavigate}
          className="group bg-mesh mt-auto flex items-center justify-between overflow-hidden rounded-xl p-4 text-ink"
        >
          <span>
            <span className="block font-display text-xl leading-tight">{menu.footerLink.label}</span>
            <span className="mt-0.5 block type-small text-ink/75">Every integration in one directory</span>
          </span>
          <ArrowRight aria-hidden="true" className="size-5 shrink-0 transition-transform group-hover:translate-x-1" />
        </Link>
      </div>
    </div>
  );
}
