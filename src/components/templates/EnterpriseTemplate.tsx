import { pricing } from "@/content/pricing";
import { isLive } from "@/content/registry";
import { site } from "@/content/site";
import { LeadForm } from "@/components/forms/LeadForm";
import { EnterpriseConsoleMock } from "@/components/pricing/EnterpriseConsoleMock";
import {
  enterpriseCapabilities,
  enterpriseFaqs,
  enterpriseFormPoints,
  enterpriseRelated,
  enterpriseSteps,
} from "@/content/sales";
import { FinalCTA } from "@/components/sections/FinalCTA";
import { PageHero } from "@/components/sections/PageHero";
import { ArrowLink, ButtonLink } from "@/components/ui/Button";
import { FeatureCard, LinkRow } from "@/components/ui/Cards";
import { FAQList } from "@/components/ui/FAQ";
import { LogoCloudPlaceholder, StatPlaceholders, TestimonialPlaceholder } from "@/components/ui/Placeholder";
import { Section, SectionHeading } from "@/components/ui/Section";
import { CheckList, Steps } from "@/components/ui/Steps";

const PATH = "/enterprise/";
const ENTERPRISE_SOLUTION = "/solutions/by-business-size/enterprise/";

/**
 * Enterprise plan page (registry template "enterprise", part of Template F).
 * Distinct from the enterprise solution page (/solutions/by-business-size/enterprise/),
 * which it cross-links. Sections: hero, capabilities, requirements and related
 * pages, engagement steps, proof placeholder, FAQ, sales form, final CTA.
 */
export function EnterpriseTemplate() {
  const capabilities = enterpriseCapabilities.map((c) => ({ ...c, href: c.href && isLive(c.href) ? c.href : undefined }));
  const related = enterpriseRelated.filter((link) => isLive(link.href));

  return (
    <>
      {/* Hero */}
      <PageHero
        path={PATH}
        eyebrow="Enterprise"
        title="Security, governance and support for large go-to-market teams."
        lead={`Plan governance, security review, integrations and rollout with a dedicated team. Talk to sales about what your organisation needs from ${site.name}.`}
        actions={
          <>
            <ButtonLink href="/contact-sales/" size="lg" arrow>
              Contact sales
            </ButtonLink>
            <ButtonLink href="/book-demo/" variant="secondary" size="lg">
              Book a demo
            </ButtonLink>
          </>
        }
        aside={<EnterpriseConsoleMock />}
      >
        {isLive(ENTERPRISE_SOLUTION) && (
          <p className="mt-6 type-small text-muted">
            Looking for how large teams use the platform day to day?{" "}
            <ArrowLink href={ENTERPRISE_SOLUTION}>Enterprise solutions</ArrowLink>
          </p>
        )}
      </PageHero>

      {/* Capabilities */}
      <Section tone="white" labelledBy="capabilities-heading">
        <SectionHeading
          id="capabilities-heading"
          eyebrow="Capabilities"
          title="What enterprise teams work through with us"
          description="The controls, reviews, connections and support that large go-to-market organisations ask about first."
        />
        <ul className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {capabilities.map((capability) => (
            <li key={capability.title}>
              <FeatureCard
                icon={capability.icon}
                tint={capability.tint}
                title={capability.title}
                description={capability.description}
                href={capability.href}
              />
            </li>
          ))}
        </ul>
      </Section>

      {/* Requirements and plan vs solution cross-links */}
      <Section tone="sand" labelledBy="requirements-heading">
        <div className="grid gap-10 lg:grid-cols-[1fr_1.1fr] lg:gap-16">
          <div>
            <SectionHeading
              id="requirements-heading"
              eyebrow="Requirements"
              title="Common enterprise requirements"
              description="Large organisations usually arrive with a checklist. These are the topics we cover with you during evaluation."
            />
            <CheckList items={pricing.enterprise} className="mt-8 rounded-[var(--radius-panel)] border border-line bg-white p-6 md:p-8" />
          </div>
          {related.length > 0 && (
            <div className="flex flex-col justify-end">
              <h3 className="type-title">Plan or solution?</h3>
              <p className="mt-2 type-body text-muted">
                This page covers the Enterprise plan. For day-to-day enterprise workflows, see the enterprise solutions page.
              </p>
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

      {/* How we work with enterprise teams */}
      <Section tone="ink" labelledBy="process-heading">
        <SectionHeading
          id="process-heading"
          dark
          eyebrow="Process"
          title="How we work with enterprise teams"
          description="A structured path from first conversation to organisation-wide rollout."
        />
        <Steps items={enterpriseSteps} dark className="mt-12" />
      </Section>

      {/* Proof: verified only */}
      <Section tone="paper" labelledBy="proof-heading">
        <SectionHeading
          id="proof-heading"
          eyebrow="Results"
          title="Enterprise customer stories"
          description="This section shows only verified, approved enterprise logos, case studies and metrics."
        />
        <div className="mt-10">
          <LogoCloudPlaceholder label="Enterprise customer logos: approved assets only" />
        </div>
        <div className="mt-10 grid gap-6 lg:grid-cols-[1.2fr_1fr]">
          <TestimonialPlaceholder />
          <div className="grid content-start gap-4">
            <StatPlaceholders labels={["Outcome metric", "Outcome metric"]} />
          </div>
        </div>
      </Section>

      {/* FAQ */}
      <Section tone="white" labelledBy="faq-heading">
        <div className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr]">
          <SectionHeading id="faq-heading" eyebrow="FAQ" title="Enterprise questions" size="large" />
          <FAQList items={enterpriseFaqs} />
        </div>
      </Section>

      {/* Sales form */}
      <Section tone="sand" id="talk-to-sales" labelledBy="talk-to-sales-heading">
        <div className="grid gap-10 lg:grid-cols-[0.85fr_1.15fr] lg:gap-16">
          <div>
            <SectionHeading
              id="talk-to-sales-heading"
              eyebrow="Talk to sales"
              title="Tell us about your organisation"
              description="Share a few details and our team will follow up to plan next steps. It helps to include:"
            />
            <CheckList items={enterpriseFormPoints} className="mt-8" />
          </div>
          <LeadForm variant="sales" endpoint={site.forms.endpoint} />
        </div>
      </Section>

      <FinalCTA
        title="See how it fits your organisation."
        description="Book a walkthrough with a product specialist, or compare plans and features side by side."
        primary={{ label: "Book a demo", href: "/book-demo/" }}
        secondary={{ label: "Compare plans", href: "/pricing/" }}
      />
    </>
  );
}
