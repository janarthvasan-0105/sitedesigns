import Link from "next/link";
import type { ReactNode } from "react";
import { ArrowUpRight } from "lucide-react";
import type { PlatformCategory } from "@/content/types";
import { Copy } from "@/components/ui/Copy";
import { TintIcon } from "@/components/ui/Icon";

/** A live platform category with the feature links the template picked for it. */
export type ShowcaseCategory = Pick<PlatformCategory, "id" | "name" | "tagline" | "summary" | "path" | "icon" | "tint" | "mock"> & {
  /** Live feature links (four to six). */
  features: readonly { name: string; path: string }[];
};

/**
 * Platform capability overview (Template A, section 5): a soft inset panel
 * with the section heading and one card per live platform category, each
 * linking to the category and four to six of its features.
 */
export function PlatformShowcase({ categories, heading }: { categories: readonly ShowcaseCategory[]; heading: ReactNode }) {
  return (
    <div className="rounded-2xl bg-sand px-4 py-12 sm:px-8 md:py-16 lg:px-14 lg:py-20">
      {heading}
      <ul className="mt-12 grid gap-3 sm:grid-cols-2 lg:mt-14 lg:grid-cols-3">
        {categories.map((category) => (
          <li key={category.id} className="flex flex-col rounded-xl bg-white p-6 ring-1 ring-ink/5 md:p-7">
            <div className="flex items-start justify-between gap-4">
              <TintIcon name={category.icon} tint={category.tint} />
              <Link
                href={category.path}
                aria-label={`Explore ${category.name}`}
                className="flex size-9 items-center justify-center rounded-lg text-ink-2 ring-1 ring-line ring-inset transition-colors hover:bg-ink hover:text-white hover:ring-ink"
              >
                <ArrowUpRight aria-hidden="true" className="size-4" />
              </Link>
            </div>
            <h3 className="mt-6 type-display-5">
              <Link href={category.path} className="hover:underline hover:decoration-1 hover:underline-offset-4">
                {category.name}
              </Link>
            </h3>
            <p className="mt-2 flex-1 type-body text-ink-2">
              <Copy>{category.tagline}</Copy>
            </p>
            {category.features.length > 0 && (
              <ul className="mt-6 flex flex-wrap gap-1.5" aria-label={`${category.name} features`}>
                {category.features.map((feature) => (
                  <li key={feature.path}>
                    <Link
                      href={feature.path}
                      className="inline-flex rounded-md bg-sand-2/70 px-2.5 py-1 type-xs text-ink-2 transition-colors hover:bg-ink hover:text-white"
                    >
                      {feature.name}
                    </Link>
                  </li>
                ))}
              </ul>
            )}
          </li>
        ))}
      </ul>
    </div>
  );
}
