import Link from "next/link";
import { isLive } from "@/content/registry";
import { site } from "@/content/site";
import type { IntegrationCategory } from "@/content/types";
import {
  ALL_INTEGRATIONS_PATH,
  CategoryCards,
  IntegrationCategoryPills,
  NeedSomethingElse,
  SearchEmptyLinks,
  categoryInSentence,
  categoryTint,
  countLabel,
  integrationsInCategory,
  liveCategories,
  liveIntegrations,
  searchCards,
  searchIndex,
} from "@/components/integrations/IntegrationDirectory";
import { IntegrationSearchField, IntegrationSearchProvider, IntegrationSearchResults } from "@/components/integrations/IntegrationSearch";
import { FinalCTA } from "@/components/sections/FinalCTA";
import { PageHero } from "@/components/sections/PageHero";
import { TintIcon } from "@/components/ui/Icon";
import { Section, SectionHeading } from "@/components/ui/Section";

const RESULTS_ID = "integration-results";
/** Categories with fewer listings than this get the "Need something else?" block. */
const SMALL_CATEGORY = 4;

/**
 * Template E, directory page: /integrations/all/ (category = null) and the
 * filtered category pages such as /integrations/crm/.
 * Sections: hero with search and category filters, filtered grid (plus a
 * build-or-ask block for small categories), other categories, CTA.
 */
export function IntegrationDirectoryTemplate({ category }: { category: IntegrationCategory | null }) {
  const path = category ? category.path : ALL_INTEGRATIONS_PATH;
  const list = category ? integrationsInCategory(category.id) : liveIntegrations();
  const hasOtherCategories = liveCategories().some((c) => c.id !== category?.id);
  const small = category !== null && list.length < SMALL_CATEGORY;
  const inSentence = category ? categoryInSentence(category) : "";
  const allLive = isLive(ALL_INTEGRATIONS_PATH);

  const eyebrowContent = (
    <>
      <TintIcon name={category ? category.icon : "plug"} tint={category ? categoryTint(category.id) : "sand"} size="sm" />
      Integrations
    </>
  );

  return (
    <IntegrationSearchProvider index={searchIndex(list)} resultsId={RESULTS_ID}>
      {/* 1-2. Hero, search and category filters */}
      <PageHero
        path={path}
        eyebrow={
          isLive("/integrations/") ? (
            <Link href="/integrations/" className="inline-flex items-center gap-3 type-small font-semibold text-ink-2 underline-offset-4 hover:underline">
              {eyebrowContent}
            </Link>
          ) : (
            <span className="inline-flex items-center gap-3 type-small font-semibold text-ink-2">{eyebrowContent}</span>
          )
        }
        title={category ? category.name : "All integrations"}
        lead={
          category
            ? category.description
            : `Every way to connect ${site.name} to your stack, from CRM and email to workflow automation, data and AI. Search by name or filter by category.`
        }
      >
        <IntegrationSearchField className="mt-9" label={category ? `Search ${inSentence} integrations` : "Search all integrations"} />
        <IntegrationCategoryPills className="mt-8" activePath={path} />
      </PageHero>

      {/* 3-4. Filtered listing */}
      <Section tone="white" labelledBy="directory-heading">
        <SectionHeading
          id="directory-heading"
          eyebrow={category ? "Category" : "Directory"}
          title={category ? `${countLabel(list.length)} for ${inSentence}` : "Browse every integration"}
          description={
            category
              ? "Select an integration to see what it syncs, how to set it up and what you need before you start."
              : "Partner integrations and developer tools, listed together. Select one to learn how it works."
          }
        />
        <IntegrationSearchResults className="mt-10" cards={searchCards(list)} empty={<SearchEmptyLinks showAll={category !== null} />} />
        {small && <NeedSomethingElse className="mt-12" />}
      </Section>

      {/* Other categories */}
      {hasOtherCategories && (
        <Section tone="sand" labelledBy="other-categories-heading">
          <SectionHeading
            id="other-categories-heading"
            eyebrow="Categories"
            title={category ? "Explore other categories" : "Browse by category"}
            description="Each category groups the integrations for one part of your stack."
          />
          <CategoryCards className="mt-12" exclude={category?.id} showAll={category !== null} />
        </Section>
      )}

      {/* 5. CTA */}
      <FinalCTA
        title={category ? `Connect your ${inSentence} tools to ${site.name}.` : `Connect your stack to ${site.name}.`}
        description="Pick an integration to get started, or talk to our team about the tools you use and what you need them to do."
        primary={category && allLive ? { label: "Browse all integrations", href: ALL_INTEGRATIONS_PATH } : undefined}
        secondary={{ label: "Contact sales", href: "/contact-sales/" }}
      />
    </IntegrationSearchProvider>
  );
}
