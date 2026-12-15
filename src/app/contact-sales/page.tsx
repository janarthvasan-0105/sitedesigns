import { leadFormPages } from "@/content/sales";
import { LeadFormPageTemplate } from "@/components/templates/LeadFormPageTemplate";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata(leadFormPages.sales.path);

/** Contact Sales (registry template "lead-form"). */
export default function ContactSalesPage() {
  return <LeadFormPageTemplate page={leadFormPages.sales} />;
}
