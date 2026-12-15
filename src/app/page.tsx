import { HomeTemplate } from "@/components/templates/HomeTemplate";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata("/");

/** Homepage (Template A). No breadcrumbs: this is the root of the trail. */
export default function HomePage() {
  return <HomeTemplate />;
}
