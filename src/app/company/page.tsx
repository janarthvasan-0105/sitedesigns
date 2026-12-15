import { CompanyHubTemplate } from "@/components/templates/CompanyHubTemplate";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata("/company/");

/** Company hub. */
export default function CompanyPage() {
  return <CompanyHubTemplate />;
}
