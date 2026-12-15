import { EnterpriseTemplate } from "@/components/templates/EnterpriseTemplate";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata("/enterprise/");

/** Enterprise plan page (registry template "enterprise"). */
export default function EnterprisePage() {
  return <EnterpriseTemplate />;
}
