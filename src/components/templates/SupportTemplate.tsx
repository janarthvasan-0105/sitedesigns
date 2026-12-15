import { BookOpen, LifeBuoy } from "lucide-react";
import { isLive } from "@/content/registry";
import { site } from "@/content/site";
import { statusFaq, supportFaqs, supportRequestTips } from "@/content/support";
import { cn } from "@/lib/cn";
import { LeadForm } from "@/components/forms/LeadForm";
import { FinalCTA } from "@/components/sections/FinalCTA";
import { gridColumns, LinkCardsSection, liveRoutes, type RouteLink } from "@/components/sections/LinkCardsSection";
import { PageHero } from "@/components/sections/PageHero";
import { ButtonLink } from "@/components/ui/Button";
import { FeatureCard } from "@/components/ui/Cards";
import { FAQList } from "@/components/ui/FAQ";
import { Section, SectionHeading } from "@/components/ui/Section";
import { CheckList } from "@/components/ui/Steps";
import type { Tint } from "@/content/types";

const supportRoutes: readonly (RouteLink & { tint: Tint })[] = [
  {
    title: "Help Centre",
    description: "Guides and answers for getting started, your account, integrations, data and outreach.",
    href: "/help/",
    icon: "lifebuoy",
    tint: "orange",
  },
  {
    title: "Product documentation",
    description: "Learn how each part of the platform works, from search and enrichment to sequences.",
    href: "/help/#documentation",
    icon: "book",
    tint: "violet",
  },
  {
    title: "Developer documentation",
    description: "Reference material for building on the platform with the API, webhooks and MCP.",
    href: "/developers/documentation/",
    icon: "code",
    tint: "mint",
  },
  {
    title: "System status",
    description: "Check the status of the platform and its services before you get in touch.",
    href: "/status/",
    icon: "activity",
    tint: "sky",
  },
];

const otherRoutes: readonly RouteLink[] = [
  {
    title: "Talk to sales",
    description: "Questions about plans, pricing, team size or enterprise requirements.",
    href: "/contact-sales/",
    icon: "handshake",
  },
  {
    title: "Book a demo",
    description: "See the platform with a product specialist and get answers for your team.",
    href: "/book-demo/",
    icon: "calendarCheck",
  },
  {
    title: "Trust and security",
    description: "How customer data is protected: security, privacy and compliance.",
    href: "/trust/",
    icon: "shield",
  },
  {
    title: "General enquiries",
    description: "Press, partnerships and anything else that isn't a product question.",
    href: "/company/contact/",
    icon: "message",
  },
];

/** Decorative illustration of a support request. Hidden from assistive technology. */
function SupportVisual() {
  const topics = ["Account and billing", "Technical issue", "Integrations", "Data question"];
  return (
    <div aria-hidden="true" className="relative sm:pb-10 sm:pl-8">
      <div className="rounded-[var(--radius-panel)] bg-white p-6 shadow-frame md:p-8">
        <div className="flex items-center gap-3">
          <span className="flex size-11 items-center justify-center rounded-xl bg-tint-orange text-tint-orange-fg">
            <LifeBuoy className="size-5" />
          </span>
          <span className="flex-1">
            <span className="block h-3 w-2/5 rounded-full bg-ink/80" />
            <span className="mt-2 block h-2.5 w-1/4 rounded-full bg-sand-2" />
          </span>
        </div>
        <p className="mt-7 kicker kicker-sm">Topic</p>
        <div className="mt-3 flex flex-wrap gap-2">
          {topics.map((topic, i) => (
            <span
              key={topic}
              className={cn("rounded-full px-3 py-1 type-xs font-semibold", i === 1 ? "bg-ink text-white" : "bg-sand text-ink-2")}
            >
              {topic}
            </span>
          ))}
        </div>
        <p className="mt-6 kicker kicker-sm">Describe the issue</p>
        <div className="mt-3 space-y-2.5 rounded-2xl border border-line p-4">
          <span className="block h-2.5 w-11/12 rounded-full bg-sand-2" />
          <span className="block h-2.5 w-4/5 rounded-full bg-sand-2" />
          <span className="block h-2.5 w-3/5 rounded-full bg-sand-2" />
          <span className="block h-2.5 w-2/3 rounded-full bg-sand-2" />
        </div>
        <div className="mt-6 flex items-center justify-between gap-4">
          <span className="h-2.5 w-1/3 rounded-full bg-sand-2" />
          <span className="rounded-full bg-ink px-4 py-2 type-xs font-semibold text-white">Submit request</span>
        </div>
      </div>
      <div className="absolute bottom-0 left-0 hidden w-60 rounded-2xl bg-white p-4 shadow-pop ring-1 ring-line sm:block">
        <div className="flex items-center gap-3">
          <span className="flex size-9 items-center justify-center rounded-lg bg-tint-violet text-tint-violet-fg">
            <BookOpen className="size-4" />
          </span>
          <span className="type-small font-semibold">Help Centre</span>
        </div>
        <span className="mt-3 block h-2 w-full rounded-full bg-sand-2" />
        <span className="mt-2 block h-2 w-3/4 rounded-full bg-sand-2" />
      </div>
    </div>
  );
}

