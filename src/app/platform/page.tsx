import { PlatformOverviewTemplate } from "@/components/templates/PlatformOverviewTemplate";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata("/platform/");

/** Platform overview: capability directory for every category and feature. */
export default function PlatformOverviewPage() {
  return <PlatformOverviewTemplate />;
}
