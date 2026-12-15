import type { ReactNode } from "react";
import { ChevronDown } from "lucide-react";
import type { LegalDoc } from "@/content/legal";
import { isLive } from "@/content/registry";
import { CookiePreferencesButton } from "@/components/layout/CookieConsent";
import { FinalCTA } from "@/components/sections/FinalCTA";
import { PageHero } from "@/components/sections/PageHero";
import { ButtonLink, buttonClasses } from "@/components/ui/Button";
import { Placeholder, PlaceholderBadge } from "@/components/ui/Placeholder";
import { Section } from "@/components/ui/Section";

const CONTACT_PATH = "/company/contact/";

/** URL-safe anchor id from a section heading, e.g. "Children's privacy" -> "childrens-privacy". */
function slugify(text: string) {
  return text
    .toLowerCase()
    .replace(/['’]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

/** Extra interactive content for specific sections, keyed by `${doc.slug}/${sectionId}`. */
const sectionExtras: Record<string, ReactNode> = {
  "cookie-policy/managing-your-preferences": (
    <div className="mt-5 flex flex-col items-start gap-4 rounded-[var(--radius-card)] border border-line bg-paper p-5 sm:flex-row sm:items-center sm:justify-between md:p-6">
      <p className="leading-relaxed text-ink-2">Review or change which optional cookies you allow on this site.</p>
      <CookiePreferencesButton className={buttonClasses("primary", "md", "shrink-0")} />
    </div>
  ),
};

type TocItem = { id: string; title: string; number: string };

function TocLinks({ items }: { items: readonly TocItem[] }) {
  return (
    <ol className="space-y-0.5">
      {items.map((item) => (
        <li key={item.id}>
          <a
            href={`#${item.id}`}
            className="flex min-h-10 gap-3 rounded-lg px-3 py-2.5 type-small leading-5 text-muted transition-colors hover:bg-sand hover:text-ink"
          >
            <span aria-hidden="true" className="w-5 shrink-0 font-semibold text-brand-700 tabular-nums">
              {item.number}
            </span>
            <span>{item.title}</span>
          </a>
        </li>
      ))}
    </ol>
  );
}

/**
 * Legal documents (/privacy-policy/, /terms/, /cookie-policy/).
 * The section structure comes from content/legal.ts; the text itself must be
 * supplied and approved by legal counsel, so each section shows a placeholder.
 */
export function LegalTemplate({ doc }: { doc: LegalDoc }) {
  const items: TocItem[] = doc.sections.map((title, index) => ({
    id: slugify(title),
    title,
    number: String(index + 1).padStart(2, "0"),
  }));

  return (
    <>
      {/* 1. Breadcrumb and hero */}
      <PageHero path={doc.path} eyebrow="Legal" title={doc.name} lead={doc.description}>
        <p className="mt-8">
          <PlaceholderBadge>Last updated: [date to be supplied]</PlaceholderBadge>
        </p>
      </PageHero>

      {/* 2. Table of contents and sections */}
      <Section tone="white" className="py-14 md:py-20">
        <div className="grid gap-10 lg:grid-cols-[16rem_minmax(0,1fr)] lg:gap-16">
          {/* Mobile and tablet: collapsible contents */}
          <nav aria-label="On this page" className="lg:hidden">
            <details className="group rounded-[var(--radius-card)] border border-line bg-paper">
              <summary className="flex items-center justify-between gap-4 px-5 py-4 font-semibold">
                On this page
                <ChevronDown aria-hidden="true" className="size-4 text-muted transition-transform duration-200 group-open:rotate-180" />
              </summary>
              <div className="border-t border-line p-2">
                <TocLinks items={items} />
              </div>
            </details>
          </nav>

          {/* Desktop: sticky contents */}
          <div className="hidden lg:block">
            <nav aria-label="On this page" className="sticky top-28 max-h-[calc(100dvh-8rem)] overflow-y-auto pb-4">
              <p className="px-3 kicker kicker-sm">On this page</p>
              <div className="mt-3">
                <TocLinks items={items} />
              </div>
            </nav>
          </div>

          <div className="min-w-0 max-w-3xl">
            {items.map((item) => (
              <section key={item.id} className="border-t border-line py-10 first:border-t-0 first:pt-0">
                <h2 id={item.id} className="flex items-baseline gap-4 type-display-6">
                  <span aria-hidden="true" className="shrink-0 font-sans type-small font-semibold tracking-normal text-brand-700 tabular-nums">
                    {item.number}
                  </span>
                  {item.title}
                </h2>
                <Placeholder
                  className="mt-5"
                  label="Legal text to be supplied by counsel"
                  note={`The approved wording for this section of the ${doc.name} will be supplied and reviewed by legal counsel before launch.`}
                />
                {sectionExtras[`${doc.slug}/${item.id}`]}
              </section>
            ))}

            {/* 3. Questions */}
            {isLive(CONTACT_PATH) && (
              <div className="mt-6 flex flex-col items-start gap-5 rounded-[var(--radius-panel)] bg-sand p-6 sm:flex-row sm:items-center sm:justify-between md:p-8">
                <div>
                  <h2 className="type-display-6">Questions?</h2>
                  <p className="mt-1 text-muted">If anything in this {doc.name} is unclear, get in touch with our team.</p>
                </div>
                <ButtonLink href={CONTACT_PATH} variant="secondary" className="shrink-0" arrow>
                  Contact us
                </ButtonLink>
              </div>
            )}
          </div>
        </div>
      </Section>

      {/* 4. Final CTA (every page ends with one; see docs/CONVENTIONS.md) */}
      <FinalCTA />
    </>
  );
}
