import { notFound } from "next/navigation";
import { IntegrationDetailTemplate } from "@/components/templates/IntegrationDetailTemplate";
import { IntegrationDirectoryTemplate } from "@/components/templates/IntegrationDirectoryTemplate";
import { findIntegration, findIntegrationCategory } from "@/content/integrations";
import { getEntry, isLive, paramsUnder } from "@/content/registry";
import { pageMetadata } from "@/lib/metadata";

const PREFIX = "/integrations/";

/**
 * The slug decides which template renders (or a 404), so there is no shared shell
 * to prefetch across links: opt out of instant-navigation validation. Pages are
 * still prerendered from generateStaticParams.
 */
export const instant = false;

export function generateStaticParams() {
  return paramsUnder(PREFIX, ["integration-directory", "integration-category", "integration"]).map((segments) => ({
    slug: segments[0],
  }));
}

export async function generateMetadata({ params }: PageProps<"/integrations/[slug]">) {
  const { slug } = await params;
  const path = `${PREFIX}${slug}/`;
  return getEntry(path) ? pageMetadata(path) : {};
}

/** "All integrations", category directory pages and individual integration pages (Template E). */
export default async function IntegrationPage({ params }: PageProps<"/integrations/[slug]">) {
  const { slug } = await params;
  const path = `${PREFIX}${slug}/`;
  const entry = getEntry(path);
  if (!entry || !isLive(path)) notFound();

  switch (entry.template) {
    case "integration-directory":
      return <IntegrationDirectoryTemplate category={null} />;
    case "integration-category": {
      const category = findIntegrationCategory(slug);
      if (!category) notFound();
      return <IntegrationDirectoryTemplate category={category} />;
    }
    case "integration": {
      const integration = findIntegration(slug);
      if (!integration?.detail) notFound();
      return <IntegrationDetailTemplate integration={integration} detail={integration.detail} />;
    }
    default:
      notFound();
  }
}
