import { notFound } from "next/navigation";
import { ContentPageTemplate } from "@/components/templates/ContentPageTemplate";
import { findCompanyPage } from "@/content/company";
import { getEntry, isLive, paramsUnder } from "@/content/registry";
import { pageMetadata } from "@/lib/metadata";

/**
 * The slug decides which template renders (or a 404), so there is no shared shell
 * to prefetch across links: opt out of instant-navigation validation. Pages are
 * still prerendered from generateStaticParams.
 */
export const instant = false;

export function generateStaticParams() {
  return paramsUnder("/company/", ["company"]).map((segments) => ({ slug: segments[0] }));
}

export async function generateMetadata({ params }: PageProps<"/company/[slug]">) {
  const { slug } = await params;
  const path = `/company/${slug}/`;
  return getEntry(path) ? pageMetadata(path) : {};
}

/** Company pages (Template G). */
export default async function CompanyContentPage({ params }: PageProps<"/company/[slug]">) {
  const { slug } = await params;
  const page = findCompanyPage(slug);
  if (!page || !isLive(page.path)) notFound();

  return <ContentPageTemplate page={page} variant="company" />;
}
