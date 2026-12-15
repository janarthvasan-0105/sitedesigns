import { ArrowRight } from "lucide-react";
import { developerPages } from "@/content/integrations";
import { isLive } from "@/content/registry";
import { site } from "@/content/site";
import type { ContentPage } from "@/content/types";
import { CodeCaption, CodeSnippet, type CodeSample } from "@/components/integrations/CodeBlock";
import { CodeTabs, type CodeTab } from "@/components/integrations/CodeTabs";
import { tintAt } from "@/components/ui/Icon";
import { FinalCTA } from "@/components/sections/FinalCTA";
import { PageHero } from "@/components/sections/PageHero";
import { ArrowLink, ButtonLink } from "@/components/ui/Button";
import { FeatureCard } from "@/components/ui/Cards";
import { TintIcon } from "@/components/ui/Icon";
import { PlaceholderBadge } from "@/components/ui/Placeholder";
import { Section, SectionHeading } from "@/components/ui/Section";

/** Short "what it is for" labels for the build-path cards. */
const PATH_HINTS: Record<string, string> = {
  api: "Request data and actions",
  webhooks: "Receive events",
  mcp: "Connect AI tools",
};

/** Which way data flows for each build path. Copy restates the developer pages' own content. */
const FLOWS: Record<string, { from: string; via: string; to: string; text: string }> = {
  api: {
    from: "Your application",
    via: "Request",
    to: site.name,
    text: "Call the API from your own code to search, enrich and update records when you need them.",
  },
  webhooks: {
    from: site.name,
    via: "Event",
    to: "Your endpoint",
    text: "Get notified when replies arrive, meetings are booked or records change, and react in your own systems.",
  },
  mcp: {
    from: "AI assistant or agent",
    via: "MCP",
    to: site.name,
    text: "Let AI tools research accounts and prepare outreach with your workspace data, within the permissions you grant.",
  },
};

type BuildPath = ContentPage & { code: CodeSample };

/**
 * Developers hub (/developers/).
 * Sections: hero with illustrative code, build paths, how they fit together,
 * documentation and resources, CTA.
 */
