import type { MetadataRoute } from "next";
import { site } from "@/content/site";

/** /robots.txt: crawl everything except internal pages, and point to the XML sitemap. */
export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: "*",
      allow: "/",
      disallow: "/internal/",
    },
    sitemap: `${site.url}/sitemap.xml`,
  };
}
