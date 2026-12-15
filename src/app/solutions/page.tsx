import { SolutionsOverviewTemplate } from "@/components/templates/SolutionsOverviewTemplate";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata("/solutions/");

/** Solutions overview: every solution group and its live solutions. */
export default function SolutionsOverviewPage() {
  return <SolutionsOverviewTemplate />;
}
