"use client";

import Link from "next/link";
import { useEffect, useRef, type ReactNode } from "react";
import { ChevronDown, X } from "lucide-react";
import { ButtonLink } from "@/components/ui/Button";
import { Icon, TintIcon } from "@/components/ui/Icon";
import { IntegrationLogo } from "@/components/ui/IntegrationTile";
import { cn } from "@/lib/cn";
import type { HeaderNav } from "./HeaderClient";
import { Logo } from "./Logo";
import type { TabbedMenu } from "./MegaMenus";

/**
 * Mobile navigation: a full-screen modal with accordion groups for Platform,
 * Solutions and Integrations (handoff section 2). Escape closes it, focus is
 * trapped while open and returns to the menu button on close.
 */
export function MobileNav({ nav, open, onClose }: { nav: HeaderNav; open: boolean; onClose: () => void }) {
  const panelRef = useRef<HTMLDivElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;
    const previouslyFocused = document.activeElement as HTMLElement | null;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeRef.current?.focus();

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        onClose();
        return;
      }
      if (event.key !== "Tab" || !panelRef.current) return;
      const focusable = panelRef.current.querySelectorAll<HTMLElement>(
        'a[href], button:not([disabled]), summary, [tabindex]:not([tabindex="-1"])',
      );
      const visible = Array.from(focusable).filter((el) => el.offsetParent !== null);
      const first = visible[0];
      const last = visible[visible.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last?.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first?.focus();
      }
    };

    const onResize = () => {
      if (window.matchMedia("(min-width: 64rem)").matches) onClose();
    };

    document.addEventListener("keydown", onKeyDown);
    window.addEventListener("resize", onResize);
    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener("keydown", onKeyDown);
      window.removeEventListener("resize", onResize);
      // Return focus to whatever opened the menu; fall back to the menu button
      // (e.g. Safari does not focus buttons on click, leaving <body> focused).
      const trigger = document.querySelector<HTMLElement>('[aria-controls="mobile-nav"]');
      const target = previouslyFocused && previouslyFocused !== document.body ? previouslyFocused : trigger;
      target?.focus();
    };
  }, [open, onClose]);

  return (
    <div
      id="mobile-nav"
      ref={panelRef}
      role="dialog"
      aria-modal="true"
      aria-label="Site menu"
      hidden={!open}
      className="fixed inset-0 z-[70] flex flex-col bg-white lg:hidden"
    >
      <div className="flex h-16 shrink-0 items-center justify-between border-b border-line px-4 sm:px-5">
        <Logo onClick={onClose} />
        <button
          ref={closeRef}
          type="button"
          onClick={onClose}
          aria-label="Close menu"
          className="flex size-10 items-center justify-center rounded-lg ring-1 ring-ink/25 ring-inset hover:bg-ink/[0.05] hover:ring-ink"
        >
          <X aria-hidden="true" className="size-5" />
        </button>
      </div>

      <nav aria-label="Mobile" className="flex-1 overflow-y-auto">
        <ul className="container-page divide-y divide-line py-2">
          <li>
            <Accordion label={nav.platform.label}>
              <TabbedGroups menu={nav.platform} onNavigate={onClose} />
            </Accordion>
          </li>
          <li>
            <Accordion label={nav.solutions.label}>
              <TabbedGroups menu={nav.solutions} onNavigate={onClose} />
            </Accordion>
          </li>
          <li>
            <Accordion label={nav.integrations.label}>
              <div className="space-y-6 pb-4">
                <div>
                  <p className="kicker kicker-sm px-1">Popular Integrations</p>
                  <ul className="mt-2 grid grid-cols-2 gap-2">
                    {nav.integrations.popular.map((item) => (
                      <li key={item.href}>
                        <Link href={item.href} onClick={onClose} className="flex items-center gap-2.5 rounded-lg bg-sand p-2.5 type-small">
                          <IntegrationLogo monogram={item.monogram} tint={item.tint} size="sm" />
                          {item.label}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
                <LinkList title="Browse by Category" links={nav.integrations.categories} onNavigate={onClose} />
                <LinkList
                  title={nav.integrations.developerHeading.label}
                  titleHref={nav.integrations.developerHeading.href}
                  links={nav.integrations.developer}
                  onNavigate={onClose}
                />
                <Link href={nav.integrations.footerLink.href} onClick={onClose} className="block px-1 font-medium underline decoration-ink/30 underline-offset-4">
                  {nav.integrations.footerLink.label}
                </Link>
              </div>
            </Accordion>
          </li>
          <li>
            <Link href={nav.pricing.href} onClick={onClose} className="flex py-5 font-display text-[1.375rem]">
              {nav.pricing.label}
            </Link>
          </li>
        </ul>
      </nav>

      <div className="grid shrink-0 grid-cols-2 gap-3 border-t border-line bg-white px-4 py-4 sm:px-5">
        <ButtonLink href={nav.login.href} variant="secondary" onClick={onClose}>
          {nav.login.label}
        </ButtonLink>
        <ButtonLink href={nav.cta.href} onClick={onClose}>
          {nav.cta.label}
        </ButtonLink>
      </div>
    </div>
  );
}

function Accordion({ label, children }: { label: string; children: ReactNode }) {
  return (
    <details className="group">
      <summary className="flex items-center justify-between py-5 font-display text-[1.375rem]">
        {label}
        <ChevronDown aria-hidden="true" strokeWidth={1.75} className="size-5 transition-transform duration-200 group-open:rotate-180" />
      </summary>
      {children}
    </details>
  );
}

function TabbedGroups({ menu, onNavigate }: { menu: TabbedMenu; onNavigate: () => void }) {
  return (
    <div className="space-y-2 pb-4">
      {menu.groups.map((group) => (
        <details key={group.id} className="group/sub rounded-xl bg-sand">
          <summary className="flex items-center gap-3 p-3 type-body">
            {group.icon && <TintIcon name={group.icon} tint={group.tint} size="sm" />}
            <span className="flex-1">{group.label}</span>
            <ChevronDown aria-hidden="true" className="size-4 transition-transform duration-200 group-open/sub:rotate-180" />
          </summary>
          <ul className="border-t border-ink/10 p-2">
            {group.href && (
              <li>
                <Link href={group.href} onClick={onNavigate} className="block rounded-lg px-3 py-2.5 type-body font-medium text-ink underline decoration-ink/30 underline-offset-4">
                  {group.overviewLabel ?? "Overview"}
                </Link>
              </li>
            )}
            {group.links.map((link) => (
              <li key={link.href}>
                <Link href={link.href} onClick={onNavigate} className="block rounded-lg px-3 py-2.5 type-body text-ink-2 hover:bg-white">
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </details>
      ))}
      <Link href={menu.footerLink.href} onClick={onNavigate} className="block px-1 pt-2 font-semibold underline underline-offset-4">
        {menu.footerLink.label}
      </Link>
    </div>
  );
}

function LinkList({
  title,
  titleHref,
  links,
  onNavigate,
}: {
  title: string;
  titleHref?: string;
  links: { label: string; href: string; icon?: Parameters<typeof Icon>[0]["name"] }[];
  onNavigate: () => void;
}) {
  return (
    <div>
      {titleHref ? (
        <Link href={titleHref} onClick={onNavigate} className="kicker kicker-sm px-1 underline-offset-4 hover:underline">
          {title}
        </Link>
      ) : (
        <p className="kicker kicker-sm px-1">{title}</p>
      )}
      <ul className="mt-2 rounded-xl bg-sand p-2">
        {links.map((link) => (
          <li key={link.href}>
            <Link href={link.href} onClick={onNavigate} className={cn("flex items-center gap-3 rounded-lg px-3 py-2.5 type-body text-ink-2 hover:bg-white")}>
              {link.icon && <Icon name={link.icon} className="size-4 text-muted" />}
              {link.label}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
