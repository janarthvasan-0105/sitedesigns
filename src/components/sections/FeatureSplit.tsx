import Link from "next/link";
import type { ReactNode } from "react";
import type { IconName } from "@/lib/icons";
import { Copy } from "@/components/ui/Copy";
import { Icon } from "@/components/ui/Icon";
import { Eyebrow } from "@/components/ui/Section";
import { cn } from "@/lib/cn";

export type FeatureSplitItem = {
  icon?: IconName;
  /** Bold lead-in; a link when `href` is set. */
  label: string;
  href?: string;
  /** Text that follows the label. */
  text?: string;
};

/**
 * Alternating split row: headline and copy on one side, a visual (usually a
 * ProductFrame) on the other, with a short linked list and an outline action
 * anchored to the bottom of the text column.
 */
export function FeatureSplit({
  id,
  eyebrow,
  title,
  description,
  visual,
  items = [],
  action,
  reverse,
  as: Heading = "h3",
}: {
  /** Id for the heading (use it as the article's accessible name). */
  id: string;
  eyebrow?: string;
  title: ReactNode;
  description?: ReactNode;
  visual: ReactNode;
  items?: readonly FeatureSplitItem[];
  action?: { label: string; href: string };
  /** Put the visual on the right instead of the left. */
  reverse?: boolean;
  as?: "h2" | "h3";
}) {
  return (
    <article aria-labelledby={id} className="grid items-stretch gap-10 lg:grid-cols-2 lg:gap-20">
      <div className={cn("min-w-0", reverse && "lg:order-2")}>{visual}</div>
      <div className={cn("flex min-w-0 flex-col justify-between gap-10 lg:py-6", reverse && "lg:order-1")}>
        <div>
          {eyebrow && <Eyebrow className="mb-5">{eyebrow}</Eyebrow>}
          <Heading id={id} className="type-display-5">
            {title}
          </Heading>
          {description && (
            <p className="mt-6 max-w-lg type-body text-pretty text-ink-2">
              <Copy>{description}</Copy>
            </p>
          )}
        </div>
        {(items.length > 0 || action) && (
          <div>
            {items.length > 0 && (
              <ul className="space-y-3">
                {items.map((item) => (
                  <li key={item.href ?? item.label} className="flex items-start gap-3 type-body text-ink-2">
                    {item.icon && <Icon name={item.icon} strokeWidth={1.5} className="mt-px size-[18px] shrink-0 text-ink" />}
                    <span>
                      {item.href ? (
                        <Link href={item.href} className="font-bold text-ink-2 underline decoration-ink/30 underline-offset-4 hover:decoration-ink">
                          {item.label}
                        </Link>
                      ) : (
                        <strong className="font-bold text-ink-2">{item.label}</strong>
                      )}
                      {item.text && (
                        <>
                          {" "}
                          <Copy>{item.text}</Copy>
                        </>
                      )}
                    </span>
                  </li>
                ))}
              </ul>
            )}
            {action && (
              // Not a fixed-height button: long labels must be able to wrap at 375px.
              <Link
                href={action.href}
                className="mt-8 inline-flex min-h-12 items-center rounded-lg px-5 py-2.5 type-body text-ink ring-1 ring-ink ring-inset transition-colors hover:bg-ink/[0.04]"
              >
                {action.label}
              </Link>
            )}
          </div>
        )}
      </div>
    </article>
  );
}
