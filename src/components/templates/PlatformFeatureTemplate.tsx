import Link from "next/link";
import { findSolutionPage } from "@/content/solutions";
import { isLive } from "@/content/registry";
import { site } from "@/content/site";
import type { Feature, PlatformCategory, QA } from "@/content/types";
import { FinalCTA } from "@/components/sections/FinalCTA";
import { IntegrationsStrip } from "@/components/sections/IntegrationsStrip";
import { PageHero } from "@/components/sections/PageHero";
import { ArrowLink, ButtonLink } from "@/components/ui/Button";
import { FeatureCard, SolutionCard } from "@/components/ui/Cards";
import { FAQList } from "@/components/ui/FAQ";
import { TintIcon } from "@/components/ui/Icon";
import { ProductFrame } from "@/components/ui/ProductFrame";
import { Section, SectionHeading } from "@/components/ui/Section";
import { CheckList, Steps } from "@/components/ui/Steps";

/** FAQs built from page data, so answers never claim more than the copy above them. */
function featureFaqs(feature: Feature, category: PlatformCategory, audiences: string[]): QA[] {
  return [
    [`What is ${feature.name}?`, `${feature.name} is part of ${site.name}'s ${category.name} capabilities. ${feature.summary}`],
    [
      `Who uses ${feature.name}?`,
      audiences.length > 0
        ? `Teams such as ${audiences.join(", ")} use ${feature.name} as part of their ${category.name.toLowerCase()} workflow.`
        : `Go-to-market teams use ${feature.name} as part of their ${category.name.toLowerCase()} workflow.`,
    ],
    [`Is ${feature.name} included in every plan?`, `Plan entitlements are listed on the pricing page. Contact sales if you need ${feature.name} for a larger team or have specific requirements.`],
  ];
}

/**
 * Template C: individual feature page (handoff section 7).
 * Sections: breadcrumb and category label, hero, product UI, problem and
 * solution, feature breakdown, workflow, use cases, related features,
 * integrations, FAQs, CTA.
 */
export function PlatformFeatureTemplate({ feature, category }: { feature: Feature; category: PlatformCategory }) {
  const useCases = category.solutions
    .map((path) => findSolutionPage(path))
    .flatMap((match) => (match?.kind === "solution" && isLive(match.solution.path) ? [match.solution] : []));
  const siblings = category.features.filter((f) => f.path !== feature.path && isLive(f.path));
  // Rotate so each feature shows its neighbours rather than always the first three.
  const start = category.features.findIndex((f) => f.path === feature.path);
  const related = [...siblings.slice(start), ...siblings.slice(0, start)].slice(0, 3);

  return (
    <>
      {/* 1-3. Breadcrumb, category label, hero and product UI */}
      <PageHero
        path={feature.path}
        eyebrow={
          <Link href={category.path} className="inline-flex items-center gap-3 type-small font-semibold text-ink-2 underline-offset-4 hover:underline">
            <TintIcon name={feature.icon} tint={category.tint} size="sm" />
            {category.name}
          </Link>
        }
        title={
          <>
            <span className="kicker mb-5 block text-ink-2">{feature.name}</span>{" "}
            {feature.tagline}
          </>
        }
        lead={feature.summary}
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
        aside={<ProductFrame mock={category.mock} label={`${feature.name} interface preview`} />}
      />

      {/* 4. Problem and solution */}
      <Section tone="white" labelledBy="problem-heading">
        <h2 id="problem-heading" className="sr-only">
          The problem and how {feature.name} solves it
        </h2>
        <div className="grid gap-6 lg:grid-cols-2">
          <div className="rounded-[var(--radius-panel)] border border-line bg-paper p-8 md:p-10">
            <p className="kicker">The problem</p>
            <p className="mt-4 type-display-5">{feature.problem}</p>
          </div>
          <div className="on-dark rounded-[var(--radius-panel)] bg-ink p-8 text-white md:p-10">
            <p className="kicker text-brand-300">How {feature.name} helps</p>
            <p className="mt-4 type-intro text-white/80">{feature.summary}</p>
            <CheckList dark className="mt-6" items={feature.points.map(([title]) => title)} />
          </div>
        </div>
      </Section>

      {/* 5. Feature breakdown */}
      <Section tone="paper" labelledBy="breakdown-heading">
        <SectionHeading id="breakdown-heading" eyebrow="Features" title={`What you get with ${feature.name}`} />
        <div className="mt-12 grid gap-4 md:grid-cols-3">
          {feature.points.map(([title, description], index) => (
            <FeatureCard key={title} meta={String(index + 1).padStart(2, "0")} title={title} description={description} />
          ))}
        </div>
      </Section>

      {/* 6. Workflow */}
      <Section tone="ink" labelledBy="workflow-heading">
        <SectionHeading id="workflow-heading" dark eyebrow="Workflow" title={`How ${feature.name} fits your workflow`} />
        <Steps items={category.workflow} dark className="mt-12" />
      </Section>

      {/* 7. Example use cases */}
      {useCases.length > 0 && (
        <Section tone="white" labelledBy="usecases-heading">
          <SectionHeading
            id="usecases-heading"
            eyebrow="Use cases"
            title="Who it's for"
            action={<ArrowLink href="/solutions/">All solutions</ArrowLink>}
          />
          <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {useCases.map((solution) => (
              <SolutionCard
                key={solution.path}
                icon={solution.icon}
                tint={category.tint}
                title={solution.name}
                description={solution.headline}
                href={solution.path}
              />
            ))}
          </div>
        </Section>
      )}

      {/* 8. Related features */}
      {related.length > 0 && (
        <Section tone="paper" labelledBy="related-heading">
          <SectionHeading
            id="related-heading"
            eyebrow={category.name}
            title="Related features"
            action={<ArrowLink href={category.path}>{category.overviewLabel}</ArrowLink>}
          />
          <div className="mt-12 grid gap-4 md:grid-cols-3">
            {related.map((f) => (
              <FeatureCard key={f.path} icon={f.icon} tint={category.tint} title={f.name} description={f.tagline} href={f.path} />
            ))}
          </div>
        </Section>
      )}

      {/* 9. Integrations */}
      <IntegrationsStrip tone="sand" />

      {/* 10. FAQs */}
      <Section tone="white" labelledBy="faq-heading">
        <div className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr]">
          <SectionHeading id="faq-heading" eyebrow="FAQ" title={`${feature.name} questions`} size="large" />
          <FAQList items={featureFaqs(feature, category, useCases.map((s) => s.name.toLowerCase()))} />
        </div>
      </Section>

      {/* 11. CTA */}
      <FinalCTA title={`Try ${feature.name} with your team.`} />
    </>
  );
}
