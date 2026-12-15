import Link from "next/link";
import { platformCategories, resolveCapability } from "@/content/platform";
import { isLive } from "@/content/registry";
import { site } from "@/content/site";
import { findSolution } from "@/content/solutions";
import type { ProductMock, QA, Solution, SolutionGroup } from "@/content/types";
import { FinalCTA } from "@/components/sections/FinalCTA";
import { IntegrationsStrip } from "@/components/sections/IntegrationsStrip";
import { PageHero } from "@/components/sections/PageHero";
import { ArrowLink, ButtonLink } from "@/components/ui/Button";
import { FeatureCard, SolutionCard } from "@/components/ui/Cards";
import { FAQList } from "@/components/ui/FAQ";
import { TintIcon } from "@/components/ui/Icon";
import { Placeholder, TestimonialPlaceholder } from "@/components/ui/Placeholder";
import { ProductFrame } from "@/components/ui/ProductFrame";
import { Section, SectionHeading } from "@/components/ui/Section";
import { Steps } from "@/components/ui/Steps";

/** "a", "a and b", "a, b and c" */
function joinList(items: readonly string[]) {
  return items.length < 2 ? items.join("") : `${items.slice(0, -1).join(", ")} and ${items[items.length - 1]}`;
}

/** First occurrence of each key, so repeated data references never render twice. */
function uniqueBy<T>(items: readonly T[], key: (item: T) => string): T[] {
  const seen = new Set<string>();
  return items.filter((item) => {
    const k = key(item);
    if (seen.has(k)) return false;
    seen.add(k);
    return true;
  });
}

/** Lower-case a sentence's first letter for use mid-sentence, leaving acronyms ("CRM data") alone. */
function lowerFirst(text: string) {
  return /^[A-Z][a-z]/.test(text) ? `${text.charAt(0).toLowerCase()}${text.slice(1)}` : text;
}

/** Product mock of the first capability's category, so the hero visual matches the audience's core workflow. */
function heroMock(refs: readonly string[]): ProductMock {
  for (const ref of refs) {
    const category = platformCategories.find((c) => c.id === ref || c.features.some((f) => f.slug === ref));
    if (category) return category.mock;
  }
  return "prospects";
}

/** FAQs built from page data only, so answers never claim more than the copy above them. */
function solutionFaqs(solution: Solution, group: SolutionGroup, capabilityNames: readonly string[]): QA[] {
  const faqs: QA[] = [
    [`What is ${site.name} for ${solution.name}?`, `It is one of ${site.name}'s solutions ${group.name.toLowerCase()}. ${solution.summary}`],
  ];
  if (solution.challenges.length > 0) {
    faqs.push([
      "Which challenges is this solution designed around?",
      `It is designed around these challenges: ${solution.challenges.map(lowerFirst).join("; ")}.`,
    ]);
  }
  if (capabilityNames.length > 0) {
    faqs.push([
      `Which ${site.name} capabilities does it use?`,
      `It draws on ${joinList(capabilityNames)}. Each capability has its own page with more detail.`,
    ]);
  }
  faqs.push(
    [
      "Is every capability on this page included in every plan?",
      "Plan details are listed on the pricing page. Contact sales to talk through what your team needs or any specific requirements.",
    ],
    [
      "How can I see it working for my team?",
      `Create an account to explore ${site.name}, or book a demo to talk through how the workflow on this page could fit your team.`,
    ],
  );
  return faqs;
}

/**
 * Template D: solution page for a team, use case, business size or industry
 * (handoff section 7). Sections: audience hero, problem statement, relevant
 * capabilities, example workflow, benefits, suggested use cases, integrations,
 * customer proof, FAQs, CTA.
 */
