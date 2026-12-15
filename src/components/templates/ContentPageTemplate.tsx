import { ArrowDown, Info } from "lucide-react";
import { companyPages } from "@/content/company";
import { isLive } from "@/content/registry";
import { trustPages } from "@/content/trust";
import type { Block, ContentPage, Tint } from "@/content/types";
import { BlockRenderer, blockHeadingId, blockRenders, blockTones } from "@/components/blocks/BlockRenderer";
import { FinalCTA } from "@/components/sections/FinalCTA";
import { PageHero } from "@/components/sections/PageHero";
import { ArrowLink } from "@/components/ui/Button";
import { FeatureCard } from "@/components/ui/Cards";
import { TintIcon, tintAt } from "@/components/ui/Icon";
import { Section, SectionHeading } from "@/components/ui/Section";
import { cn } from "@/lib/cn";

export type ContentVariant = "company" | "trust";

/** Each variant's page collection and hub page. */
export const contentCollections: Record<
  ContentVariant,
  { pages: readonly ContentPage[]; label: string; hubPath: string; hubLabel: string }
> = {
  company: { pages: companyPages, label: "Company", hubPath: "/company/", hubLabel: "Company overview" },
  trust: { pages: trustPages, label: "Trust", hubPath: "/trust/", hubLabel: "Trust overview" },
};

/** Closing call to action for trust pages: security and procurement questions go to sales. */
export const trustCta = {
  title: "Have security or procurement questions?",
  description: "Talk to our team about your security, privacy and compliance requirements, or see the platform in a demo first.",
  primary: { label: "Contact sales", href: "/contact-sales/" },
  secondary: { label: "Book a demo", href: "/book-demo/" },
};

/** Stable tint for a page, so its hero icon, hub card and sibling card share a colour. */
export function contentTint(pages: readonly ContentPage[], slug: string): Tint {
  return tintAt(Math.max(pages.findIndex((p) => p.slug === slug), 0));
}

/**
 * Up to `count` live sibling pages, starting with the page after `slug` and
 * wrapping round, so each page shows its neighbours rather than always the first few.
 */
function neighbours(pages: readonly ContentPage[], slug: string, count = 3) {
  const index = pages.findIndex((p) => p.slug === slug);
  const rotated = [...pages.slice(index + 1), ...pages.slice(0, Math.max(index, 0))];
  return rotated.filter((p) => p.slug !== slug && isLive(p.path)).slice(0, count);
}

/** Large-screen column class that avoids a lone card on the last row. */
export function cardColumns(count: number) {
  if (count <= 2) return "";
  if (count === 3) return "lg:grid-cols-3";
  return count % 4 === 0 || count % 4 === 3 ? "lg:grid-cols-4" : "lg:grid-cols-3";
}

type Anchor = { id: string; title: string };

/** In-page anchors for every rendered block that has a heading. */
function blockAnchors(blocks: readonly Block[]): Anchor[] {
  return blocks.flatMap((block, index) => (block.title && blockRenders(block) ? [{ id: blockHeadingId(index), title: block.title }] : []));
}

/**
 * Visible notice for Template H (handoff section 7): trust content never
 * implies a certification that has not been verified.
 */
export function TrustNote({ className }: { className?: string }) {
  return (
    <p
      role="note"
      className={cn(
        "mt-8 flex max-w-2xl items-start gap-3 rounded-2xl border border-line bg-white/80 px-5 py-4 type-small text-ink-2",
        className,
      )}
    >
      <Info aria-hidden="true" className="mt-0.5 size-4 shrink-0 text-brand-600" />
      <span>
        <strong className="font-semibold text-ink">Verified statements only.</strong> We publish trust statements only after they
        have been verified and approved. Nothing here implies a certification, attestation or audit unless it is listed with its
        scope and date.
      </span>
    </p>
  );
}

/** Hero-side outline of the page: jump links to each section. */
function PageOutline({ anchors }: { anchors: readonly Anchor[] }) {
  return (
    <nav aria-label="On this page" className="rounded-[var(--radius-panel)] bg-sand p-6 md:p-8">
      <p className="kicker">On this page</p>
      <ol className="mt-3 divide-y divide-ink/10">
        {anchors.map((anchor, index) => (
          <li key={anchor.id}>
            <a href={`#${anchor.id}`} className="group flex items-center gap-4 py-4 type-body text-ink">
              <span aria-hidden="true" className="w-6 shrink-0 font-mono type-small text-muted tabular-nums">
                {String(index + 1).padStart(2, "0")}
              </span>
              <span className="flex-1 underline-offset-4 group-hover:underline">{anchor.title}</span>
              <ArrowDown
                aria-hidden="true"
                className="size-4 shrink-0 text-line-strong transition-[color,transform] group-hover:translate-y-0.5 group-hover:text-ink"
              />
            </a>
          </li>
        ))}
      </ol>
    </nav>
  );
}

/**
 * Template G (company pages) and Template H (trust pages), handoff section 7.
 * Sections: breadcrumb and hero, content blocks, sibling pages, CTA.
 * The trust variant adds a verification notice to the hero.
 */
export function ContentPageTemplate({ page, variant }: { page: ContentPage; variant: ContentVariant }) {
  const collection = contentCollections[variant];
  const tint = contentTint(collection.pages, page.slug);
  const anchors = blockAnchors(page.blocks);
  const siblings = neighbours(collection.pages, page.slug);

  // The sibling row takes the opposite tone to the last rendered block (FinalCTA itself sits on paper).
  const lastTone = blockTones(page.blocks).filter(Boolean).at(-1);
  const siblingTone = lastTone === "white" ? "sand" : "white";

  return (
    <>
      {/* 1. Breadcrumb and hero */}
      <PageHero
        path={page.path}
        eyebrow={
          <span className="inline-flex items-center gap-3 type-small font-semibold text-ink-2">
            <TintIcon name={page.icon} tint={tint} size="sm" />
            {page.eyebrow}
          </span>
        }
        title={page.headline}
        lead={page.lead}
        aside={anchors.length >= 2 ? <PageOutline anchors={anchors} /> : undefined}
      >
        {variant === "trust" && <TrustNote />}
      </PageHero>

      {/* 2. Page content */}
      <BlockRenderer blocks={page.blocks} />

      {/* 3. Sibling pages */}
      {siblings.length > 0 && (
        <Section tone={siblingTone} className="py-16 md:py-20" labelledBy="more-heading">
          <SectionHeading
            id="more-heading"
            eyebrow="Keep exploring"
            title={`More in ${collection.label}`}
            action={isLive(collection.hubPath) ? <ArrowLink href={collection.hubPath}>{collection.hubLabel}</ArrowLink> : undefined}
          />
          <div className={cn("mt-10 grid gap-4", siblings.length >= 3 ? "md:grid-cols-3" : "sm:grid-cols-2")}>
            {siblings.map((sibling) => (
              <FeatureCard
                key={sibling.path}
                icon={sibling.icon}
                tint={contentTint(collection.pages, sibling.slug)}
                title={sibling.name}
                description={sibling.seoDescription}
                href={sibling.path}
              />
            ))}
          </div>
        </Section>
      )}

      {/* 4. Final CTA */}
      {variant === "trust" ? <FinalCTA {...trustCta} /> : <FinalCTA />}
    </>
  );
}
