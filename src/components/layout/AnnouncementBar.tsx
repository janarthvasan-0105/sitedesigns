"use client";

import Link from "next/link";
import { ArrowRight, X } from "lucide-react";
import { site } from "@/content/site";
import { useStoredValue } from "@/lib/useStoredValue";

const KEY = `announcement-dismissed:${site.announcement.text}`;

/** Optional, dismissible announcement bar (configured in content/site.ts). */
export function AnnouncementBar() {
  const [dismissed, setDismissed] = useStoredValue(KEY);
  if (!site.announcement.enabled || dismissed === "1") return null;

  return (
    <div className="on-dark relative bg-ink text-white">
      <div className="container-page flex min-h-11 items-center justify-center gap-3 py-2 pr-12 text-center type-small">
        <span className="hidden rounded-full bg-brand-500 px-2 py-0.5 text-[11px] font-bold tracking-wide text-ink uppercase sm:inline">New</span>
        <p className="text-white/85">
          {site.announcement.text}{" "}
          <Link href={site.announcement.href} className="group inline-flex items-center gap-1 font-semibold text-white underline-offset-4 hover:underline">
            {site.announcement.linkLabel}
            <ArrowRight aria-hidden="true" className="size-3.5 transition-transform group-hover:translate-x-0.5" />
          </Link>
        </p>
      </div>
      <button
        type="button"
        onClick={() => setDismissed("1")}
        className="absolute top-1/2 right-3 flex size-8 -translate-y-1/2 items-center justify-center rounded-full text-white/70 hover:bg-white/10 hover:text-white"
        aria-label="Dismiss announcement"
      >
        <X aria-hidden="true" className="size-4" />
      </button>
    </div>
  );
}
