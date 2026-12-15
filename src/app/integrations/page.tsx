import { IntegrationsHubTemplate } from "@/components/templates/IntegrationsHubTemplate";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata("/integrations/");

/** Integrations hub (Template E, directory page). */
export default function IntegrationsPage() {
  return <IntegrationsHubTemplate />;
}
