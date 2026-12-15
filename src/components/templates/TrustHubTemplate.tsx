import { legalDocs } from "@/content/legal";
import { isLive } from "@/content/registry";
import { site } from "@/content/site";
import { findTrustPage, trustPages } from "@/content/trust";
import type { IconName } from "@/lib/icons";
import { FinalCTA } from "@/components/sections/FinalCTA";
import { PageHero } from "@/components/sections/PageHero";
import { ButtonLink } from "@/components/ui/Button";
import { FeatureCard, LinkRow } from "@/components/ui/Cards";
import { Icon, TintIcon } from "@/components/ui/Icon";
import { Placeholder, PlaceholderBadge } from "@/components/ui/Placeholder";
import { Section, SectionHeading } from "@/components/ui/Section";
import { cn } from "@/lib/cn";
import { blockHeadingId } from "@/components/blocks/BlockRenderer";
import { cardColumns, contentTint, TrustNote, trustCta } from "./ContentPageTemplate";

/** Editorial principles for trust content. Draft: confirm with security and legal owners. */
const principles: readonly { title: string; body: string; icon: IconName }[] = [
  {
    title: "Verified before published",
    body: "Certifications, attestations and audit reports appear only after independent verification, listed with their scope and date.",
    icon: "scale",
  },
  {
    title: "Accurate, not aspirational",
    body: "We describe how things work today. Work in progress is never presented as complete.",
    icon: "eye",
  },
  {
    title: "Plain language",
    body: "Data handling is explained in clear terms, so reviewers can quickly find what they need.",
    icon: "book",
  },
  {
    title: "Documentation on request",
    body: "Security and procurement teams can request supporting documents through the Trust Centre.",
    icon: "file",
  },
];

/** Deep link to the documentation request form on the Trust Centre page, if it is live. */
function documentationRequestHref() {
  const centre = findTrustPage("trust-center");
  if (!centre || !isLive(centre.path)) return null;
  const formIndex = centre.blocks.findIndex((block) => block.type === "form");
  return formIndex >= 0 ? `${centre.path}#${blockHeadingId(formIndex)}` : centre.path;
}

/**
 * Trust hub (/trust/). Sections: breadcrumb and hero with verification notice,
 * trust topics, principles, certifications and documentation, CTA.
 */
export function TrustHubTemplate() {
  const pages = trustPages.filter((p) => isLive(p.path));
  const policies = legalDocs.filter((doc) => isLive(doc.path));
  const requestHref = documentationRequestHref();
  const centre = "/trust/trust-center/";

  return (
    <>
      {/* 1. Breadcrumb and hero */}
      <PageHero
        path="/trust/"
        eyebrow="Trust"
        title="Security, privacy and compliance, explained."
        lead={`Learn how ${site.name} approaches data protection, privacy and responsible AI, and how to request documentation for security and procurement reviews.`}
        actions={
          <>
            {isLive(centre) && (
              <ButtonLink href={centre} size="lg" arrow>
                Visit the Trust Centre
              </ButtonLink>
            )}
            <ButtonLink href="/contact-sales/" variant="secondary" size="lg">
              Contact sales
            </ButtonLink>
          </>
        }
      >
        <TrustNote />
      </PageHero>

      {/* 2. Trust topics */}
      <Section tone="white" labelledBy="trust-topics-heading">
        <SectionHeading
          id="trust-topics-heading"
          eyebrow="Topics"
          title="Explore trust topics"
          description="Each page sets out how we approach one area of security, privacy or compliance."
        />
        <div className={cn("mt-12 grid gap-4 sm:grid-cols-2", cardColumns(pages.length))}>
          {pages.map((page) => (
            <FeatureCard
              key={page.path}
              icon={page.icon}
              tint={contentTint(trustPages, page.slug)}
              title={page.name}
              description={page.seoDescription}
              href={page.path}
            />
          ))}
        </div>
      </Section>

      {/* 3. Principles */}
      <Section tone="ink" labelledBy="principles-heading">
        <SectionHeading
          id="principles-heading"
          dark
          eyebrow="Principles"
          title="How we publish trust information"
          description="The standards every statement in this Trust hub is held to."
        />
        <p className="mt-6">
          <PlaceholderBadge dark>Draft: confirm with security and legal before launch</PlaceholderBadge>
        </p>
        <ul className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {principles.map((principle) => (
            <li key={principle.title} className="rounded-[var(--radius-card)] bg-ink-soft p-6 ring-1 ring-white/10">
              <span className="flex size-10 items-center justify-center rounded-xl bg-brand-500 text-ink">
                <Icon name={principle.icon} />
              </span>
              <h3 className="mt-5 type-title text-white">{principle.title}</h3>
              <p className="mt-2 type-body text-white/65">{principle.body}</p>
            </li>
          ))}
        </ul>
      </Section>

      {/* 4. Certifications and documentation */}
      <Section tone="sand" labelledBy="assurance-heading">
        <SectionHeading
          id="assurance-heading"
          eyebrow="Assurance"
          title="Certifications and documentation"
          description="Verified certifications and reports, how to request security documentation, and the policies that govern the service."
        />
        <div className="mt-12 grid gap-6 lg:grid-cols-[1.15fr_1fr]">
          <div>
            <h3 className="type-title">Certifications and reports</h3>
            <Placeholder
              className="mt-5"
              label="Verified certifications only"
              note="List only independently verified certifications, with the issuing body, scope and date for each. Leave this space empty until then."
            />
          </div>
          <div className="grid content-start gap-6">
            {requestHref && (
              <div className="rounded-[var(--radius-panel)] border border-line bg-white p-6 shadow-card md:p-8">
                <TintIcon name="file" tint="mint" />
                <h3 className="mt-5 type-title">Security documentation</h3>
                <p className="mt-2 leading-relaxed text-muted">
                  Security and procurement teams can request available security documentation and policies through the Trust Centre.
                </p>
                <ButtonLink href={requestHref} className="mt-6" arrow>
                  Request documentation
                </ButtonLink>
              </div>
            )}
            {policies.length > 0 && (
              <div>
                <h3 className="type-title">Policies</h3>
                <div className="mt-5 grid gap-3">
                  {policies.map((doc) => (
                    <LinkRow key={doc.path} href={doc.path} title={doc.name} description={doc.description} />
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      </Section>

      {/* 5. Final CTA */}
      <FinalCTA {...trustCta} />
    </>
  );
}
