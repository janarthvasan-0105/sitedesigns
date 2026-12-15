import { companyPages } from "@/content/company";
import { isLive } from "@/content/registry";
import { site } from "@/content/site";
import { FinalCTA } from "@/components/sections/FinalCTA";
import { PageHero } from "@/components/sections/PageHero";
import { ButtonLink } from "@/components/ui/Button";
import { FeatureCard, LinkRow } from "@/components/ui/Cards";
import { Section, SectionHeading } from "@/components/ui/Section";
import { cn } from "@/lib/cn";
import { cardColumns, contentTint } from "./ContentPageTemplate";

/** Routes for visitors who need a team other than the company pages. */
const otherRoutes = [
  { label: "Talk to sales", href: "/contact-sales/", description: "Plans, pricing and enterprise requirements." },
  { label: "Get support", href: "/support/", description: "Help with your account or the product." },
  { label: "Trust and security", href: "/trust/", description: "How customer data is protected and handled." },
];

/**
 * Company hub (/company/). Sections: breadcrumb and hero, cards for every
 * live company page, routes to other teams, CTA.
 */
export function CompanyHubTemplate() {
  const pages = companyPages.filter((p) => isLive(p.path));
  const routes = otherRoutes.filter((r) => isLive(r.href));
  const contact = "/company/contact/";
  const careers = "/company/careers/";

  return (
    <>
      {/* 1. Breadcrumb and hero */}
      <PageHero
        path="/company/"
        eyebrow="Company"
        title={`The people and principles behind ${site.name}.`}
        lead="Find out who we are and what we believe, meet the team, and discover the best way to work with us, whether you are a candidate, partner, journalist or customer."
        actions={
          <>
            {isLive(contact) && (
              <ButtonLink href={contact} size="lg" arrow>
                Get in touch
              </ButtonLink>
            )}
            {isLive(careers) && (
              <ButtonLink href={careers} variant="secondary" size="lg">
                Explore careers
              </ButtonLink>
            )}
          </>
        }
      />

      {/* 2. Company pages */}
      <Section tone="white" labelledBy="company-pages-heading">
        <SectionHeading
          id="company-pages-heading"
          eyebrow="Explore"
          title="Get to know us"
          description="Everything about the company in one place, from our story and mission to careers, press and partnerships."
        />
        <div className={cn("mt-12 grid gap-4 sm:grid-cols-2", cardColumns(pages.length))}>
          {pages.map((page) => (
            <FeatureCard
              key={page.path}
              icon={page.icon}
              tint={contentTint(companyPages, page.slug)}
              title={page.name}
              description={page.seoDescription}
              href={page.path}
            />
          ))}
        </div>
      </Section>

      {/* 3. Other teams */}
      {routes.length > 0 && (
        <Section tone="sand" labelledBy="other-routes-heading">
          <div className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr]">
            <SectionHeading
              id="other-routes-heading"
              eyebrow="Other teams"
              title="Looking for something else?"
              description="These teams can help with plans, product questions and how customer data is handled."
            />
            <div className="grid content-start gap-3">
              {routes.map((route) => (
                <LinkRow key={route.href} href={route.href} title={route.label} description={route.description} />
              ))}
            </div>
          </div>
        </Section>
      )}

      {/* 4. Final CTA */}
      <FinalCTA />
    </>
  );
}
