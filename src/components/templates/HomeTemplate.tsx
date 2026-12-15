import {
  homeAi,
  homeCustomers,
  homeFaqIntro,
  homeFaqs,
  homePlatform,
  homeProof,
  homeSolutions,
  homeValueIntro,
  homeValueProps,
} from "@/content/home";
import { platformCategories } from "@/content/platform";
import { isLive } from "@/content/registry";
import { findSolution } from "@/content/solutions";
import type { PlatformCategory } from "@/content/types";
import { AiOverview } from "@/components/home/AiOverview";
import { CaseStudyPreview } from "@/components/home/CaseStudyPreview";
import { HomeHero } from "@/components/home/HomeHero";
import { PlatformShowcase, type ShowcaseCategory } from "@/components/home/PlatformShowcase";
import { PricingPreview } from "@/components/home/PricingPreview";
import { ValueProps, type ValuePropItem } from "@/components/home/ValueProps";
import { FinalCTA } from "@/components/sections/FinalCTA";
import { IntegrationsStrip } from "@/components/sections/IntegrationsStrip";
import { ArrowLink } from "@/components/ui/Button";
import { SolutionCard } from "@/components/ui/Cards";
import { FAQList } from "@/components/ui/FAQ";
import { LogoCloudPlaceholder, StatPlaceholders, TestimonialPlaceholder } from "@/components/ui/Placeholder";
import { Section, SectionHeading } from "@/components/ui/Section";

/** Optional link: the path when it is a live registry page, otherwise null. */
const liveOrNull = (path: string) => (isLive(path) ? path : null);

/** Four to six live feature links for a category: curated first, then topped up in registry order. */
function showcaseFeatures(category: PlatformCategory) {
  const live = category.features.filter((f) => isLive(f.path));
  const curated = (homePlatform.featured[category.id] ?? []).flatMap((slug) => live.filter((f) => f.slug === slug));
  const picked = curated.length >= 4 ? curated : [...curated, ...live.filter((f) => !curated.includes(f))];
  return picked.slice(0, homePlatform.featureLimit).map((f) => ({ name: f.name, path: f.path }));
}

/** Role labels for the testimonial slots (placeholders until approved quotes exist). */
const testimonialRoles = ["Sales leadership", "Sales development", "Revenue operations", "Marketing"] as const;

/**
 * Template A: homepage (handoff section 7).
 * Sections: hero with signup CTA and product preview, customer logo strip,
 * value propositions, platform capability overview, proof points, AI and
 * automation, solutions, integrations, testimonials, case study, pricing
 * preview, FAQ and final CTA. The announcement bar and footer come from the
 * root layout.
 *
 * Most sections sit on the white content panel; the platform overview is a
 * soft inset panel and the solutions band is full-width sand.
 */
