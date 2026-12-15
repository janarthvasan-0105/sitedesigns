"use client";

import Link from "next/link";
import { useCallback, useEffect, useRef, useState } from "react";
import { ChevronDown, Menu } from "lucide-react";
import type { IntegrationsMenu, NavLink } from "@/content/navigation";
import { ButtonLink } from "@/components/ui/Button";
import { cn } from "@/lib/cn";
import { Logo } from "./Logo";
import { IntegrationsMegaMenu, TabbedMegaMenu, type TabbedMenu } from "./MegaMenus";
import { MobileNav } from "./MobileNav";

export type HeaderNav = {
  platform: TabbedMenu & { id: string; label: string };
  solutions: TabbedMenu & { id: string; label: string };
  integrations: IntegrationsMenu;
  pricing: NavLink;
  login: NavLink;
  cta: NavLink;
};

type MenuId = "platform" | "solutions" | "integrations";

const OPEN_DELAY = 90;
const megaPanel = "animate-menu-in mx-auto mt-2 max-w-[1240px] overflow-hidden rounded-2xl bg-white shadow-pop ring-1 ring-ink/5";
const CLOSE_DELAY = 160;

/**
 * Global header (handoff section 2).
 * - Sticky, with a border and shadow once the page scrolls.
 * - Platform, Solutions and Integrations open mega-menus on hover (mouse),
 *   click, or keyboard; Escape closes and returns focus to the trigger.
 * - Below the lg breakpoint, navigation collapses into a full-screen menu.
 */
export function HeaderClient({ nav }: { nav: HeaderNav }) {
  const [open, setOpen] = useState<MenuId | null>(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const headerRef = useRef<HTMLElement>(null);
  const triggers = useRef<Partial<Record<MenuId, HTMLButtonElement | null>>>({});
  const timer = useRef<number | undefined>(undefined);

  const closeMobile = useCallback(() => setMobileOpen(false), []);
  const clearTimer = () => window.clearTimeout(timer.current);
  const close = () => {
    clearTimer();
    setOpen(null);
  };

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!open) return;
    const onPointerDown = (event: PointerEvent) => {
      if (!headerRef.current?.contains(event.target as Node)) setOpen(null);
    };
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return;
      setOpen(null);
      triggers.current[open]?.focus();
    };
    document.addEventListener("pointerdown", onPointerDown);
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("pointerdown", onPointerDown);
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [open]);

  useEffect(() => () => window.clearTimeout(timer.current), []);

  const menus: { id: MenuId; label: string }[] = [
    { id: "platform", label: nav.platform.label },
    { id: "solutions", label: nav.solutions.label },
    { id: "integrations", label: nav.integrations.label },
  ];

  return (
    <>
      <header
        ref={headerRef}
        onPointerEnter={clearTimer}
        onPointerLeave={(e) => {
          if (e.pointerType !== "mouse") return;
          clearTimer();
          timer.current = window.setTimeout(() => setOpen(null), CLOSE_DELAY);
        }}
        onBlur={(e) => {
          if (!e.currentTarget.contains(e.relatedTarget as Node | null)) setOpen(null);
        }}
        className={cn(
          "sticky top-0 z-50 bg-canvas transition-shadow duration-200",
          scrolled && !open && "shadow-[0_10px_24px_-22px_rgb(18_18_18/0.6)]",
        )}
      >
        <div className="flex h-16 items-center gap-6 px-4 sm:px-5 lg:h-[72px] lg:px-6">
          <Logo onClick={close} />

          <nav aria-label="Main" className="hidden flex-1 lg:ml-8 lg:block xl:ml-12">
            <ul className="flex items-center gap-1">
              {menus.map((menu) => {
                const expanded = open === menu.id;
                return (
                  <li key={menu.id}>
                    <button
                      ref={(el) => {
                        triggers.current[menu.id] = el;
                      }}
                      type="button"
                      aria-expanded={expanded}
                      aria-controls={`mega-${menu.id}`}
                      onClick={() => {
                        clearTimer();
                        setOpen(expanded ? null : menu.id);
                      }}
                      onPointerEnter={(e) => {
                        if (e.pointerType !== "mouse") return;
                        clearTimer();
                        timer.current = window.setTimeout(() => setOpen(menu.id), open ? 0 : OPEN_DELAY);
                      }}
                      className={cn(
                        "flex h-10 items-center gap-1 rounded-md px-3 type-body text-ink transition-colors",
                        expanded ? "bg-ink/[0.07]" : "hover:bg-ink/[0.05]",
                      )}
                    >
                      {menu.label}
                      <ChevronDown aria-hidden="true" strokeWidth={1.75} className={cn("size-3.5 transition-transform duration-200", expanded && "rotate-180")} />
                    </button>
                  </li>
                );
              })}
              <li>
                <Link
                  href={nav.pricing.href}
                  onClick={close}
                  onPointerEnter={(e) => {
                    if (e.pointerType === "mouse" && open) close();
                  }}
                  className="flex h-10 items-center rounded-md px-3 type-body text-ink transition-colors hover:bg-ink/[0.05]"
                >
                  {nav.pricing.label}
                </Link>
              </li>
            </ul>
          </nav>

          <div className="ml-auto hidden items-center gap-3 lg:flex">
            <Link
              href={nav.login.href}
              onClick={close}
              className="flex h-10 items-center rounded-md px-3 type-small text-ink hover:bg-ink/[0.05]"
            >
              {nav.login.label}
            </Link>
            <ButtonLink href={nav.cta.href} onClick={close} size="sm">
              {nav.cta.label}
            </ButtonLink>
          </div>

          <div className="ml-auto flex items-center gap-2 lg:hidden">
            <ButtonLink href={nav.cta.href} size="sm" className="hidden sm:inline-flex">
              {nav.cta.label}
            </ButtonLink>
            <button
              type="button"
              onClick={() => setMobileOpen(true)}
              aria-expanded={mobileOpen}
              aria-controls="mobile-nav"
              aria-label="Open menu"
              className="flex size-10 items-center justify-center rounded-lg ring-1 ring-ink/25 ring-inset hover:bg-ink/[0.05] hover:ring-ink"
            >
              <Menu aria-hidden="true" className="size-5" />
            </button>
          </div>
        </div>

        {/* Mega-menu panels stay in the DOM (hidden) so aria-controls always resolves. */}
        {/* Panels float as white cards below the header, inset like the content panel. */}
        <div className="absolute inset-x-0 top-full hidden px-6 lg:block">
          <div id="mega-platform" hidden={open !== "platform"} className={megaPanel}>
            <TabbedMegaMenu menu={nav.platform} showDescriptions onNavigate={close} />
          </div>
          <div id="mega-solutions" hidden={open !== "solutions"} className={megaPanel}>
            <TabbedMegaMenu menu={nav.solutions} onNavigate={close} />
          </div>
          <div id="mega-integrations" hidden={open !== "integrations"} className={megaPanel}>
            <IntegrationsMegaMenu menu={nav.integrations} onNavigate={close} />
          </div>
        </div>
      </header>

      {/* Dim the page behind an open mega-menu. */}
      <div
        aria-hidden="true"
        className={cn(
          "pointer-events-none fixed inset-0 z-40 hidden bg-ink/30 transition-opacity duration-200 lg:block",
          open ? "opacity-100" : "opacity-0",
        )}
      />

      <MobileNav nav={nav} open={mobileOpen} onClose={closeMobile} />
    </>
  );
}
