import { notFound } from "next/navigation";
import { PlatformCategoryTemplate } from "@/components/templates/PlatformCategoryTemplate";
import { PlatformFeatureTemplate } from "@/components/templates/PlatformFeatureTemplate";
import { findPlatformPage } from "@/content/platform";
import { getEntry, isLive, paramsUnder, pathFromSegments } from "@/content/registry";
import { pageMetadata } from "@/lib/metadata";

const PREFIX = "/platform/";

/**
 * The slug decides which template renders (or a 404), so there is no shared shell
 * to prefetch across links: opt out of instant-navigation validation. Pages are
 * still prerendered from generateStaticParams.
 */
export const instant = false;

export function generateStaticParams() {
  return paramsUnder(PREFIX, ["platform-category", "platform-feature"]).map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: PageProps<"/platform/[...slug]">) {
  const { slug } = await params;
  const path = pathFromSegments(PREFIX, slug);
  return getEntry(path) ? pageMetadata(path) : {};
}

/** Platform category (Template B) and feature (Template C) pages. */
export default async function PlatformPage({ params }: PageProps<"/platform/[...slug]">) {
  const { slug } = await params;
  const path = pathFromSegments(PREFIX, slug);
  const page = findPlatformPage(path);
  if (!page || !isLive(path)) notFound();

  return page.kind === "category" ? (
    <PlatformCategoryTemplate category={page.category} />
  ) : (
    <PlatformFeatureTemplate feature={page.feature} category={page.category} />
  );
}
