import { site } from "@/content/site";
import { statusComponents } from "@/content/support";
import { FinalCTA } from "@/components/sections/FinalCTA";
import { LinkCardsSection, type RouteLink } from "@/components/sections/LinkCardsSection";
import { PageHero } from "@/components/sections/PageHero";
import { ButtonLink } from "@/components/ui/Button";
import { Copy } from "@/components/ui/Copy";
import { TintIcon } from "@/components/ui/Icon";
import { Placeholder } from "@/components/ui/Placeholder";
import { Section, SectionHeading } from "@/components/ui/Section";

/** Neutral state shown while no status provider is connected. Never a health claim. */
function NotConnected() {
  return (
    <span className="inline-flex shrink-0 items-center gap-2 rounded-full border border-dashed border-line-strong bg-paper px-3 py-1 type-small font-medium text-muted">
      <span aria-hidden="true" className="size-2 rounded-full bg-line-strong" />
      Not connected
    </span>
  );
}

const problemRoutes: readonly RouteLink[] = [
  {
    title: "Contact support",
    description: "Tell the support team what you're seeing, with steps to reproduce it if you can.",
    href: "/support/#contact",
    icon: "lifebuoy",
  },
  {
    title: "Help Centre",
    description: "Guides and answers for getting started, your account, integrations, data and outreach.",
    href: "/help/",
    icon: "book",
  },
  {
    title: "Frequently asked questions",
    description: "Quick answers to common questions about your account, the product and getting help.",
    href: "/support/#faq",
    icon: "message",
  },
];

/**
 * System status page (/status/), live only while site.flags.statusPage is true.
 * Live status comes from an external provider (site.links.statusPage). Until it
 * is connected, every service shows a neutral "Not connected" state: this page
 * never claims that systems are operational and never shows uptime figures.
 */
export function StatusTemplate() {
  const statusPage = site.links.statusPage;

  return (
    <>
      <PageHero
        path="/status/"
        eyebrow="Support"
        title="System status"
        lead={`Check the status of the ${site.name} platform and its services.`}
        actions={
          statusPage ? (
            <>
              <ButtonLink href={statusPage} size="lg" arrow>
                View live status
              </ButtonLink>
              <ButtonLink href="/support/#contact" variant="secondary" size="lg">
                Contact support
              </ButtonLink>
            </>
          ) : (
            <ButtonLink href="/support/#contact" variant="secondary" size="lg">
              Contact support
            </ButtonLink>
          )
        }
      >
        {!statusPage && (
          <Placeholder
            className="mt-10 max-w-2xl"
            label="Status page not connected"
            note="Live service status isn't available here yet. Set site.links.statusPage to link this page to the external status page."
          />
        )}
      </PageHero>

      {!statusPage && (
        <Section tone="white" labelledBy="services-heading">
          <SectionHeading
            id="services-heading"
            eyebrow="Services"
            title="Platform services"
            description="Each service will show its live state once a status provider is connected."
          />
          <div className="mt-12 overflow-hidden rounded-[var(--radius-panel)] border border-line bg-white shadow-card">
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-line bg-paper px-6 py-4 md:px-8">
              <p className="type-small font-semibold">{statusComponents.length} services</p>
              <p className="type-small text-muted">Status provider: not connected</p>
            </div>
            <ul className="divide-y divide-line">
              {statusComponents.map((component) => (
                <li
                  key={component.name}
                  className="flex flex-col gap-3 px-6 py-5 sm:flex-row sm:items-center sm:justify-between sm:gap-6 md:px-8"
                >
                  <div className="flex items-start gap-4 sm:items-center">
                    <TintIcon name={component.icon} tint="sand" size="sm" />
                    <div>
                      <h3 className="font-sans type-body font-semibold tracking-normal">{component.name}</h3>
                      <p className="mt-0.5 type-small text-muted">
                        <Copy>{component.description}</Copy>
                      </p>
                    </div>
                  </div>
                  <div className="pl-12 sm:pl-0">
                    <NotConnected />
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </Section>
      )}

      <LinkCardsSection
        id="problem-heading"
        eyebrow="Get help"
        title="Experiencing a problem?"
        description="If something isn't working as expected, here's where to go next."
        items={problemRoutes}
      />

      <FinalCTA />
    </>
  );
}
