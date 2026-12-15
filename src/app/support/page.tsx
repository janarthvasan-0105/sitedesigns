import { SupportTemplate } from "@/components/templates/SupportTemplate";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata("/support/");

/** Support: self-service routes, the support contact form and FAQs. */
export default function SupportPage() {
  return <SupportTemplate />;
}
