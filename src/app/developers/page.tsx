import { DevelopersHubTemplate } from "@/components/templates/DevelopersHubTemplate";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata("/developers/");

/** Developers hub: API, webhooks, MCP, documentation and resources. */
export default function DevelopersPage() {
  return <DevelopersHubTemplate />;
}
