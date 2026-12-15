import { ButtonLink } from "@/components/ui/Button";
import { PlaceholderBadge } from "@/components/ui/Placeholder";
import { CheckList } from "@/components/ui/Steps";
import { cn } from "@/lib/cn";
import type { Billing, BillingTerms, PlanView, PriceView } from "./pricingView";

/**
 * Price line: a formatted amount, "Custom", or an em dash with a visible
 * "Price to be confirmed" label while the price has not been supplied.
 */
export function PriceDisplay({ price, unit }: { price: PriceView; unit: string }) {
  const unitText = unit && <span className="type-small text-ink-2">{unit}</span>;

  if (price.kind === "tbc") {
    // Screen readers hear "Price to be confirmed" before the unit; the dash and
    // the visible badge repeat it visually, so both are hidden from them.
    return (
      <div>
        <p className="flex flex-wrap items-baseline gap-x-2">
          <span aria-hidden="true" className="type-display-5 text-line-strong">
            —
          </span>
          <span className="sr-only">Price to be confirmed</span>
          {unitText}
        </p>
        <p aria-hidden="true" className="mt-3">
          <PlaceholderBadge>Price to be confirmed</PlaceholderBadge>
        </p>
      </div>
    );
  }

  return (
    <p className="flex flex-wrap items-baseline gap-x-2">
      <span className="type-display-5">{price.kind === "custom" ? "Custom" : price.text}</span>
      {unitText}
    </p>
  );
}

/**
 * Plan column: name, audience, price, unit, billing terms, CTA and inclusions.
 * A highlighted plan gets a tinted, outlined column and a dark button only,
 * never a "most popular"-style label.
 */
export function PlanCard({ plan, billing, terms }: { plan: PlanView; billing: Billing; terms: BillingTerms }) {
  const highlighted = plan.highlighted;
  const price = plan.price[billing];
  const term = price.kind === "custom" ? { label: "Pricing and terms agreed with our sales team" } : terms[billing];
  const nameId = `plan-${plan.id}-name`;

  return (
    <article
      aria-labelledby={nameId}
      className={cn(
        "relative flex h-full flex-col rounded-2xl px-6 py-8 ring-1 ring-inset md:px-7",
        highlighted ? "bg-brand-50 ring-brand-400" : "bg-white ring-line xl:rounded-none xl:ring-0",
      )}
    >
      <h3 id={nameId} className="type-title font-normal">
        {plan.name}
      </h3>
      <p className="mt-2 min-h-12 type-small text-ink-2">{plan.audience}</p>

      <div className="mt-6 min-h-24">
        <PriceDisplay price={price} unit={plan.unit} />
      </div>

      <div className="min-h-11 type-small text-ink-2">
        <p>{term.label}</p>
        {term.note && <p className="mt-0.5 type-xs text-muted">{term.note}</p>}
      </div>

      <ButtonLink href={plan.cta.href} variant={highlighted ? "dark" : "primary"} size="lg" className="mt-8 w-full">
        {plan.cta.label}
        <span className="sr-only"> with {plan.name}</span>
      </ButtonLink>

      <div className="mt-10 flex-1">
        <p className="kicker kicker-sm">What&apos;s included</p>
        {plan.inclusions.length > 0 ? (
          <CheckList items={plan.inclusions} size="small" className="mt-4" />
        ) : (
          <p className="mt-4 rounded-lg border border-dashed border-line-strong px-4 py-5 text-center type-small text-muted">
            Inclusions to be confirmed
          </p>
        )}
      </div>
    </article>
  );
}
