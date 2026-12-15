import { SitemapTemplate } from "@/components/templates/SitemapTemplate";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata("/sitemap/");

/**
 * HTML sitemap (/sitemap/). It coexists with app/sitemap.ts, which Next.js
 * serves at /sitemap.xml: a metadata sitemap without generateSitemaps maps to
 * the route "/sitemap.xml", so it never collides with this page at "/sitemap".
 */
export default function SitemapPage() {
  return <SitemapTemplate />;
}
