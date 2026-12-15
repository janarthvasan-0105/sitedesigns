import { developerPages } from "@/content/integrations";
import { isLive } from "@/content/registry";
import { site } from "@/content/site";
import type { ContentPage } from "@/content/types";
import { BlockRenderer, blockTones } from "@/components/blocks/BlockRenderer";
import { CodeBlock } from "@/components/integrations/CodeBlock";
import { tintAt } from "@/components/ui/Icon";
import { FinalCTA } from "@/components/sections/FinalCTA";
import { PageHero } from "@/components/sections/PageHero";
import { ArrowLink, ButtonLink } from "@/components/ui/Button";
import { FeatureCard } from "@/components/ui/Cards";
import { Section, SectionHeading } from "@/components/ui/Section";

const DOCS_PATH = "/developers/documentation/";

/**
 * Developer page (/developers/<slug>/): API, documentation, webhooks, MCP and
 * developer resources. Sections: hero with an illustrative code sample, content
 * blocks, more developer pages, CTA.
 */
export function DeveloperTemplate({ page }: { page: ContentPage }) {
  const others = developerPages.filter((p) => p.slug !== page.slug && isLive(p.path));
  const docsUrl = site.links.developerDocs;
  const isDocsPage = page.path === DOCS_PATH;

  // Blocks alternate white and sand over the blocks that render; follow the last one with the other tone.
  const lastBlockTone = blockTones(page.blocks).filter((tone) => tone !== null).at(-1);
  const moreTone = lastBlockTone === "white" ? "sand" : "white";

  return (
    <>
      {/* Hero */}
      <PageHero
        path={page.path}
        eyebrow={page.eyebrow}
        title={page.headline}
        lead={page.lead}
        actions={
          <>
            {isDocsPage && docsUrl ? (
              <ButtonLink href={docsUrl} size="lg" arrow>
                Open documentation
                <span className="sr-only"> (opens in a new tab)</span>
              </ButtonLink>
            ) : (
              <ButtonLink href="/signup/" size="lg" arrow>
                Get Started
              </ButtonLink>
            )}
            {!isDocsPage && isLive(DOCS_PATH) ? (
              <ButtonLink href={DOCS_PATH} variant="secondary" size="lg">
                Documentation
              </ButtonLink>
            ) : (
              <ButtonLink href="/contact-sales/" variant="secondary" size="lg">
                Contact sales
              </ButtonLink>
            )}
          </>
        }
        aside={page.code ? <CodeBlock code={page.code} /> : undefined}
      />

      {/* Content */}
      <BlockRenderer blocks={page.blocks} />

      {/* More for developers */}
      {others.length > 0 && (
        <Section tone={moreTone} labelledBy="more-developers-heading">
          <SectionHeading
            id="more-developers-heading"
            eyebrow="Developers"
            title="More for developers"
            action={isLive("/developers/") ? <ArrowLink href="/developers/">Developers overview</ArrowLink> : undefined}
          />
          <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {others.map((other) => (
              <FeatureCard
                key={other.slug}
                icon={other.icon}
                tint={tintAt(developerPages.indexOf(other))}
                title={other.name}
                description={other.headline}
                href={other.path}
              />
            ))}
          </div>
        </Section>
      )}

      {/* CTA */}
      <FinalCTA
        title={`Start building with ${site.name}.`}
        description="Create an account to get started, or talk to our team about API access and your integration plans."
        secondary={{ label: "Contact sales", href: "/contact-sales/" }}
      />
    </>
  );
}
