import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { platformCategories } from "@/content/platform";
import { isLive } from "@/content/registry";
import { site } from "@/content/site";
import type { Feature, Pair, PlatformCategory } from "@/content/types";
import { IndexPanel } from "@/components/ui/IndexPanel";
import { FinalCTA } from "@/components/sections/FinalCTA";
import { IntegrationsStrip } from "@/components/sections/IntegrationsStrip";
import { PageHero } from "@/components/sections/PageHero";
import { ArrowLink, ButtonLink } from "@/components/ui/Button";
import { TintIcon } from "@/components/ui/Icon";
import { Section, SectionHeading } from "@/components/ui/Section";
import { Steps } from "@/components/ui/Steps";

const PATH = "/platform/";

// ---------------------------------------------------------------------------
// Platform overview
// ---------------------------------------------------------------------------

/** "a", "a and b", "a, b and c" */
function joinNames(names: readonly string[]) {
  return names.length < 2 ? names.join("") : `${names.slice(0, -1).join(", ")} and ${names[names.length - 1]}`;
}

/** End-to-end journey. Each step names the categories that power it, read from platform data. */
const journey: readonly { title: string; categories: readonly string[]; text: string }[] = [
  {
    title: "Find",
    categories: ["sales-intelligence", "inbound"],
    text: "search for best-fit companies and contacts, see which accounts are showing interest and prioritise them by buying signals.",
  },
  {
    title: "Enrich",
    categories: ["data-enrichment"],
    text: "fill gaps, verify details and keep records current, so lists and CRM fields are complete before outreach starts.",
  },
  {
    title: "Engage",
    categories: ["sales-engagement", "ai"],
    text: "research prospects, draft personalised messages and run multichannel sequences that follow up on schedule.",
  },
  {
    title: "Measure",
    categories: ["analytics"],
    text: "track activity, pipeline and conversations to see what is working, then refine the next play.",
  },
];

function journeySteps(categories: readonly PlatformCategory[]): Pair[] {
  return journey.map(({ title, categories: ids, text }) => {
    const names = ids.flatMap((id) => categories.find((c) => c.id === id)?.name ?? []);
    const description = names.length > 0 ? `With ${joinNames(names)}, ${text}` : `${text.charAt(0).toUpperCase()}${text.slice(1)}`;
    return [title, description];
  });
}

/** One large card per category: overview link, positioning and every live feature link. */
function CategoryPanel({ category, features }: { category: PlatformCategory; features: readonly Feature[] }) {
  const headingId = `${category.id}-heading`;
  const overviewLive = isLive(category.path);

  return (
    <article id={category.id} aria-labelledby={headingId} className="rounded-[var(--radius-panel)] border border-line bg-paper p-6 md:p-8 lg:p-10">
      <div className="grid gap-8 lg:grid-cols-[minmax(0,0.85fr)_minmax(0,2fr)] lg:gap-12">
        <div className="flex flex-col">
          <TintIcon name={category.icon} tint={category.tint} size="lg" />
          <h3 id={headingId} className="mt-6 type-display-5">
            {overviewLive ? (
              <Link href={category.path} className="underline-offset-4 hover:underline">
                {category.name}
              </Link>
            ) : (
              category.name
            )}
          </h3>
          <p className="mt-3 font-semibold text-ink-2">{category.tagline}</p>
          <p className="mt-3 leading-relaxed text-muted">{category.summary}</p>
          {overviewLive && (
            <ArrowLink href={category.path} className="mt-6 self-start lg:mt-auto lg:pt-8">
              {category.overviewLabel}
            </ArrowLink>
          )}
        </div>

        {features.length > 0 && (
          <div>
            <p className="kicker kicker-sm">
              {features.length} {features.length === 1 ? "capability" : "capabilities"}
            </p>
            <ul className="mt-4 grid gap-2 sm:grid-cols-2 xl:grid-cols-3">
              {features.map((feature) => (
                <li key={feature.path}>
                  <Link
                    href={feature.path}
                    className="group flex h-full items-start gap-3 rounded-2xl border border-line bg-white p-3.5 transition-[border-color,box-shadow] duration-200 hover:border-line-strong hover:shadow-card sm:p-4"
                  >
                    <TintIcon name={feature.icon} tint={category.tint} size="sm" />
                    <span className="min-w-0 flex-1">
                      <span className="flex items-start justify-between gap-2 leading-snug font-semibold">
                        {feature.name}
                        <ArrowUpRight
                          aria-hidden="true"
                          className="mt-0.5 size-4 shrink-0 text-line-strong transition-[color,transform] duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-ink"
                        />
                      </span>
                      <span className="mt-1 hidden type-small text-muted sm:block">{feature.tagline}</span>
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>
    </article>
  );
}

/**
 * Platform overview (/platform/). Hero, a capability directory with one large
 * card per category, the end-to-end journey, integrations and the final CTA.
 */
export function PlatformOverviewTemplate() {
  const categories = platformCategories
    .map((category) => ({ category, features: category.features.filter((f) => isLive(f.path)) }))
    .filter(({ category, features }) => isLive(category.path) || features.length > 0);
  const featureCount = categories.reduce((total, { features }) => total + features.length, 0);

  return (
    <>
      {/* Hero */}
      <PageHero
        path={PATH}
        eyebrow="Platform overview"
        title="Find, enrich, engage and measure in one connected platform."
        lead={`${site.name} brings sales intelligence, data enrichment, multichannel engagement, AI assistance, inbound conversion and analytics together. Start with a category overview, or go straight to the capability you need.`}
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
        aside={
          <IndexPanel
            id="category-index-title"
            title="Jump to a category"
            items={categories.map(({ category, features }) => ({
              href: `#${category.id}`,
              name: category.name,
              meta: features.length > 0 ? `${features.length} ${features.length === 1 ? "capability" : "capabilities"}` : undefined,
              icon: category.icon,
              tint: category.tint,
            }))}
          />
        }
      />

      {/* Capability directory */}
      <Section tone="white" labelledBy="directory-heading">
        <SectionHeading
          id="directory-heading"
          eyebrow="Capability directory"
          title="Every capability, organised by what it helps you do"
          description={`${categories.length} categories and ${featureCount} capabilities. Open a category for the full picture, or pick a capability to see how it works.`}
        />
        <div className="mt-12 space-y-6">
          {categories.map(({ category, features }) => (
            <CategoryPanel key={category.id} category={category} features={features} />
          ))}
        </div>
      </Section>

      {/* How the platform connects */}
      <Section tone="ink" labelledBy="journey-heading">
        <SectionHeading
          id="journey-heading"
          dark
          eyebrow="How it connects"
          title="One workflow, from first search to measured results"
          description="Each part of the platform shares the same contact and company records, so work moves from one step to the next."
        />
        <Steps items={journeySteps(platformCategories)} dark className="mt-12" />
      </Section>

      {/* Integrations */}
      <IntegrationsStrip />

      {/* Final CTA */}
      <FinalCTA title="See the whole platform in action." />
    </>
  );
}
