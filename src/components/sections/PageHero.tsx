import type { ReactNode } from "react";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { Copy } from "@/components/ui/Copy";
import { Eyebrow } from "@/components/ui/Section";
import { cn } from "@/lib/cn";

/**
 * Standard hero for inner pages: breadcrumb, mono eyebrow, serif H1, lead,
 * actions and an optional visual on the right. Every page has exactly one H1,
 * rendered here.
 *
 * When `title` combines a name label and a headline, put {" "} between them so
 * the heading's text (SEO, screen readers) reads as two words.
 */
export function PageHero({
  path,
  eyebrow,
  title,
  lead,
  actions,
  aside,
  children,
  className,
}: {
  /** Registry path, used for breadcrumbs. */
  path: string;
  eyebrow?: ReactNode;
  title: ReactNode;
  lead?: ReactNode;
  actions?: ReactNode;
  /** Visual shown beside the copy on large screens (e.g. ProductFrame). */
  aside?: ReactNode;
  /** Extra content under the actions (e.g. a search box). */
  children?: ReactNode;
  className?: string;
}) {
  return (
    <section className={cn("relative bg-white pt-6 pb-16 md:pt-8 md:pb-24", className)}>
      <div className="container-page relative">
        <Breadcrumbs path={path} />
        <div className={cn("mt-10 md:mt-16", aside && "grid items-center gap-12 lg:grid-cols-[1fr_1.1fr] lg:gap-16")}>
          <div className={cn("min-w-0", !aside && "max-w-4xl")}>
            {eyebrow && <div className="mb-6">{typeof eyebrow === "string" ? <Eyebrow>{eyebrow}</Eyebrow> : eyebrow}</div>}
            <h1 className="type-display-1">{title}</h1>
            {lead && (
              <p className="mt-6 max-w-2xl type-intro text-pretty text-ink-2">
                <Copy>{lead}</Copy>
              </p>
            )}
            {actions && <div className="mt-9 flex flex-wrap gap-3">{actions}</div>}
            {children}
          </div>
          {aside && <div className="relative min-w-0">{aside}</div>}
        </div>
      </div>
    </section>
  );
}
