import type { MetadataRoute } from "next";
import { liveEntries } from "@/content/registry";
import { site } from "@/content/site";

/**
 * /sitemap.xml: every live registry page as an absolute URL. Planned pages are
 * never listed (handoff rule 10) and /internal/ pages are not in the registry.
 *
 * No `lastModified`: the registry has no real modification dates, and calling
 * `new Date()` would stop the sitemap from being prerendered under Cache Components.
 */
export default function sitemap(): MetadataRoute.Sitemap {
  return liveEntries().map((entry) => ({
    url: `${site.url}${entry.path}`,
  }));
}
