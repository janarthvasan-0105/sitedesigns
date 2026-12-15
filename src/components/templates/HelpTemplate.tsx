import { ArrowUpRight } from "lucide-react";
import { liveEntries } from "@/content/registry";
import { site } from "@/content/site";
import { helpTopics, type HelpTopic } from "@/content/support";
import type { Tint } from "@/content/types";
import { FinalCTA } from "@/components/sections/FinalCTA";
import { LinkCardsSection, type RouteLink } from "@/components/sections/LinkCardsSection";
import { PageHero } from "@/components/sections/PageHero";
import { ButtonLink } from "@/components/ui/Button";
import { Card, LinkRow } from "@/components/ui/Cards";
import { Copy } from "@/components/ui/Copy";
import { TintIcon, tintAt } from "@/components/ui/Icon";
import { Placeholder, PlaceholderBadge } from "@/components/ui/Placeholder";
import { Section, SectionHeading } from "@/components/ui/Section";


/** Topic card. Links out to the help centre once it is connected; until then it is not a link. */
function TopicCard({ topic, tint, href }: { topic: HelpTopic; tint: Tint; href: string | null }) {
  return (
    <Card href={href ?? undefined}>
      <div className="flex items-start justify-between gap-4">
        <TintIcon name={topic.icon} tint={tint} />
        {href ? (
          <ArrowUpRight
            aria-hidden="true"
            className="size-5 text-line-strong transition-[color,transform] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-ink"
          />
        ) : (
          <PlaceholderBadge>Articles coming soon</PlaceholderBadge>
        )}
      </div>
      <h3 className="mt-5 type-title">{topic.title}</h3>
      <p className="mt-2 type-body text-muted">
        <Copy>{topic.description}</Copy>
      </p>
    </Card>
  );
}

const moreHelp: readonly RouteLink[] = [
  {
    title: "Support",
    description: "Self-service routes, the support contact form and answers to common questions, in one place.",
    href: "/support/",
    icon: "lifebuoy",
  },
  {
    title: "Contact support",
    description: "Send a request to the support team about your account or a technical issue.",
    href: "/support/#contact",
    icon: "send",
  },
  {
    title: "Frequently asked questions",
    description: "Quick answers to common questions about your account, the product and getting help.",
    href: "/support/#faq",
    icon: "message",
  },
  {
    title: "System status",
    description: "Check the status of the platform and its services.",
    href: "/status/",
    icon: "activity",
  },
];

/**
 * Help Centre landing page (/help/). The help centre itself is an external
 * system (site.links.helpCenter). Until it is connected, the page shows a
 * clearly marked placeholder instead of a search box, and topic cards do not link.
 * The footer links to #documentation.
 */
export function HelpTemplate() {
  const helpCenter = site.links.helpCenter;
  const developerDocs = liveEntries()
    .filter((entry) => entry.section === "Developers")
    // API documentation first, then the rest in registry order.
    .sort((a, b) => Number(b.path === "/developers/documentation/") - Number(a.path === "/developers/documentation/"));

  return (
    <>
      <PageHero
        path="/help/"
        eyebrow="Help Centre"
        title="Answers for every step of the way."
        lead="Guides and answers for getting started, managing your account, connecting integrations, working with data and running outreach."
        actions={
          helpCenter ? (
            <>
              <ButtonLink href={helpCenter} size="lg" arrow>
                Open the Help Centre
              </ButtonLink>
              <ButtonLink href="/support/#contact" variant="secondary" size="lg">
                Contact support
              </ButtonLink>
            </>
          ) : (
            <>
              <ButtonLink href="/support/#contact" size="lg" arrow>
                Contact support
              </ButtonLink>
              <ButtonLink href="/support/#faq" variant="secondary" size="lg">
                Read the FAQ
              </ButtonLink>
            </>
          )
        }
      >
        {!helpCenter && (
          <Placeholder
            className="mt-10 max-w-2xl"
            label="Help centre not connected"
            note="Search and help articles appear here once the help centre is connected. Set site.links.helpCenter to its URL to enable them."
          />
        )}
      </PageHero>

      {/* Topics */}
      <Section tone="white" labelledBy="topics-heading">
        <SectionHeading
          id="topics-heading"
          eyebrow="Topics"
          title="Browse by topic"
          description={
            helpCenter
              ? "Choose a topic to open it in the Help Centre."
              : "Articles for each topic will be published in the Help Centre. In the meantime, the support team can help."
          }
        />
        <ul className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {helpTopics.map((topic, index) => (
            <li key={topic.title}>
              <TopicCard topic={topic} tint={tintAt(index)} href={helpCenter} />
            </li>
          ))}
        </ul>
      </Section>

      {/* Product documentation: the footer links to /help/#documentation */}
      <Section tone="sand" id="documentation" labelledBy="documentation-heading">
        <div className="grid gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
          <div>
            <SectionHeading
              id="documentation-heading"
              eyebrow="Documentation"
              title="Product documentation"
              description="Step-by-step guides to how each part of the platform works."
            />
            <Placeholder
              className="mt-10"
              label="Product documentation not published yet"
              note="Feature guides will be published in the Help Centre. Until then, contact support with questions about a specific feature."
            />
          </div>
          <div>
            <h3 className="type-title">Developer documentation</h3>
            <p className="mt-2 text-muted">Build on the platform with the API, webhooks and MCP.</p>
            <ul className="mt-6 grid gap-3">
              {site.links.developerDocs && (
                <li>
                  <LinkRow
                    href={site.links.developerDocs}
                    title="Developer documentation site"
                    description="Full reference documentation, hosted separately."
                  />
                </li>
              )}
              {developerDocs.map((entry) => (
                <li key={entry.path}>
                  <LinkRow href={entry.path} title={entry.name} description={entry.description} />
                </li>
              ))}
            </ul>
          </div>
        </div>
      </Section>

      <LinkCardsSection
        id="more-help-heading"
        eyebrow="More help"
        title="Still need help?"
        description="If you can't find what you're looking for, the support team is here to help."
        items={moreHelp}
      />

      <FinalCTA />
    </>
  );
}