export function HomeTemplate() {
  const liveCategories = platformCategories.filter((c) => isLive(c.path));

  const valueProps: ValuePropItem[] = homeValueProps.map((item) => {
    const categories = item.categories.flatMap((id) => liveCategories.filter((c) => c.id === id));
    return {
      ...item,
      mock: categories[0]?.mock ?? "prospects",
      links: categories.map((c) => ({ name: c.name, path: c.path, icon: c.icon, tagline: c.tagline })),
    };
  });

  const showcase: ShowcaseCategory[] = liveCategories.map((category) => ({ ...category, features: showcaseFeatures(category) }));

  const aiCategory = platformCategories.find((c) => c.id === homeAi.categoryId);
  const aiFeatures = homeAi.features.flatMap(({ slug, description }) => {
    const feature = aiCategory?.features.find((f) => f.slug === slug);
    return feature && isLive(feature.path) ? [{ name: feature.name, path: feature.path, description, icon: feature.icon }] : [];
  });

  const solutions = homeSolutions.slugs.flatMap((slug) => {
    const match = findSolution(slug);
    return match && isLive(match.solution.path) ? [match] : [];
  });

  const platformPath = liveOrNull("/platform/");
  const solutionsPath = liveOrNull("/solutions/");
  const supportPath = liveOrNull("/support/");

  return (
    <>
      {/* 2-3. Hero, primary CTA and product interface preview */}
      <HomeHero />

      {/* 10a. Customer logos: approved assets only */}
      <section aria-label="Customer logos" className="pt-6 pb-16 md:pb-20">
        <div className="container-page border-t border-line pt-12">
          <LogoCloudPlaceholder />
        </div>
      </section>

      {/* 4. Key value propositions */}
      <Section tone="white" labelledBy="home-value-heading" className="pt-8 md:pt-12">
        <SectionHeading
          id="home-value-heading"
          align="center"
          size="large"
          eyebrow={homeValueIntro.eyebrow}
          title={homeValueIntro.title}
          description={homeValueIntro.description}
        />
        <ValueProps items={valueProps} className="mt-16 md:mt-24" />
      </Section>

      {/* 5. Platform capability overview */}
      <section aria-labelledby="home-platform-heading" className="pb-10 md:pb-16">
        <div className="container-page">
          <PlatformShowcase
            categories={showcase}
            heading={
              <SectionHeading
                id="home-platform-heading"
                align="center"
                size="large"
                eyebrow={homePlatform.eyebrow}
                title={homePlatform.title}
                description={homePlatform.description}
              />
            }
          />
          {platformPath && (
            <p className="mt-6 text-center">
              <ArrowLink href={platformPath} className="min-h-10">
                {homePlatform.exploreLabel}
              </ArrowLink>
            </p>
          )}
        </div>
      </section>

      {/* 6. Proof points: verified figures only */}
      <Section tone="white" labelledBy="home-proof-heading">
        <div className="grid items-center gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
          <SectionHeading id="home-proof-heading" eyebrow={homeProof.eyebrow} title={homeProof.title} description={homeProof.description} />
          <StatPlaceholders labels={homeProof.labels} columns={2} />
        </div>
      </Section>

      {/* 7. AI and automation overview */}
      <AiOverview features={aiFeatures} categoryPath={aiCategory ? liveOrNull(aiCategory.path) : null} tone="white" />

      {/* 8. Use-case / solution cards */}
      {solutions.length > 0 && (
        <Section tone="sand" labelledBy="home-solutions-heading">
          <SectionHeading
            id="home-solutions-heading"
            align="center"
            size="large"
            eyebrow={homeSolutions.eyebrow}
            title={homeSolutions.title}
            description={homeSolutions.description}
          />
          <div className="mt-12 grid gap-3 sm:grid-cols-2 lg:mt-14 lg:grid-cols-3">
            {solutions.map(({ solution, group }) => (
              <SolutionCard
                key={solution.path}
                icon={solution.icon}
                tint={group.tint}
                eyebrow={group.name}
                title={solution.name}
                description={solution.headline}
                href={solution.path}
              />
            ))}
          </div>
          {solutionsPath && (
            <p className="mt-8 text-center">
              <ArrowLink href={solutionsPath} className="min-h-10">
                {homeSolutions.exploreLabel}
              </ArrowLink>
            </p>
          )}
        </Section>
      )}

      {/* 9. Integrations preview */}
      <IntegrationsStrip tone="white" />

      {/* 10b. Customer testimonials: approved quotes only */}
      <Section tone="white" labelledBy="home-customers-heading" className="pt-0 md:pt-4">
        <SectionHeading id="home-customers-heading" eyebrow={homeCustomers.eyebrow} title={homeCustomers.title} description={homeCustomers.description} />
        <div className="mt-12 grid gap-10 md:grid-cols-2 md:gap-y-14 lg:grid-cols-4 lg:gap-x-8 [&>*:nth-child(3)]:md:border-l-0 [&>*:nth-child(3)]:md:pl-0 [&>*:nth-child(3)]:lg:border-l [&>*:nth-child(3)]:lg:pl-8">
          {testimonialRoles.map((role) => (
            <TestimonialPlaceholder key={role} role={role} />
          ))}
        </div>
      </Section>

      {/* 11. Case study preview: published only when approved */}
      <CaseStudyPreview tone="sand" />

      {/* 12. Pricing preview: no plan names, prices or entitlements */}
      <PricingPreview tone="white" />

      {/* 13. FAQ */}
      <Section tone="white" labelledBy="home-faq-heading" className="pt-0 md:pt-4">
        <div className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
          <div>
            <SectionHeading id="home-faq-heading" size="large" eyebrow={homeFaqIntro.eyebrow} title={homeFaqIntro.title} description={homeFaqIntro.description} />
            <div className="mt-6 flex flex-wrap gap-x-6">
              <ArrowLink href="/contact-sales/" className="min-h-10">
                Contact sales
              </ArrowLink>
              {supportPath && (
                <ArrowLink href={supportPath} className="min-h-10">
                  Visit support
                </ArrowLink>
              )}
            </div>
          </div>
          <FAQList items={homeFaqs} />
        </div>
      </Section>

      {/* 14. Final CTA (15. global footer comes from the layout) */}
      <FinalCTA />
    </>
  );
}
