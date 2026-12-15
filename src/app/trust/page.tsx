import { TrustHubTemplate } from "@/components/templates/TrustHubTemplate";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata("/trust/");

/** Trust hub. */
export default function TrustPage() {
  return <TrustHubTemplate />;
}
