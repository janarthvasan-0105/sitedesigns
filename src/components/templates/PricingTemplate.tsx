import { pricing } from "@/content/pricing";
import { isLive } from "@/content/registry";
import { site } from "@/content/site";
import type { IconName } from "@/lib/icons";
import { FinalCTA } from "@/components/sections/FinalCTA";
import { PageHero } from "@/components/sections/PageHero";
import { ComparisonTable } from "@/components/pricing/ComparisonTable";
import { OnThisPage } from "@/components/pricing/OnThisPage";
import { PricingNotice } from "@/components/pricing/PricingNotice";
import { PricingPlans } from "@/components/pricing/PricingPlans";
import { planView, type BillingTerms } from "@/components/pricing/pricingView";
import { UsageMock } from "@/components/pricing/UsageMock";
import { ArrowLink, ButtonLink } from "@/components/ui/Button";
import { Card, LinkRow } from "@/components/ui/Cards";
import { FAQList } from "@/components/ui/FAQ";
import { Icon, TintIcon, tintAt } from "@/components/ui/Icon";
import { Placeholder, PlaceholderBadge } from "@/components/ui/Placeholder";
import { Eyebrow, Section, SectionHeading } from "@/components/ui/Section";
import { CheckList } from "@/components/ui/Steps";

const PATH = "/pricing/";

const sections = [
  { id: "plans", label: "Plans" },
  { id: "compare", label: "Compare features" },
  { id: "usage", label: "Usage and credits" },
  { id: "add-ons", label: "Add-ons" },
  { id: "teams-and-enterprise", label: "Teams and enterprise" },
  { id: "faq", label: "FAQ" },
] as const;

/** Icon for an add-on or usage topic, matched on its title so icons follow the content. */
function topicIcon(title: string): IconName {
  const t = title.toLowerCase();
  if (t.includes("credit") || t.includes("top-up")) return "zap";
  if (t.includes("mailbox")) return "inbox";
  if (t.includes("data")) return "database";
  if (t.includes("support")) return "lifebuoy";
  if (t.includes("limit")) return "gauge";
  return "puzzle";
}


/**
 * Template F: pricing page (handoff section 4).
 * 1 headline and value proposition, 2 billing selector, 3-4 plan cards with
 * names, prices and billing terms, 5 comparison table, 6 usage and credits,
 * 7 add-ons, 8 team and enterprise requirements, 9 FAQ, 10 Contact Sales CTA,
 * 11 Get Started CTA.
 */
