import { homePricing } from "@/content/home";
import { ButtonLink } from "@/components/ui/Button";
import { Copy } from "@/components/ui/Copy";
import { Section, SectionHeading } from "@/components/ui/Section";

/**
 * Pricing preview (Template A, section 12). Points to the pricing page and
 * sales without naming plans, prices or entitlements (handoff section 4).
 */
export function PricingPreview({ tone = "sand" }: { tone?: "paper" | "white" | "sand" }) {
  return (
    <Section tone={tone} labelledBy="home-pricing-heading">
      <div className="grid gap-12 lg:grid-cols-[1fr_1.1fr] lg:gap-20">
        <div>
          <SectionHeading id="home-pricing-heading" eyebrow={homePricing.eyebrow} title={homePricing.title} description={homePricing.description} />
          <div className="mt-9 flex flex-wrap gap-3">
            <ButtonLink href="/pricing/" size="lg" arrow>
              {homePricing.primaryLabel}
            </ButtonLink>
            <ButtonLink href="/contact-sales/" variant="secondary" size="lg">
              {homePricing.secondaryLabel}
            </ButtonLink>
          </div>
        </div>

        <dl className="divide-y divide-line border-y border-line">
          {homePricing.topics.map(([title, description]) => (
            <div key={title} className="py-6">
              <dt className="type-title text-ink">{title}</dt>
              <dd className="mt-2 type-body text-ink-2">
                <Copy>{description}</Copy>
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </Section>
  );
}
