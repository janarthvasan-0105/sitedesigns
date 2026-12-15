import type { Metadata } from "next";
import { requireEntry } from "@/content/registry";
import { site } from "@/content/site";

/**
 * Metadata for a registry page: unique title, description, canonical URL and
 * Open Graph tags (handoff rule 4). The root layout appends "| Brandname" to titles.
 */
export function pageMetadata(path: string, overrides: Partial<Metadata> = {}): Metadata {
  const entry = requireEntry(path);
  const isHome = path === "/";
  return {
    title: isHome ? { absolute: entry.title } : entry.title,
    description: entry.description,
    alternates: { canonical: path },
    openGraph: {
      type: "website",
      siteName: site.name,
      title: isHome ? entry.title : `${entry.title} | ${site.name}`,
      description: entry.description,
      url: path,
    },
    robots: entry.status === "live" ? undefined : { index: false, follow: false },
    ...overrides,
  };
}
