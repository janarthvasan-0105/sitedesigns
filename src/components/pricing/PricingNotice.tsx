import { Info } from "lucide-react";
import { cn } from "@/lib/cn";

/**
 * Visible notice shown while `pricing.approved` is false (handoff section 4:
 * prices, plan names, limits and entitlements need product/business approval).
 */
export function PricingNotice({ className }: { className?: string }) {
  return (
    <div
      role="note"
      className={cn(
        "flex items-start gap-3 rounded-2xl border border-dashed border-tint-sand-fg/40 bg-tint-sand px-5 py-4 type-small text-tint-sand-fg",
        className,
      )}
    >
      <Info aria-hidden="true" className="mt-0.5 size-5 shrink-0" />
      <p>
        <strong className="font-semibold">Placeholder pricing.</strong> Plan names, prices, billing terms, usage limits and feature
        entitlements on this page are placeholders awaiting product and business approval.
      </p>
    </div>
  );
}
