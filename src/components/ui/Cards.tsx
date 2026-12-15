import Link from "next/link";
import type { ReactNode } from "react";
import { ArrowUpRight } from "lucide-react";
import type { IconName } from "@/lib/icons";
import type { Tint } from "@/content/types";
import { cn } from "@/lib/cn";
import { Copy } from "./Copy";
import { TintIcon } from "./Icon";

/** Card shell. When `href` is set, the whole card is one link. */
export function Card({
  href,
  className,
  children,
}: {
  href?: string;
  className?: string;
  children: ReactNode;
}) {
  const classes = cn(
    "group relative flex h-full flex-col rounded-[var(--radius-card)] border border-line bg-white p-6 text-ink transition-[border-color,background-color] duration-200",
    href && "hover:border-ink/40",
    className,
  );
  if (href) {
    return (
      <Link href={href} className={classes}>
        {children}
      </Link>
    );
  }
  return <div className={classes}>{children}</div>;
}

/** Feature card: icon, title, description, optional link. */
export function FeatureCard({
  icon,
  tint = "orange",
  title,
  description,
  href,
  meta,
}: {
  icon?: IconName;
  tint?: Tint;
  title: string;
  description: string;
  href?: string;
  meta?: string;
}) {
  return (
    <Card href={href}>
      <div className="flex items-start justify-between gap-4">
        {icon && <TintIcon name={icon} tint={tint} />}
        {href && (
          <ArrowUpRight
            aria-hidden="true"
            className="size-5 text-line-strong transition-[color,transform] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-ink"
          />
        )}
      </div>
      {meta && <p className="kicker mt-5">{meta}</p>}
      <h3 className={cn("type-title font-normal", meta ? "mt-2" : icon ? "mt-6" : "")}>{title}</h3>
      <p className="mt-3 type-body text-ink-2">
        <Copy>{description}</Copy>
      </p>
    </Card>
  );
}

/** Solution card with a tinted top band. */
export function SolutionCard({
  icon,
  tint = "orange",
  title,
  description,
  href,
  eyebrow,
}: {
  icon: IconName;
  tint?: Tint;
  title: string;
  description: string;
  href: string;
  eyebrow?: string;
}) {
  return (
    <Card href={href} className="p-0">
      <div className="flex items-center justify-between rounded-t-[var(--radius-card)] border-b border-line px-6 py-5">
        <TintIcon name={icon} tint={tint} size="sm" />
        {eyebrow && <span className="kicker kicker-sm">{eyebrow}</span>}
      </div>
      <div className="flex flex-1 flex-col p-6">
        <h3 className="type-title font-normal">{title}</h3>
        <p className="mt-3 flex-1 type-body text-ink-2">
          <Copy>{description}</Copy>
        </p>
        <span className="mt-5 inline-flex items-center gap-1 type-small font-medium underline decoration-ink/25 underline-offset-4 group-hover:decoration-ink">
          Learn more
          <ArrowUpRight aria-hidden="true" className="size-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
        </span>
      </div>
    </Card>
  );
}

/** Compact link row used in directories and related-links lists. */
export function LinkRow({ href, title, description }: { href: string; title: string; description?: string }) {
  return (
    <Link
      href={href}
      className="group flex items-start justify-between gap-4 rounded-xl border border-line bg-white px-5 py-4 text-ink transition-colors hover:border-ink/40"
    >
      <span>
        <span className="block type-body font-medium">{title}</span>
        {description && (
          <span className="mt-1 block type-small text-muted">
            <Copy>{description}</Copy>
          </span>
        )}
      </span>
      <ArrowUpRight aria-hidden="true" className="mt-0.5 size-4 shrink-0 text-muted transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-ink" />
    </Link>
  );
}
