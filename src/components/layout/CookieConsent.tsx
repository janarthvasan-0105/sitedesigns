"use client";

import Link from "next/link";
import { useEffect, useRef, useState, type ReactNode } from "react";
import { Cookie, X } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { useStoredValue } from "@/lib/useStoredValue";

/**
 * Cookie consent banner and preferences dialog.
 *
 * Stored as JSON in localStorage under "cookie-consent". Whenever consent
 * changes, a `cookie-consent-change` event fires on window with the new
 * preferences as `detail`: load analytics/marketing scripts only after
 * the matching category is granted.
 *
 * Reopen the dialog from anywhere with:
 *   window.dispatchEvent(new Event("open-cookie-preferences"))
 */

export type ConsentState = { necessary: true; analytics: boolean; marketing: boolean; updatedAt: string };

const KEY = "cookie-consent";
const OPEN_EVENT = "open-cookie-preferences";

function parse(value: string | null): ConsentState | null {
  if (!value || value === "pending") return null;
  try {
    return JSON.parse(value) as ConsentState;
  } catch {
    return null;
  }
}

export function CookieConsent() {
  // "pending" during prerender so the banner never flashes in server HTML.
  const [raw, setRaw] = useStoredValue(KEY, "pending");
  const consent = parse(raw);
  const dialogRef = useRef<HTMLDialogElement>(null);
  const [analytics, setAnalytics] = useState(false);
  const [marketing, setMarketing] = useState(false);

  const save = (next: { analytics: boolean; marketing: boolean }) => {
    const state: ConsentState = { necessary: true, ...next, updatedAt: new Date().toISOString() };
    setRaw(JSON.stringify(state));
    window.dispatchEvent(new CustomEvent("cookie-consent-change", { detail: state }));
    dialogRef.current?.close();
  };

  useEffect(() => {
    const open = () => {
      const current = parse(window.localStorage.getItem(KEY));
      setAnalytics(current?.analytics ?? false);
      setMarketing(current?.marketing ?? false);
      dialogRef.current?.showModal();
    };
    window.addEventListener(OPEN_EVENT, open);
    return () => window.removeEventListener(OPEN_EVENT, open);
  }, []);

  const showBanner = raw !== "pending" && consent === null;

  return (
    <>
      {showBanner && (
        <div
          role="region"
          aria-label="Cookie consent"
          className="animate-fade-up fixed inset-x-3 bottom-3 z-[60] max-w-md rounded-[var(--radius-card)] border border-line bg-white p-5 shadow-pop sm:inset-x-auto sm:left-5 sm:bottom-5"
        >
          <div className="flex items-start gap-3">
            <span className="flex size-9 shrink-0 items-center justify-center rounded-xl bg-tint-sand text-tint-sand-fg">
              <Cookie aria-hidden="true" className="size-5" />
            </span>
            <div>
              <p className="font-semibold">We use cookies</p>
              <p className="mt-1 type-small text-muted">
                We use necessary cookies to run this site and, with your permission, analytics and marketing cookies. See our{" "}
                <Link href="/cookie-policy/" className="font-medium text-ink underline underline-offset-2">
                  Cookie Policy
                </Link>
                .
              </p>
            </div>
          </div>
          <div className="mt-4 flex flex-wrap gap-2">
            <Button size="sm" onClick={() => save({ analytics: true, marketing: true })}>
              Accept all
            </Button>
            <Button size="sm" variant="secondary" onClick={() => save({ analytics: false, marketing: false })}>
              Reject non-essential
            </Button>
            <Button size="sm" variant="ghost" onClick={() => window.dispatchEvent(new Event(OPEN_EVENT))}>
              Preferences
            </Button>
          </div>
        </div>
      )}

      <dialog
        ref={dialogRef}
        aria-labelledby="cookie-dialog-title"
        className="m-auto w-[min(32rem,calc(100%-2rem))] rounded-[var(--radius-panel)] bg-white p-0 text-ink shadow-pop backdrop:bg-ink/40 backdrop:backdrop-blur-sm"
      >
        <form
          method="dialog"
          onSubmit={(e) => {
            e.preventDefault();
            save({ analytics, marketing });
          }}
          className="p-6 md:p-8"
        >
          <div className="flex items-start justify-between gap-4">
            <h2 id="cookie-dialog-title" className="type-display-6">
              Cookie preferences
            </h2>
            <button
              type="button"
              onClick={() => dialogRef.current?.close()}
              className="flex size-9 items-center justify-center rounded-full hover:bg-sand"
              aria-label="Close cookie preferences"
            >
              <X aria-hidden="true" className="size-5" />
            </button>
          </div>
          <p className="mt-2 type-small text-muted">Choose which optional cookies you allow. You can change this at any time.</p>

          <div className="mt-6 divide-y divide-line rounded-2xl border border-line">
            <ConsentRow title="Strictly necessary" description="Required for the site to work, such as security and remembering your preferences." checked disabled />
            <ConsentRow
              title="Analytics"
              description="Help us understand how the site is used so we can improve it."
              checked={analytics}
              onChange={setAnalytics}
            />
            <ConsentRow
              title="Marketing"
              description="Used to measure campaigns and show relevant content on other sites."
              checked={marketing}
              onChange={setMarketing}
            />
          </div>

          <div className="mt-6 flex flex-wrap justify-end gap-2">
            <Button type="button" variant="secondary" size="sm" onClick={() => save({ analytics: false, marketing: false })}>
              Reject non-essential
            </Button>
            <Button type="submit" size="sm">
              Save preferences
            </Button>
          </div>
        </form>
      </dialog>
    </>
  );
}

function ConsentRow({
  title,
  description,
  checked,
  disabled,
  onChange,
}: {
  title: string;
  description: string;
  checked: boolean;
  disabled?: boolean;
  onChange?: (value: boolean) => void;
}) {
  const id = `consent-${title.toLowerCase().replace(/\s+/g, "-")}`;
  return (
    <div className="flex items-start justify-between gap-4 p-4">
      <label htmlFor={id} className="cursor-pointer">
        <span className="block font-semibold">{title}</span>
        <span className="mt-0.5 block type-small text-muted">{description}</span>
      </label>
      <input
        id={id}
        type="checkbox"
        role="switch"
        checked={checked}
        disabled={disabled}
        onChange={(e) => onChange?.(e.target.checked)}
        className="peer relative mt-1 h-6 w-11 shrink-0 cursor-pointer appearance-none rounded-full bg-sand-2 transition-colors before:absolute before:top-0.5 before:left-0.5 before:size-5 before:rounded-full before:bg-white before:shadow before:transition-transform checked:bg-ink checked:before:translate-x-5 disabled:cursor-not-allowed disabled:opacity-60"
      />
    </div>
  );
}

/** Footer button that reopens the preferences dialog. */
export function CookiePreferencesButton({ className, children = "Cookie Preferences" }: { className?: string; children?: ReactNode }) {
  return (
    <button type="button" className={className} onClick={() => window.dispatchEvent(new Event(OPEN_EVENT))}>
      {children}
    </button>
  );
}
