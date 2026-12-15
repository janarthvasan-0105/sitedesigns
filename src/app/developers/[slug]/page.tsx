import { notFound } from "next/navigation";
import { DeveloperTemplate } from "@/components/templates/DeveloperTemplate";
import { findDeveloperPage } from "@/content/integrations";
import { getEntry, isLive, paramsUnder } from "@/content/registry";
import { pageMetadata } from "@/lib/metadata";

const PREFIX = "/developers/";

/**
 * The slug decides which template renders (or a 404), so there is no shared shell
 * to prefetch across links: opt out of instant-navigation validation. Pages are
 * still prerendered from generateStaticParams.
 */
export const instant = false;

export function generateStaticParams() {
  return paramsUnder(PREFIX, ["developer"]).map((segments) => ({ slug: segments[0] }));
}

export async function generateMetadata({ params }: PageProps<"/developers/[slug]">) {
  const { slug } = await params;
  const path = `${PREFIX}${slug}/`;
  return getEntry(path) ? pageMetadata(path) : {};
}

/** Developer pages: API, documentation, webhooks, MCP and developer resources. */
export default async function DeveloperPage({ params }: PageProps<"/developers/[slug]">) {
  const { slug } = await params;
  const page = findDeveloperPage(slug);
  if (!page || !isLive(page.path) || getEntry(page.path)?.template !== "developer") notFound();
  return <DeveloperTemplate page={page} />;
}
