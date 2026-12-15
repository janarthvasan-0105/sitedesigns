import { developerPages, findDeveloperPage, popularIntegrations } from "@/content/integrations";
import { isLive } from "@/content/registry";
import { site } from "@/content/site";
import { CodeBlock } from "@/components/integrations/CodeBlock";
import {
  ALL_INTEGRATIONS_PATH,
  CategoryCards,
  IntegrationCategoryPills,
  SearchEmptyLinks,
  categoryNamesFor,
  liveIntegrations,
  searchCards,
  searchIndex,
} from "@/components/integrations/IntegrationDirectory";
import { IntegrationSearchField, IntegrationSearchProvider, IntegrationSearchResults } from "@/components/integrations/IntegrationSearch";
import { HubVisual } from "@/components/integrations/IntegrationVisuals";
import { FinalCTA } from "@/components/sections/FinalCTA";
import { PageHero } from "@/components/sections/PageHero";
import { ArrowLink } from "@/components/ui/Button";
import { LinkRow } from "@/components/ui/Cards";
import { IntegrationCard } from "@/components/ui/IntegrationTile";
import { Section, SectionHeading } from "@/components/ui/Section";

const RESULTS_ID = "integration-results";

/**
 * Template E, directory page: the integrations hub (/integrations/).
 * Sections: hero with search and category filters, categories, featured
 * integrations, full listing grid, developer ecosystem, CTA.
 */
export function IntegrationsHubTemplate() {
  const all = liveIntegrations();
  const featured = popularIntegrations.filter((i) => isLive(i.path)).slice(0, 8);
  const devPages = developerPages.filter((p) => isLive(p.path));
  const apiSample = findDeveloperPage("api")?.code;
  const allLive = isLive(ALL_INTEGRATIONS_PATH);

  return (
    <IntegrationSearchProvider index={searchIndex(all)} resultsId={RESULTS_ID}>
      {/* 1-2. Hero, search and category filters */}
      <PageHero
        path="/integrations/"
        eyebrow="Integrations"
        title={<>Connect {site.name} to the tools your team already uses.</>}
        lead="Keep your CRM, mailboxes, marketing and workflow tools in step with prospecting and outreach, or build exactly what you need with the API, webhooks and MCP."
        aside={<HubVisual items={featured} />}
      >
        <IntegrationSearchField className="mt-9" />
        <IntegrationCategoryPills className="mt-8" />
      </PageHero>

      {/* 2. Categories */}
      <Section tone="white" labelledBy="categories-heading">
        <SectionHeading
          id="categories-heading"
          eyebrow="Categories"
          title="Browse integrations by category"
          description="Each category page lists the connections for that part of your stack."
          action={allLive ? <ArrowLink href={ALL_INTEGRATIONS_PATH}>Browse all integrations</ArrowLink> : undefined}
        />
        <CategoryCards className="mt-12" showAll />
      </Section>

      {/* 3. Featured integrations */}
      {featured.length > 0 && (
        <Section tone="sand" labelledBy="featured-heading">
          <SectionHeading
            id="featured-heading"
            eyebrow="Popular"
            title="Popular integrations"
            description="Connect your CRM, mailboxes, messaging and no-code automation tools."
          />
          <ul className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {featured.map((integration) => (
              <li key={integration.slug}>
                <IntegrationCard integration={integration} categoryNames={categoryNamesFor(integration)} />
              </li>
            ))}
          </ul>
        </Section>
      )}

      {/* 4. Full listing, filtered by the hero search */}
      <Section tone="white" labelledBy="directory-heading">
        <SectionHeading
          id="directory-heading"
          eyebrow="Directory"
          title="The full directory"
          description="Partner integrations and developer tools in one list. Use the search above to filter it."
        />
        <IntegrationSearchResults className="mt-10" cards={searchCards(all)} empty={<SearchEmptyLinks showAll />} />
      </Section>

      {/* Developer ecosystem */}
      {devPages.length > 0 && (
        <Section tone="ink" labelledBy="developers-heading">
          <div className="grid items-center gap-12 lg:grid-cols-[1fr_1.1fr] lg:gap-16">
            <div>
              <SectionHeading
                id="developers-heading"
                dark
                eyebrow="Developer ecosystem"
                title="Build the integration you need"
                description={`Use the API, webhooks and MCP to connect ${site.name} to internal tools, data pipelines and AI assistants.`}
              />
              <ul className="mt-10 grid gap-3">
                {devPages.map((page) => (
                  <li key={page.slug}>
                    <LinkRow href={page.path} title={page.name} description={page.headline} />
                  </li>
                ))}
              </ul>
              {isLive("/developers/") && (
                <ArrowLink href="/developers/" dark className="mt-8">
                  Developers overview
                </ArrowLink>
              )}
            </div>
            {apiSample && <CodeBlock code={apiSample} title="Enrich a contact" />}
          </div>
        </Section>
      )}

      {/* 5. CTA */}
      <FinalCTA
        title="Find the right connection for your stack."
        description="Browse the full directory, or talk to our team about the tools you use and what you need them to do."
        primary={allLive ? { label: "Browse all integrations", href: ALL_INTEGRATIONS_PATH } : undefined}
        secondary={{ label: "Contact sales", href: "/contact-sales/" }}
      />
    </IntegrationSearchProvider>
  );
}