export function PricingTemplate() {
  const approved = pricing.approved;
  const plans = pricing.plans.map((plan) => planView(plan, pricing.currency));
  const terms: BillingTerms = {
    monthly: { label: "Billed monthly" },
    annual: { label: "Billed annually", note: pricing.annualNote },
  };
  // The Enterprise plan is linked by the "Explore Enterprise" button beside this list.
  const related = [
    {
      label: "Enterprise solutions",
      href: "/solutions/by-business-size/enterprise/",
      description: `How large go-to-market organisations use ${site.name}.`,
    },
    { label: "Trust", href: "/trust/", description: "Security, privacy and compliance information." },
    { label: "Developers", href: "/developers/", description: "API, webhooks and MCP server for custom integrations." },
  ].filter((link) => isLive(link.href));

  return (
    <>
      {/* 1. Headline and value proposition (Contact Sales and Get Started CTAs) */}
      <PageHero
        path={PATH}
        eyebrow="Pricing"
        title="Plans for every stage of your go-to-market team."
        lead="Find the plan that fits how your team prospects, engages and grows. Compare plans, features, usage and add-ons, or talk to sales about your organisation's requirements."
        actions={
          <>
            <ButtonLink href="/signup/" size="lg" arrow>
              Get Started
            </ButtonLink>
            <ButtonLink href="/contact-sales/" variant="secondary" size="lg">
              Contact sales
            </ButtonLink>
          </>
        }
        aside={<OnThisPage items={sections} />}
      >
        {!approved && <PricingNotice className="mt-8 max-w-2xl" />}
      </PageHero>

      {/* 2-4. Billing selector and plan cards */}
      <Section tone="white" id="plans" labelledBy="plans-heading">
        <SectionHeading
          id="plans-heading"
          eyebrow="Plans"
          title="Choose your plan"
          description="Each plan is described by the team it suits. Compare every capability in the table below, or talk to sales if you are not sure which fits."
        />
        <div className="mt-10">
          <PricingPlans plans={plans} terms={terms} currencyNote={`Prices in ${pricing.currency}`} />
        </div>
      </Section>

      {/* 5. Feature comparison table */}
      <Section tone="sand" id="compare" labelledBy="compare-heading">
        <SectionHeading
          id="compare-heading"
          eyebrow="Compare"
          title="Compare plans feature by feature"
          description="See which capabilities are available on each plan, grouped by area of the platform."
          action={!approved ? <PlaceholderBadge>Entitlements to be confirmed</PlaceholderBadge> : undefined}
        />
        <div className="mt-10">
          <ComparisonTable
            caption="Feature availability by plan, grouped by platform area"
            plans={plans.map(({ id, name, highlighted }) => ({ id, name, highlighted }))}
            groups={pricing.comparison}
          />
        </div>
      </Section>

      {/* 6. Usage limits, credits and consumption */}
      <Section tone="ink" id="usage" labelledBy="usage-heading">
        <div className="grid gap-12 lg:grid-cols-[1fr_1.15fr] lg:gap-16">
          <div>
            <SectionHeading
              id="usage-heading"
              dark
              eyebrow="Usage"
              title="Usage limits, credits and consumption"
              description="How usage is measured, what each plan includes and what happens when your team needs more."
            />
            <UsageMock className="mt-10" />
          </div>
          <ul className="grid content-start gap-4">
            {pricing.usage.map((item) => (
              <li key={item.title}>
                {approved ? (
                  <div className="flex gap-5 rounded-[var(--radius-card)] bg-ink-soft p-6 ring-1 ring-white/10">
                    <span className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-brand-500 text-ink">
                      <Icon name={topicIcon(item.title)} />
                    </span>
                    <div>
                      <h3 className="type-title text-white">{item.title}</h3>
                      <p className="mt-2 type-body text-white/70">{item.body}</p>
                    </div>
                  </div>
                ) : (
                  <Placeholder dark label={item.title} note={item.body} className="p-6 md:p-7" />
                )}
              </li>
            ))}
          </ul>
        </div>
      </Section>

      {/* 7. Add-ons and optional capabilities */}
      <Section tone="paper" id="add-ons" labelledBy="add-ons-heading">
        <SectionHeading
          id="add-ons-heading"
          eyebrow="Add-ons"
          title="Add-ons and optional capabilities"
          description="Extend your plan with extra capacity or services when you need them."
          action={<ArrowLink href="/contact-sales/">Ask sales about add-ons</ArrowLink>}
        />
        <ul className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {pricing.addOns.map((addOn, index) => (
            <li key={addOn.title}>
              <Card>
                <TintIcon name={topicIcon(addOn.title)} tint={tintAt(index)} />
                <h3 className="mt-5 type-display-6">{addOn.title}</h3>
                <p className="mt-3 flex-1 type-small text-muted">{addOn.body}</p>
                {!approved && (
                  <p className="mt-5">
                    <PlaceholderBadge />
                  </p>
                )}
              </Card>
            </li>
          ))}
        </ul>
      </Section>

      {/* 8. Team and enterprise requirements (Contact Sales CTA) */}
      <Section tone="sand" id="teams-and-enterprise" labelledBy="enterprise-heading">
        <div className="grid gap-6 lg:grid-cols-[1.2fr_1fr]">
          <div className="on-dark relative overflow-hidden rounded-[var(--radius-panel)] bg-ink p-8 text-white md:p-12">
            <div className="relative">
              <Eyebrow dark>Teams and enterprise</Eyebrow>
              <h2 id="enterprise-heading" className="mt-4 type-display-4">
                Requirements for larger teams
              </h2>
              <p className="mt-6 max-w-xl type-body text-white/70">
                Larger organisations often need more control, flexibility and support. Talk to sales about:
              </p>
              <CheckList dark items={pricing.enterprise} className="mt-8" />
              <div className="mt-10 flex flex-wrap gap-3">
                <ButtonLink href="/contact-sales/" variant="accent" size="lg" arrow>
                  Contact sales
                </ButtonLink>
                <ButtonLink href="/enterprise/" variant="outlineDark" size="lg">
                  Explore Enterprise
                </ButtonLink>
              </div>
            </div>
          </div>
          {related.length > 0 && (
            <div className="rounded-[var(--radius-panel)] border border-line bg-paper p-6 md:p-8">
              <h3 className="type-title">Explore further</h3>
              <p className="mt-2 type-body text-muted">Enterprise workflows, security information and options for custom integrations.</p>
              <ul className="mt-6 grid gap-3">
                {related.map((link) => (
                  <li key={link.href}>
                    <LinkRow href={link.href} title={link.label} description={link.description} />
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>
      </Section>

      {/* 9. FAQ */}
      <Section tone="white" id="faq" labelledBy="faq-heading">
        <div className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr]">
          <div>
            <SectionHeading
              id="faq-heading"
              eyebrow="FAQ"
              title="Pricing questions"
              size="large"
              description={!approved ? "Answers are placeholders until pricing is approved." : undefined}
            />
            <div className="mt-8">
              <ArrowLink href="/contact-sales/">Ask the sales team</ArrowLink>
            </div>
          </div>
          <FAQList items={pricing.faqs} />
        </div>
      </Section>

      {/* 10-11. Contact Sales and Get Started CTAs */}
      <FinalCTA
        title="Find the plan that fits your team."
        description="Create an account to get started, or talk to sales about team size, usage and enterprise requirements."
        primary={{ label: "Get Started", href: "/signup/" }}
        secondary={{ label: "Contact sales", href: "/contact-sales/" }}
      />
    </>
  );
}
