import { notFound } from "next/navigation";
import { SolutionGroupTemplate } from "@/components/templates/SolutionGroupTemplate";
import { SolutionTemplate } from "@/components/templates/SolutionTemplate";
import { getEntry, isLive, paramsUnder, pathFromSegments } from "@/content/registry";
import { findSolutionPage } from "@/content/solutions";
import { pageMetadata } from "@/lib/metadata";

const PREFIX = "/solutions/";

/**
 * The slug decides which template renders (or a 404), so there is no shared shell
 * to prefetch across links: opt out of instant-navigation validation. Pages are
 * still prerendered from generateStaticParams.
 */
export const instant = false;

export function generateStaticParams() {
  return paramsUnder(PREFIX, ["solution-group", "solution"]).map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: PageProps<"/solutions/[...slug]">) {
  const { slug } = await params;
  const path = pathFromSegments(PREFIX, slug);
  return getEntry(path) ? pageMetadata(path) : {};
}

/** Solution group directories and individual solution pages (Template D). */
export default async function SolutionsPage({ params }: PageProps<"/solutions/[...slug]">) {
  const { slug } = await params;
  const path = pathFromSegments(PREFIX, slug);
  const page = findSolutionPage(path);
  if (!page || !isLive(path)) notFound();

  return page.kind === "group" ? (
    <SolutionGroupTemplate group={page.group} />
  ) : (
    <SolutionTemplate solution={page.solution} group={page.group} />
  );
}
