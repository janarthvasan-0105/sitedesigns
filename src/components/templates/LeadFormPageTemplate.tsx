import { isLive } from "@/content/registry";
import { site } from "@/content/site";
import { LeadForm } from "@/components/forms/LeadForm";
import type { LeadFormPageContent } from "@/content/sales";
import { FinalCTA } from "@/components/sections/FinalCTA";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { LinkRow } from "@/components/ui/Cards";
import { FAQList } from "@/components/ui/FAQ";
import { Eyebrow, Section, SectionHeading } from "@/components/ui/Section";
import { CheckList } from "@/components/ui/Steps";

/**
 * Lead-form page (registry template "lead-form"): Contact Sales and Book a Demo.
 *
 * Two columns on large screens. Left: breadcrumbs, H1, lead, what to expect
 * and links to alternatives. Right: the shared LeadForm. Then a short FAQ.
 */
export function LeadFormPageTemplate({ page }: { page: LeadFormPageContent }) {
  const alternatives = page.alternatives.filter((link) => isLive(link.href));

  return (
    <>
      <section className="relative pt-8 pb-16 md:pt-10 md:pb-24">

        {/*
          DOM order is intro, form, details so that on small screens the form
          follows the intro directly. On large screens the grid places intro and
          details in the left column and the form in the right column.
        */}
        <div className="container-page relative grid gap-12 lg:grid-cols-[1fr_1.1fr] lg:grid-rows-[auto_1fr] lg:gap-x-16 lg:gap-y-10">
          {/* Left (top): breadcrumbs, H1 and lead */}
          <div className="lg:col-start-1 lg:row-start-1">
            <Breadcrumbs path={page.path} />
            <div className="mt-10 md:mt-14">
              <Eyebrow>{page.eyebrow}</Eyebrow>
              <h1 className="mt-6 type-display-1">{page.title}</h1>
              <p className="mt-6 max-w-xl type-intro text-pretty text-ink-2">{page.lead}</p>
            </div>
          </div>

          {/* Right: form */}
          <section aria-labelledby="form-heading" className="lg:col-start-2 lg:row-span-2 lg:row-start-1 lg:pt-19">
            <div className="mb-4 flex flex-wrap items-end justify-between gap-x-4 gap-y-1">
              <h2 id="form-heading" className="type-display-6">
                {page.formTitle}
              </h2>
              <p className="type-small text-muted">
                Fields marked{" "}
                <span aria-hidden="true" className="text-danger">
                  *
                </span>
                <span className="sr-only">with an asterisk</span> are required
              </p>
            </div>
            <LeadForm variant={page.variant} endpoint={site.forms.endpoint} />
          </section>

          {/* Left (bottom): what to expect and alternatives */}
          <div className="lg:col-start-1 lg:row-start-2">
            <section aria-labelledby="expect-heading" className="rounded-[var(--radius-panel)] bg-sand p-6 md:p-8">
              <h2 id="expect-heading" className="font-sans type-title">
                What to expect
              </h2>
              <CheckList items={page.expectations} className="mt-5" />
            </section>

            {alternatives.length > 0 && (
              <nav aria-labelledby="alternatives-heading" className="mt-10">
                <h2 id="alternatives-heading" className="kicker">
                  Looking for something else?
                </h2>
                <ul className="mt-4 grid gap-3 sm:grid-cols-2">
                  {alternatives.map((link) => (
                    <li key={link.href}>
                      <LinkRow href={link.href} title={link.label} description={link.description} />
                    </li>
                  ))}
                </ul>
              </nav>
            )}
          </div>
        </div>
      </section>

      <Section tone="white" labelledBy="faq-heading">
        <div className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr]">
          <SectionHeading id="faq-heading" eyebrow="FAQ" title={page.faqTitle} size="large" />
          <FAQList items={page.faqs} />
        </div>
      </Section>

      <FinalCTA title={page.cta.title} description={page.cta.description} primary={page.cta.primary} secondary={page.cta.secondary} />
    </>
  );
}
