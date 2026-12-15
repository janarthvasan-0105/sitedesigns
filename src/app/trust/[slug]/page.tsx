import { notFound } from "next/navigation";
import { ContentPageTemplate } from "@/components/templates/ContentPageTemplate";
import { getEntry, isLive, paramsUnder } from "@/content/registry";
import { findTrustPage } from "@/content/trust";
import { pageMetadata } from "@/lib/metadata";

/**
 * The slug decides which template renders (or a 404), so there is no shared shell
 * to prefetch across links: opt out of instant-navigation validation. Pages are
 * still prerendered from generateStaticParams.
 */
export const instant = false;

export function generateStaticParams() {
  return paramsUnder("/trust/", ["trust"]).map((segments) => ({ slug: segments[0] }));
}

export async function generateMetadata({ params }: PageProps<"/trust/[slug]">) {
  const { slug } = await params;
  const path = `/trust/${slug}/`;
  return getEntry(path) ? pageMetadata(path) : {};
}

/** Trust pages (Template H). Pages switched off by a flag (e.g. GDPR) are planned and 404. */
export default async function TrustContentPage({ params }: PageProps<"/trust/[slug]">) {
  const { slug } = await params;
  const page = findTrustPage(slug);
  if (!page || !isLive(page.path)) notFound();

  return <ContentPageTemplate page={page} variant="trust" />;
}
