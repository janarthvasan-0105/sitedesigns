import Link from "next/link";
import { Database } from "lucide-react";
import { integrationCategories, popularIntegrations } from "@/content/integrations";
import { isLive } from "@/content/registry";
import { site } from "@/content/site";
import type { Integration, IntegrationDetail, QA } from "@/content/types";
import { ALL_INTEGRATIONS_PATH, categoryInSentence, categoryNamesFor } from "@/components/integrations/IntegrationDirectory";
import { ConnectionLockup, ConnectionPreview } from "@/components/integrations/IntegrationVisuals";
import { FinalCTA } from "@/components/sections/FinalCTA";
import { PageHero } from "@/components/sections/PageHero";
import { ArrowLink, ButtonLink } from "@/components/ui/Button";
import { FeatureCard } from "@/components/ui/Cards";
import { Copy } from "@/components/ui/Copy";
import { FAQList } from "@/components/ui/FAQ";
import { IntegrationCard } from "@/components/ui/IntegrationTile";
import { Placeholder } from "@/components/ui/Placeholder";
import { Section, SectionHeading } from "@/components/ui/Section";
import { CheckList, Steps } from "@/components/ui/Steps";
import { isDraft } from "@/lib/draft";

const RELATED_COUNT = 4;

/** "A Salesforce user" -> "a Salesforce user"; leaves acronyms such as "API access" alone. */
function lowerFirst(text: string) {
  return /^[A-Z][a-z]/.test(text) ? text.charAt(0).toLowerCase() + text.slice(1) : text;
}

/**
 * FAQs built from page data, so answers never say more than the sections above them.
 * A list that still holds draft ("TODO: ") items is not joined into an answer, where
 * the marker would land mid-sentence and print raw.
 */
function integrationFaqs(integration: Integration, detail: IntegrationDetail): QA[] {
  const derived: QA[] = [];
  if (detail.setup.length > 0 && !detail.setup.some(isDraft)) {
    derived.push([`How do I set up the ${integration.name} integration?`, detail.setup.join(" ")]);
  }
  if (detail.requirements.length > 0 && !detail.requirements.some(isDraft)) {
    derived.push([
      `What do I need before connecting ${integration.name}?`,
      `Before you connect ${integration.name}, check these requirements: ${detail.requirements.map(lowerFirst).join("; ")}.`,
    ]);
  }
  const seen = new Set(detail.faqs.map(([question]) => question));
  return [...derived.filter(([question]) => !seen.has(question)), ...detail.faqs];
}

/**
 * Related integrations (handoff Template E): partners that share a category
 * (most shared first); only when none do, other partners. Live pages only.
 */
function relatedIntegrations(integration: Integration) {
  const candidates = popularIntegrations.filter((i) => i.slug !== integration.slug && isLive(i.path));
  const shared = (i: Integration) => i.categories.filter((c) => integration.categories.includes(c)).length;
  const sharing = candidates.filter((i) => shared(i) > 0).sort((a, b) => shared(b) - shared(a));
  return sharing.length > 0
    ? { items: sharing.slice(0, RELATED_COUNT), sharesCategory: true }
    : { items: candidates.slice(0, RELATED_COUNT), sharesCategory: false };
}

function relatedDescription(name: string, categoryNames: string[], sharesCategory: boolean) {
  if (!sharesCategory || categoryNames.length === 0) return `Other popular integrations to connect alongside ${name}.`;
  return `More integrations for ${categoryNames.join(" and ")}, alongside ${name}.`;
}

/**
 * Template E, individual integration page (handoff section 7).
 * Sections: name and logos, what the connection enables, synced data and
 * actions, setup steps, example workflow, requirements and limitations,
 * related integrations, FAQs, CTA.
 */
