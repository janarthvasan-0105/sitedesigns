import { PricingTemplate } from "@/components/templates/PricingTemplate";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata("/pricing/");

/** Pricing (Template F, handoff section 4). */
export default function PricingPage() {
  return <PricingTemplate />;
}