export function DevelopersHubTemplate() {
  const pages = developerPages.filter((p) => isLive(p.path));
  const buildPaths = pages.filter((p): p is BuildPath => p.code !== undefined);
  const resources = pages.filter((p) => p.code === undefined);
  const docsUrl = site.links.developerDocs;

  const tabs: CodeTab[] = buildPaths.map((page) => ({
    id: page.slug,
    label: page.name,
    language: page.code.language,
    panel: (
      <>
        <CodeSnippet code={page.code} />
        <CodeCaption label={page.code.label} />
      </>
    ),
  }));

  return (
    <>
      {/* Hero */}
      <PageHero
        path="/developers/"
        eyebrow="Developers"
        title={<>Build on {site.name} with the API, webhooks and MCP.</>}
        lead="Bring search, enrichment and engagement data into your own applications, react to events as they happen, and give AI assistants access to go-to-market context."
        actions={
          <>
            {isLive("/developers/api/") && (
              <ButtonLink href="/developers/api/" size="lg" arrow>
                Explore the API
              </ButtonLink>
            )}
            {isLive("/developers/documentation/") && (
              <ButtonLink href="/developers/documentation/" variant="secondary" size="lg">
                Documentation
              </ButtonLink>
            )}
          </>
        }
        aside={tabs.length > 0 ? <CodeTabs tabs={tabs} label="Illustrative code examples" /> : undefined}
      />

      {/* Build paths */}
      <Section tone="white" labelledBy="paths-heading">
        <SectionHeading
          id="paths-heading"
          eyebrow="Build"
          title="Choose how you build"
          description="Connect your own systems in the way that fits: pull data on request, receive events as they happen or work from AI tools."
          action={isLive("/integrations/") ? <ArrowLink href="/integrations/">Prefer no-code? Browse integrations</ArrowLink> : undefined}
        />
        <div className="mt-12 grid gap-4 md:grid-cols-3">
          {buildPaths.map((page, index) => (
            <FeatureCard
              key={page.slug}
              icon={page.icon}
              tint={tintAt(index)}
              meta={PATH_HINTS[page.slug]}
              title={page.name}
              description={page.lead}
              href={page.path}
            />
          ))}
        </div>
      </Section>

      {/* How the pieces fit together */}
      {buildPaths.some((page) => FLOWS[page.slug]) && (
        <Section tone="ink" labelledBy="flows-heading">
          <SectionHeading
            id="flows-heading"
            dark
            eyebrow="How it fits together"
            title="Data flows the way you need it to"
            description="Each option moves information in a different direction, and you can combine them."
          />
          <ul className="mt-12 grid gap-4">
            {buildPaths.map((page) => {
              const flow = FLOWS[page.slug];
              if (!flow) return null;
              return (
                <li
                  key={page.slug}
                  className="grid gap-6 rounded-[var(--radius-card)] bg-ink-soft p-6 ring-1 ring-white/10 md:p-8 lg:grid-cols-[minmax(0,0.6fr)_minmax(0,1.1fr)_minmax(0,1.2fr)] lg:items-center lg:gap-10"
                >
                  <div className="flex items-center gap-4">
                    <TintIcon name={page.icon} tint="sand" />
                    <h3 className="type-title text-white">{page.name}</h3>
                  </div>
                  <div>
                    <p className="sr-only">
                      {flow.from} to {flow.to}
                    </p>
                    <div aria-hidden="true" className="flex flex-wrap items-center gap-2">
                      <span className="rounded-full bg-white/[0.08] px-3.5 py-2 type-small font-semibold text-white ring-1 ring-white/15">{flow.from}</span>
                      <span className="flex items-center gap-1.5 px-1 kicker kicker-sm text-brand-300">
                        <span className="h-px w-5 bg-brand-300/60" />
                        {flow.via}
                        <ArrowRight className="size-3.5" />
                      </span>
                      <span className="rounded-full bg-brand-500 px-3.5 py-2 type-small font-semibold text-ink">{flow.to}</span>
                    </div>
                  </div>
                  <div>
                    <p className="leading-relaxed text-white/70">{flow.text}</p>
                    <ArrowLink href={page.path} dark className="mt-3">
                      More about {page.name}
                    </ArrowLink>
                  </div>
                </li>
              );
            })}
          </ul>
        </Section>
      )}

      {/* Documentation and resources */}
      <Section tone="sand" labelledBy="docs-heading">
        <div className="grid gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
          <div>
            <SectionHeading
              id="docs-heading"
              eyebrow="Documentation"
              title="Reference, guides and resources"
              description="Full reference documentation lives on a dedicated documentation site. Start with the overview pages here."
            />
            <div className="mt-8 flex flex-wrap items-center gap-4">
              {docsUrl ? (
                <ButtonLink href={docsUrl} arrow>
                  Open developer documentation
                  <span className="sr-only"> (opens in a new tab)</span>
                </ButtonLink>
              ) : (
                <PlaceholderBadge>Documentation site URL not configured</PlaceholderBadge>
              )}
            </div>
          </div>
          {resources.length > 0 && (
            <div className="grid content-start gap-4 sm:grid-cols-2">
              {resources.map((page, index) => (
                <FeatureCard
                  key={page.slug}
                  icon={page.icon}
                  tint={tintAt(index + 3)}
                  title={page.name}
                  description={page.lead}
                  href={page.path}
                />
              ))}
            </div>
          )}
        </div>
      </Section>

      {/* CTA */}
      <FinalCTA
        title={`Start building with ${site.name}.`}
        description="Create an account to get started, or talk to our team about API access and your integration plans."
        secondary={{ label: "Contact sales", href: "/contact-sales/" }}
      />
    </>
  );
}
