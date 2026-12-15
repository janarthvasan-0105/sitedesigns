import { HelpTemplate } from "@/components/templates/HelpTemplate";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata("/help/");

/** Help Centre landing page: topics, product documentation and routes to support. */
export default function HelpPage() {
  return <HelpTemplate />;
}