export function SolutionTemplate({ solution, group }: { solution: Solution; group: SolutionGroup }) {
  const capabilities = uniqueBy(
    solution.capabilities.map((ref) => resolveCapability(ref)).filter((c) => isLive(c.path)),
    (c) => c.path,
  );
  const related = uniqueBy(
    (solution.related ?? []).flatMap((slug) => {
      const match = findSolution(slug);
      return match && match.solution.path !== solution.path && isLive(match.solution.path) ? [match] : [];
    }),
    (match) => match.solution.path,
  );
  const groupLive = isLive(group.path);

  return (
    <>
      {/* 1. Audience hero */}
      <PageHero
        path={solution.path}
        eyebrow={
          groupLive ? (
            <Link href={group.path} className="inline-flex items-center gap-3 type-small font-semibold text-ink-2 underline-offset-4 hover:underline">
              <TintIcon name={solution.icon} tint={group.tint} size="sm" />
              {group.name}
            </Link>
          ) : (
            <span className="inline-flex items-center gap-3 type-small font-semibold text-ink-2">
              <TintIcon name={solution.icon} tint={group.tint} size="sm" />
              {group.name}
            </span>
          )
        }
        title={
          <>
            <span className="kicker mb-5 block text-ink-2">{solution.name}</span>{" "}
            {solution.headline}
          </>
        }
        lead={solution.summary}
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
        aside={<ProductFrame mock={heroMock(solution.capabilities)} label={`${solution.name} interface preview`} />}
      />

      {/* 2. Audience and problem statement */}
      {solution.challenges.length > 0 && (
        <Section tone="white" labelledBy="challenge-heading">
          <div className="grid gap-10 lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)] lg:gap-16">
            <div>
              <SectionHeading
                id="challenge-heading"
                eyebrow="The challenge"
                title="What gets in the way"
                description="The problems this solution is designed around, and where the platform comes in."
              />
              {capabilities.length > 0 && (
                <ArrowLink href="#capabilities" className="mt-8">
                  See the capabilities that help
                </ArrowLink>
              )}
            </div>
            <ol className="grid content-start gap-4">
              {solution.challenges.map((challenge, index) => (
                <li key={challenge} className="flex items-start gap-5 rounded-[var(--radius-card)] border border-line bg-paper p-6 md:p-7">
                  <span
                    aria-hidden="true"
                    className="flex size-10 shrink-0 items-center justify-center rounded-full bg-white font-display type-small font-bold text-brand-700 ring-1 ring-line"
                  >
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <p className="pt-1.5 type-display-6">{challenge}</p>
                </li>
              ))}
            </ol>
          </div>
        </Section>
      )}

      {/* 3. Relevant platform capabilities */}
      {capabilities.length > 0 && (
        <Section tone={solution.challenges.length > 0 ? "paper" : "white"} id="capabilities" labelledBy="capabilities-heading">
          <SectionHeading
            id="capabilities-heading"
            eyebrow="Capabilities"
            title="The capabilities behind it"
            description={`The parts of ${site.name} this solution draws on. Open any capability to see how it works.`}
            action={isLive("/platform/") ? <ArrowLink href="/platform/">Explore the platform</ArrowLink> : undefined}
          />
          <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {capabilities.map((capability) => (
              <FeatureCard
                key={capability.path}
                icon={capability.icon}
                tint={capability.tint}
                meta={capability.categoryName}
                title={capability.name}
                description={capability.description}
                href={capability.path}
              />
            ))}
          </div>
        </Section>
      )}

      {/* 4. Example workflow */}
      <Section tone="ink" labelledBy="workflow-heading">
        <SectionHeading
          id="workflow-heading"
          dark
          eyebrow="Example workflow"
          title="How it comes together"
          description="A typical sequence of steps. Adapt each one to your own process."
        />
        <Steps items={group.workflow} dark className="mt-12" />
      </Section>

      {/* 5. Benefits */}
      {solution.benefits.length > 0 && (
        <Section tone="white" labelledBy="benefits-heading">
          <SectionHeading id="benefits-heading" eyebrow="Benefits" title="What your team gains" />
          <dl className="mt-12 grid gap-4 md:grid-cols-3">
            {solution.benefits.map(([title, description], index) => (
              <div key={title} className="flex flex-col rounded-[var(--radius-card)] border border-line bg-paper p-6 lg:p-8">
                <dt>
                  <span aria-hidden="true" className="block type-display-4 text-brand-600">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <span className="mt-6 block type-title">{title}</span>
                </dt>
                <dd className="mt-2 leading-relaxed text-muted">{description}</dd>
              </div>
            ))}
          </dl>
        </Section>
      )}

      {/* 6. Suggested use cases */}
      {related.length > 0 && (
        <Section tone="paper" labelledBy="usecases-heading">
          <SectionHeading
            id="usecases-heading"
            eyebrow="Use cases"
            title="Suggested use cases"
            description="Related solutions that pair well with this one."
            action={isLive("/solutions/") ? <ArrowLink href="/solutions/">All solutions</ArrowLink> : undefined}
          />
          <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {related.map(({ solution: item, group: itemGroup }) => (
              <SolutionCard
                key={item.path}
                icon={item.icon}
                tint={itemGroup.tint}
                eyebrow={itemGroup.name}
                title={item.name}
                description={item.headline}
                href={item.path}
              />
            ))}
          </div>
        </Section>
      )}

      {/* 7. Integrations */}
      <IntegrationsStrip />

      {/* 8. Customer proof: approved content only */}
      <Section tone="paper" labelledBy="proof-heading">
        <SectionHeading
          id="proof-heading"
          eyebrow="Customer proof"
          title="Customer stories"
          description="This section shows only verified, approved customer stories."
        />
        <div className="mt-10 grid gap-6 lg:grid-cols-[1.2fr_1fr]">
          <TestimonialPlaceholder />
          <Placeholder
            label="Case study: approved content required"
            note="Add a case study for this audience here. Publish only customer stories that the customer has approved in writing."
          />
        </div>
      </Section>

      {/* 9. FAQs */}
      <Section tone="white" labelledBy="faq-heading">
        <div className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr]">
          <SectionHeading id="faq-heading" eyebrow="FAQ" title={`${solution.name} questions`} size="large" />
          <FAQList items={solutionFaqs(solution, group, capabilities.map((c) => c.name))} />
        </div>
      </Section>

      {/* 10. CTA */}
      <FinalCTA title={`See ${site.name} in action for ${solution.name}.`} />
    </>
  );
}