/**
 * Support page (/support/): routes to self-service help, the support contact
 * form and frequently asked questions. The footer links to #faq.
 */
export function SupportTemplate() {
  const routes = liveRoutes(supportRoutes);
  const faqs = isLive("/status/") ? [...supportFaqs, statusFaq] : supportFaqs;

  return (
    <>
      <PageHero
        path="/support/"
        eyebrow="Support"
        title="How can we help?"
        lead={`Find answers in the Help Centre, browse the documentation or send a request to the ${site.name} support team.`}
        actions={
          <>
            <ButtonLink href="/support/#contact" size="lg" arrow>
              Contact support
            </ButtonLink>
            <ButtonLink href="/help/" variant="secondary" size="lg">
              Browse the Help Centre
            </ButtonLink>
          </>
        }
        aside={<SupportVisual />}
      />

      {/* Self-service routes */}
      <Section tone="white" labelledBy="routes-heading">
        <SectionHeading
          id="routes-heading"
          eyebrow="Self-service"
          title="Find the answer yourself"
          description="Start with the Help Centre and the documentation. If you still need help, send a request below."
        />
        <div className={cn("mt-12 grid gap-4 sm:grid-cols-2", gridColumns(routes.length))}>
          {routes.map((route) => (
            <FeatureCard
              key={route.href}
              icon={route.icon}
              tint={route.tint}
              title={route.title}
              description={route.description}
              href={route.href}
            />
          ))}
        </div>
      </Section>

      {/* Contact support */}
      <Section tone="sand" id="contact" labelledBy="contact-heading">
        <div className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
          <div>
            <SectionHeading
              id="contact-heading"
              eyebrow="Contact"
              title="Contact support"
              description="Choose the closest topic and describe what you need, so your request reaches the right people."
            />
            <div className="mt-10 rounded-[var(--radius-card)] border border-line bg-white p-6 md:p-8">
              <h3 className="type-title">Include in your request</h3>
              <CheckList items={supportRequestTips} className="mt-5" />
            </div>
          </div>
          <LeadForm variant="support" endpoint={site.forms.endpoint} />
        </div>
      </Section>

      {/* Other teams */}
      <LinkCardsSection
        id="other-heading"
        eyebrow="Other questions"
        title="Looking for something else?"
        description="Some questions are better answered by another team."
        items={otherRoutes}
      />

      {/* FAQ: the footer links to /support/#faq */}
      <Section tone="white" id="faq" labelledBy="faq-heading">
        <div className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr]">
          <SectionHeading
            id="faq-heading"
            eyebrow="FAQ"
            title="Frequently asked questions"
            description="Quick answers to common questions about your account, the product and getting help."
            size="large"
          />
          <FAQList items={faqs} />
        </div>
      </Section>

      <FinalCTA />
    </>
  );
}