export function IntegrationDetailTemplate({ integration, detail }: { integration: Integration; detail: IntegrationDetail }) {
  const categories = integrationCategories.filter((c) => integration.categories.includes(c.id) && isLive(c.path));
  const { items: related, sharesCategory } = relatedIntegrations(integration);

  return (
    <>
      {/* 1. Name and logos */}
      <PageHero
        path={integration.path}
        eyebrow={<ConnectionLockup integration={integration} />}
        title={`${integration.name} integration`}
        lead={detail.summary}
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
        aside={<ConnectionPreview integration={integration} />}
      >
        {categories.length > 0 && (
          <div className="mt-8 flex flex-wrap items-center gap-2 type-small">
            <span className="text-muted">Listed in</span>
            {categories.map((category) => (
              <Link
                key={category.id}
                href={category.path}
                className="inline-flex h-10 items-center rounded-full bg-white px-4 font-semibold text-ink-2 ring-1 ring-line-strong transition-[box-shadow,color] hover:text-ink hover:ring-ink"
              >
                {category.name}
              </Link>
            ))}
          </div>
        )}
      </PageHero>

      {/* 2. What the connection enables */}
      <Section tone="white" labelledBy="enables-heading">
        <SectionHeading
          id="enables-heading"
          eyebrow="What it enables"
          title={`What connecting ${integration.name} lets you do`}
          description={integration.tagline}
        />
        <div className="mt-12 grid gap-4 md:grid-cols-3">
          {detail.enables.map(([title, description], index) => (
            <FeatureCard key={title} meta={String(index + 1).padStart(2, "0")} title={title} description={description} />
          ))}
        </div>
      </Section>

      {/* 3. Key synced data and supported actions */}
      <Section tone="sand" labelledBy="data-heading">
        <SectionHeading
          id="data-heading"
          eyebrow="Data and actions"
          title="Synced data and supported actions"
          description={`What moves between ${site.name} and ${integration.name}, and what you can do once they are connected.`}
        />
        <div className="mt-12 grid gap-6 lg:grid-cols-2">
          <div className="rounded-[var(--radius-panel)] border border-line bg-white p-7 md:p-9">
            <h3 className="type-title">Key synced data</h3>
            <ul className="mt-6 grid gap-3 sm:grid-cols-2">
              {detail.syncedData.map((item) => (
                <li key={item} className="flex items-center gap-3 rounded-2xl border border-line bg-paper px-4 py-3">
                  <span className="flex size-8 shrink-0 items-center justify-center rounded-lg bg-tint-sky text-tint-sky-fg">
                    <Database aria-hidden="true" className="size-4" />
                  </span>
                  <span className="font-medium text-ink-2">
                    <Copy>{item}</Copy>
                  </span>
                </li>
              ))}
            </ul>
          </div>
          <div className="on-dark rounded-[var(--radius-panel)] bg-ink p-7 text-white md:p-9">
            <h3 className="type-title text-white">Supported actions</h3>
            <CheckList dark className="mt-6" items={detail.actions} />
          </div>
        </div>
      </Section>

      {/* 4. Setup steps */}
      <Section tone="ink" labelledBy="setup-heading">
        <SectionHeading
          id="setup-heading"
          dark
          eyebrow="Setup"
          title={`Set up ${integration.name} in ${detail.setup.length} steps`}
          description={`How to connect ${integration.name} to ${site.name}.`}
        />
        <Steps dark className="mt-12" items={detail.setup.map((step) => [step, ""] as const)} />
      </Section>

      {/* 5. Example workflow */}
      <Section tone="white" labelledBy="workflow-heading">
        <div className="grid gap-12 lg:grid-cols-[0.85fr_1.15fr] lg:gap-16">
          <div className="lg:sticky lg:top-28 lg:self-start">
            <SectionHeading
              id="workflow-heading"
              eyebrow="Example workflow"
              title={`${integration.name} and ${site.name}, step by step`}
              description="One example of how a team might use the integration day to day. Your own workflow can look different."
            />
          </div>
          <ol className="relative">
            {detail.workflow.map((step, index) => {
              const last = index === detail.workflow.length - 1;
              return (
                <li key={step} className="relative flex gap-5 pb-6 last:pb-0">
                  {!last && <span aria-hidden="true" className="absolute top-12 bottom-0 left-[1.4375rem] w-0.5 bg-line" />}
                  <span
                    aria-hidden="true"
                    className={
                      last
                        ? "relative flex size-12 shrink-0 items-center justify-center rounded-full bg-brand-500 font-display font-bold text-ink"
                        : "relative flex size-12 shrink-0 items-center justify-center rounded-full bg-ink font-display font-bold text-white"
                    }
                  >
                    {index + 1}
                  </span>
                  <div className="flex-1 rounded-[var(--radius-card)] border border-line bg-paper p-5 md:p-6">
                    <p className="kicker kicker-sm">
                      {index === 0 ? "Start" : last ? "Outcome" : `Step ${index + 1}`}
                    </p>
                    <p className="mt-1.5 type-body font-medium text-ink">
                      <Copy>{step}</Copy>
                    </p>
                  </div>
                </li>
              );
            })}
          </ol>
        </div>
      </Section>

      {/* 6. Requirements and limitations */}
      <Section tone="paper" labelledBy="requirements-heading">
        <div className="grid gap-10 lg:grid-cols-[0.85fr_1.15fr] lg:gap-16">
          <SectionHeading
            id="requirements-heading"
            eyebrow="Before you start"
            title="Requirements and limitations"
            description={`Check these before you connect ${integration.name}, and confirm anything not listed with our team.`}
          />
          <div className="grid gap-5">
            <div className="rounded-[var(--radius-panel)] border border-line bg-white p-7 md:p-9">
              <h3 className="type-title">Requirements</h3>
              <CheckList className="mt-6" items={detail.requirements} />
            </div>
            <Placeholder
              label="Limitations: confirm with the product team"
              note={`List any known limitations of the ${integration.name} integration here, such as sync frequency, object or field restrictions and plan availability, once the product team has confirmed them.`}
            />
          </div>
        </div>
      </Section>

      {/* 7. Related integrations */}
      {related.length > 0 && (
        <Section tone="sand" labelledBy="related-heading">
          <SectionHeading
            id="related-heading"
            eyebrow="Related"
            title="Related integrations"
            description={relatedDescription(integration.name, categories.map(categoryInSentence), sharesCategory)}
            action={isLive(ALL_INTEGRATIONS_PATH) ? <ArrowLink href={ALL_INTEGRATIONS_PATH}>Browse all integrations</ArrowLink> : undefined}
          />
          <ul className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {related.map((item) => (
              <li key={item.slug}>
                <IntegrationCard integration={item} categoryNames={categoryNamesFor(item)} />
              </li>
            ))}
          </ul>
        </Section>
      )}

      {/* 8. FAQs */}
      <Section tone="white" labelledBy="faq-heading">
        <div className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr]">
          <div>
            <SectionHeading id="faq-heading" eyebrow="FAQ" title={`${integration.name} integration questions`} />
            {isLive("/support/") && (
              <ArrowLink href="/support/" className="mt-6">
                Contact support
              </ArrowLink>
            )}
          </div>
          <FAQList items={integrationFaqs(integration, detail)} />
        </div>
      </Section>

      {/* 9. CTA */}
      <FinalCTA
        title={`Connect ${integration.name} to ${site.name}.`}
        description={`Create an account to set up the ${integration.name} integration, or talk to our team about your requirements.`}
      />
    </>
  );
}
