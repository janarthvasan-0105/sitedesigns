import Link from "next/link";
import { site } from "@/content/site";
import { cn } from "@/lib/cn";

/** Four overlapping petals (a quatrefoil) with an open centre, drawn in a 32-unit box. */
function Petals({ inset, fill }: { inset: number; fill: string }) {
  const r = (16 - inset) / 2 + 0.6;
  const near = inset + r - 0.6;
  const far = 32 - near;
  return (
    <g fill={fill}>
      <circle cx={near} cy={near} r={r} />
      <circle cx={far} cy={near} r={r} />
      <circle cx={near} cy={far} r={r} />
      <circle cx={far} cy={far} r={r} />
    </g>
  );
}

/**
 * Placeholder logo: an original quatrefoil mark plus the brand name as a
 * wordmark. Replace with the approved brand logo.
 *
 * - "badge": the mark on a yellow-lime tile, for the header.
 * - "glyph": the bare mark in the current text colour, for large display.
 */
export function LogoMark({ variant = "badge", className }: { variant?: "badge" | "glyph"; className?: string }) {
  if (variant === "glyph") {
    return (
      <svg viewBox="0 0 32 32" aria-hidden="true" className={cn("size-8", className)}>
        <mask id="logo-glyph-centre">
          <rect width="32" height="32" fill="#fff" />
          <circle cx="16" cy="16" r="2.6" fill="#000" />
        </mask>
        <g mask="url(#logo-glyph-centre)">
          <Petals inset={1} fill="currentColor" />
        </g>
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 32 32" aria-hidden="true" className={cn("size-7", className)}>
      <rect width="32" height="32" rx="8" fill="#ebf212" />
      <Petals inset={6.5} fill="#121212" />
      <circle cx="16" cy="16" r="1.7" fill="#ebf212" />
    </svg>
  );
}

export function Logo({ dark, className, onClick }: { dark?: boolean; className?: string; onClick?: () => void }) {
  return (
    <Link
      href="/"
      onClick={onClick}
      className={cn("inline-flex items-center gap-2 rounded-lg", className)}
      aria-label={`${site.name} home`}
    >
      <LogoMark />
      <span className={cn("text-[21px] leading-none font-medium tracking-[-0.03em]", dark ? "text-white" : "text-ink")}>{site.name}</span>
    </Link>
  );
}
