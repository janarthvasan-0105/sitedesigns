import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import type { Integration, Tint } from "@/content/types";
import { cn } from "@/lib/cn";
import { Copy } from "./Copy";
import { tintStyles } from "./Icon";

/**
 * Placeholder partner logo: a neutral monogram tile. Swap for approved partner
 * logo assets when permission is granted.
 */
export function IntegrationLogo({
  monogram,
  tint,
  size = "md",
  className,
}: {
  monogram: string;
  tint: Tint;
  size?: "sm" | "md" | "lg";
  className?: string;
}) {
  const box = { sm: "size-8 rounded-lg text-[11px]", md: "size-11 rounded-xl text-sm", lg: "size-16 rounded-2xl text-lg" }[size];
  const t = tintStyles[tint];
  return (
    <span
      aria-hidden="true"
      className={cn("inline-flex shrink-0 items-center justify-center font-display font-bold tracking-tight ring-1 ring-ink/5", box, t.bg, t.fg, className)}
    >
      {monogram}
    </span>
  );
}

export function IntegrationCard({ integration, categoryNames }: { integration: Integration; categoryNames?: string[] }) {
  return (
    <Link
      href={integration.path}
      className="group flex h-full flex-col rounded-[var(--radius-card)] border border-line bg-white p-5 text-ink shadow-card transition-[border-color,box-shadow,transform] duration-200 hover:-translate-y-0.5 hover:border-line-strong hover:shadow-pop"
    >
      <div className="flex items-start justify-between">
        <IntegrationLogo monogram={integration.monogram} tint={integration.tint} />
        <ArrowUpRight aria-hidden="true" className="size-5 text-line-strong transition-[color,transform] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-ink" />
      </div>
      <h3 className="mt-4 font-semibold">{integration.name}</h3>
      <p className="mt-1.5 flex-1 text-sm leading-relaxed text-muted">
        <Copy>{integration.tagline}</Copy>
      </p>
      {categoryNames && categoryNames.length > 0 && (
        <p className="mt-4 flex flex-wrap gap-1.5">
          {categoryNames.map((name) => (
            <span key={name} className="rounded-full bg-sand px-2.5 py-1 text-xs font-medium text-ink-2">
              {name}
            </span>
          ))}
        </p>
      )}
    </Link>
  );
}
