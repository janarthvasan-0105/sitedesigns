import Link from "next/link";
import { ChevronRight } from "lucide-react";
import { breadcrumbTrail } from "@/content/registry";
import { site } from "@/content/site";
import { cn } from "@/lib/cn";

/** Breadcrumb navigation built from the registry, with BreadcrumbList structured data. */
export function Breadcrumbs({ path, className, dark }: { path: string; className?: string; dark?: boolean }) {
  const trail = breadcrumbTrail(path);
  if (trail.length < 2) return null;

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: trail.map((entry, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: entry.name,
      item: `${site.url}${entry.path}`,
    })),
  };

  return (
    <nav aria-label="Breadcrumb" className={cn("type-small", className)}>
      <ol className="flex flex-wrap items-center gap-1.5">
        {trail.map((entry, index) => {
          const last = index === trail.length - 1;
          return (
            <li key={entry.path} className="flex items-center gap-1.5">
              {last ? (
                <span aria-current="page" className={cn("font-medium", dark ? "text-white" : "text-ink")}>
                  {entry.name}
                </span>
              ) : (
                <>
                  <Link
                    href={entry.path}
                    className={cn("underline-offset-4 hover:underline", dark ? "text-white/60 hover:text-white" : "text-muted hover:text-ink")}
                  >
                    {entry.name}
                  </Link>
                  <ChevronRight aria-hidden="true" className={cn("size-3.5", dark ? "text-white/40" : "text-line-strong")} />
                </>
              )}
            </li>
          );
        })}
      </ol>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
    </nav>
  );
}
