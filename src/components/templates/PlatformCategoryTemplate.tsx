import { platformCategories } from "@/content/platform";
import { findSolutionPage } from "@/content/solutions";
import { isLive } from "@/content/registry";
import type { PlatformCategory } from "@/content/types";
import { FinalCTA } from "@/components/sections/FinalCTA";
import { IntegrationsStrip } from "@/components/sections/IntegrationsStrip";
import { PageHero } from "@/components/sections/PageHero";
import { ButtonLink } from "@/components/ui/Button";
import { FeatureCard, LinkRow } from "@/components/ui/Cards";
import { FAQList } from "@/components/ui/FAQ";
import { TintIcon } from "@/components/ui/Icon";
import { StatPlaceholders, TestimonialPlaceholder } from "@/components/ui/Placeholder";
import { ProductFrame } from "@/components/ui/ProductFrame";
import { Section, SectionHeading } from "@/components/ui/Section";
import { Steps } from "@/components/ui/Steps";

/**
 * Template B: platform category overview (handoff section 7).
 * Sections: breadcrumb, hero, product UI, core capabilities, workflow,
 * benefits and use cases, related capabilities, integrations, proof, FAQs, CTA.
 */
export function PlatformCategoryTemplate({ category }: { category: PlatformCategory }) {
  const features = category.features.filter((f) => isLive(f.path));
  const useCases = category.solutions
    .map((path) => findSolutionPage(path))
    .flatMap((match) => (match?.kind === "solution" && isLive(match.solution.path) ? [match.solution] : []));
  const related = platformCategories.filter((c) => c.id !== category.id && isLive(c.path));

  return (
    <>
      {/* 1-3. Breadcrumb, hero and product UI */}
      <PageHero
        path={category.path}
        eyebrow={
          <span className="inline-flex items-center gap-3 type-small font-semibold text-ink-2">
            <TintIcon name={category.icon} tint={category.tint} size="sm" />
            Platform
          </span>
        }
        title={
          <>
            <span className="kicker mb-5 block text-ink-2">{category.name}</span>{" "}
            {category.tagline}
          </>
        }
        lead={category.summary}
        actions={
          <>
            <ButtonLink href="/signup/" size="lg" arrow>
              Get Started
            </ButtonLink>
            <ButtonLink href="/book-demo/" variant="secondary" size="lg">
              Book a demo
            </ButtonLink>
          </>
        }
        aside={<ProductFrame mock={category.mock} label={`${category.name} interface preview`} />}
      />

      {/* 4. Core capabilities */}
      <Section tone="white" labelledBy="capabilities-heading">
        <SectionHeading
          id="capabilities-heading"
          eyebrow="Capabilities"
          title={`Everything in ${category.name}`}
          description={`${features.length} capabilities that work together, and with the rest of the platform.`}
        />
        <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {features.map((feature) => (
            <FeatureCard
              key={feature.path}
              icon={feature.icon}
              tint={category.tint}
              title={feature.name}
              description={feature.tagline}
              href={feature.path}
            />
          ))}
        </div>
      </Section>

      {/* 5. Workflow */}
      <Section tone="ink" labelledBy="workflow-heading">
        <SectionHeading id="workflow-heading" dark eyebrow="How it works" title={`How ${category.name} works`} />
        <Steps items={category.workflow} dark className="mt-12" />
      </Section>

      {/* 6. Benefits and use cases */}
      <Section tone="paper" labelledBy="benefits-heading">
        <div className="grid gap-12 lg:grid-cols-2">
          <div>
            <SectionHeading id="benefits-heading" eyebrow="Benefits" title="Why teams choose it" />
            <dl className="mt-10 space-y-4">
              {category.benefits.map(([title, description]) => (
                <div key={title} className="rounded-[var(--radius-card)] border border-line bg-white p-6">
                  <dt className="type-title">{title}</dt>
                  <dd className="mt-1.5 text-muted">{description}</dd>
                </div>
              ))}
            </dl>
          </div>
          {useCases.length > 0 && (
            <div>
              <SectionHeading eyebrow="Use cases" title="Popular with" as="h3" />
              <div className="mt-10 grid gap-3">
                {useCases.map((solution) => (
                  <LinkRow key={solution.path} href={solution.path} title={solution.name} description={solution.headline} />
                ))}
              </div>
            </div>
          )}
        </div>
      </Section>

      {/* 7. Related capabilities */}
      <Section tone="white" labelledBy="related-heading">
        <SectionHeading id="related-heading" eyebrow="Platform" title="Related capabilities" description="Each part of the platform shares the same data, so work flows from one step to the next." />
        <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
          {related.map((c) => (
            <FeatureCard key={c.id} icon={c.icon} tint={c.tint} title={c.name} description={c.tagline} href={c.path} />
          ))}
        </div>
      </Section>

      {/* 8. Integrations */}
      <IntegrationsStrip />

      {/* 9. Customer proof: verified only */}
      <Section tone="paper" labelledBy="proof-heading">
        <SectionHeading
          id="proof-heading"
          eyebrow="Results"
          title="Customer outcomes"
          description="TODO: Add verified, approved metrics and customer stories for this category. Leave the placeholders until then."
        />
        <div className="mt-10 grid gap-6 lg:grid-cols-[1.2fr_1fr]">
          <TestimonialPlaceholder />
          <div className="grid content-start gap-4">
            <StatPlaceholders labels={["Outcome metric", "Outcome metric"]} />
          </div>
        </div>
      </Section>

      {/* 10. FAQs */}
      <Section tone="white" labelledBy="faq-heading">
        <div className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr]">
          <SectionHeading id="faq-heading" eyebrow="FAQ" title={`${category.name} questions`} size="large" />
          <FAQList items={category.faqs} />
        </div>
      </Section>

      {/* 11. Final CTA */}
      <FinalCTA title={`See ${category.name} in action.`} />
    </>
  );
}
