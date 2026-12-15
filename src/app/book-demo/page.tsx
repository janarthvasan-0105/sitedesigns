import { leadFormPages } from "@/content/sales";
import { LeadFormPageTemplate } from "@/components/templates/LeadFormPageTemplate";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata(leadFormPages.demo.path);

/** Book a Demo (registry template "lead-form"). */
export default function BookDemoPage() {
  return <LeadFormPageTemplate page={leadFormPages.demo} />;
}
