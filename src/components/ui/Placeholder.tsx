import type { ReactNode } from "react";
import { Info, Quote } from "lucide-react";
import { cn } from "@/lib/cn";

/**
 * Clearly marked placeholder for content that must be supplied and approved
 * (metrics, logos, testimonials, screenshots, prices, legal text).
 * Handoff rule 8: never invent claims. These blocks make gaps visible instead.
 */
export function Placeholder({
  label,
  note,
  className,
  dark,
  children,
}: {
  label: string;
  note?: string;
  className?: string;
  dark?: boolean;
  children?: ReactNode;
}) {
  return (
    <div
      className={cn(
        "rounded-[var(--radius-card)] border border-dashed p-6",
        dark ? "border-white/25 bg-white/[0.03] text-white" : "border-line-strong/70 bg-paper",
        className,
      )}
    >
      <p className={cn("flex items-center gap-2 type-small font-medium", dark ? "text-white" : "text-ink")}>
        <Info aria-hidden="true" className={cn("size-4", dark ? "text-brand-300" : "text-brand-600")} />
        {label}
      </p>
      {note && <p className={cn("mt-2 type-small", dark ? "text-white/65" : "text-muted")}>{note}</p>}
      {children}
    </div>
  );
}

/** Small inline badge marking a placeholder. */
export function PlaceholderBadge({ children = "Placeholder", dark }: { children?: ReactNode; dark?: boolean }) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1 rounded-full border border-dashed px-2 py-0.5 font-mono text-[10.5px] tracking-[0.04em] uppercase",
        dark ? "border-white/35 text-white/75" : "border-line-strong text-muted",
      )}
    >
      {children}
    </span>
  );
}

/** Proof-point block: large serif figures. Values stay empty until verified metrics are supplied. */
export function StatPlaceholders({ labels, dark, columns }: { labels: readonly string[]; dark?: boolean; columns?: 2 | 4 }) {
  // Four or more figures sit in one row on large screens unless the caller asks for two columns.
  const wide = (columns ?? (labels.length >= 4 ? 4 : 2)) === 4;
  return (
    <dl className={cn("grid grid-cols-2", wide && "lg:grid-cols-4")}>
      {labels.map((label, index) => (
        <div
          key={`${label}-${index}`}
          className={cn(
            "flex flex-col gap-3 py-6 pr-4 sm:pr-6",
            index % 2 === 1 && "border-l pl-4 sm:pl-6",
            wide && index > 0 && "lg:border-l lg:pl-8",
            dark ? "border-white/15" : "border-line",
          )}
        >
          <dt className={cn("kicker", dark && "text-white/65")}>{label}</dt>
          <dd>
            <span aria-hidden="true" className={cn("block type-stat", dark ? "text-brand-300/60" : "text-brand-700/45")}>
              —
            </span>
            <span className="sr-only">Not yet published</span>
            <span className="mt-4 block">
              <PlaceholderBadge dark={dark}>Verified metric required</PlaceholderBadge>
            </span>
          </dd>
        </div>
      ))}
    </dl>
  );
}

/** Customer logo row. Only approved logo assets may replace these slots. */
export function LogoCloudPlaceholder({ count = 6, label = "Customer logos: approved assets only" }: { count?: number; label?: string }) {
  return (
    <div>
      <p className="kicker kicker-sm text-center">{label}</p>
      <ul className="mt-7 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6" aria-label="Customer logo placeholders">
        {Array.from({ length: count }, (_, i) => (
          <li key={i} className="flex h-14 items-center justify-center rounded-lg bg-paper kicker kicker-sm ring-1 ring-line ring-inset">
            Logo {i + 1}
          </li>
        ))}
      </ul>
    </div>
  );
}

/**
 * Testimonial slot in a column layout: role label, portrait, name and quote.
 * Place several in a grid; columns are separated by vertical rules.
 */
export function TestimonialPlaceholder({ dark, role = "Customer role" }: { dark?: boolean; role?: string }) {
  return (
    <figure
      className={cn(
        "flex h-full flex-col border-t pt-6 first:border-t-0 first:pt-0 md:border-t-0 md:border-l md:pt-0 md:pl-8 md:first:border-l-0 md:first:pl-0",
        dark ? "border-white/15" : "border-line",
      )}
    >
      <p className={cn("kicker", dark && "text-white/65")}>{role}</p>
      <span aria-hidden="true" className={cn("mt-6 flex size-28 items-center justify-center rounded-lg", dark ? "bg-white/10" : "bg-sand-2")}>
        <Quote className={cn("size-7", dark ? "text-brand-300" : "text-ink/25")} />
      </span>
      <figcaption className="mt-6">
        <span className={cn("block type-title", dark ? "text-white/80" : "text-ink")}>Customer name</span>
        <span className={cn("mt-1 block type-small", dark ? "text-white/60" : "text-muted")}>Role, Company</span>
      </figcaption>
      <blockquote className={cn("mt-5 flex-1 type-quote", dark ? "text-white/60" : "text-ink-2")}>
        Approved customer quote goes here. Only publish testimonials with written permission from the customer.
      </blockquote>
      <span className="mt-5">
        <PlaceholderBadge dark={dark}>Approved testimonial required</PlaceholderBadge>
      </span>
    </figure>
  );
}
