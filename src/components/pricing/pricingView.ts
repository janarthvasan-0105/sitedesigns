import type { Plan, PlanPrice } from "@/content/pricing";
import { isLive } from "@/content/registry";

/**
 * Plain, serialisable view models for the pricing UI.
 *
 * Server components build these from `src/content/pricing.ts` and pass them to
 * client components as props, so pricing data never ships in a client bundle
 * and prices are formatted once, on the server (no hydration differences).
 */

export type Billing = "monthly" | "annual";

export type PriceView = { kind: "amount"; text: string } | { kind: "custom" } | { kind: "tbc" };

export type PlanView = {
  id: string;
  name: string;
  audience: string;
  unit: string;
  highlighted: boolean;
  cta: { label: string; href: string };
  inclusions: readonly string[];
  price: Record<Billing, PriceView>;
};

/** Billing-terms text shown under each price for the selected billing period. */
export type BillingTerms = Record<Billing, { label: string; note?: string }>;

/** Formats a plan price: currency amount, "Custom" (contact sales) or to be confirmed. */
export function priceView(price: PlanPrice, currency: string): PriceView {
  if (price === "custom") return { kind: "custom" };
  if (price === null) return { kind: "tbc" };
  const digits = Number.isInteger(price) ? 0 : 2;
  const text = new Intl.NumberFormat("en", {
    style: "currency",
    currency,
    minimumFractionDigits: digits,
    maximumFractionDigits: digits,
  }).format(price);
  return { kind: "amount", text };
}

export function planView(plan: Plan, currency: string): PlanView {
  return {
    id: plan.id,
    name: plan.name,
    audience: plan.audience,
    unit: plan.unit,
    highlighted: Boolean(plan.highlighted),
    // Never link to a planned page (handoff rule 10): fall back to Contact Sales,
    // with a label that matches the destination.
    cta: isLive(plan.cta.href) ? { label: plan.cta.label, href: plan.cta.href } : { label: "Contact sales", href: "/contact-sales/" },
    inclusions: plan.inclusions,
    price: { monthly: priceView(plan.monthly, currency), annual: priceView(plan.annual, currency) },
  };
}
