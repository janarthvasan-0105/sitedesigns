import type { IconName } from "@/lib/icons";
import { site } from "./site";
import type { QA, Tint } from "./types";

/**
 * Homepage copy (Template A, handoff section 7).
 *
 * Copy describes the platform in general terms only. It makes no claims about
 * metrics, data coverage, customers, certifications or pricing (handoff rule 8).
 * Platform categories, features and solutions are referenced by id or slug and
 * resolved (and filtered with isLive) by the homepage template.
 */

export const homeHero = {
  /** Kept short so the pill stays on one line at 375px. */
  eyebrow: "One platform for go-to-market teams",
  /** Rendered as one H1; each line is a separate sentence on its own line. */
  titleLines: ["Find your best-fit buyers.", "Engage them in context.", "Win the deals that matter."],
  lead: `${site.name} brings prospect search, data enrichment, multichannel outreach, AI assistance and analytics into one workspace, so your team spends less time switching between tools and more time with the right buyers.`,
  emailLabel: "Work email",
  emailPlaceholder: "Enter your work email",
  submitLabel: "Get started",
  demoPrompt: "Prefer a guided walkthrough?",
  demoLabel: "Book a demo",
} as const;

export type HomeValueProp = {
  id: string;
  verb: string;
  icon: IconName;
  tint: Tint;
  title: string;
  description: string;
  /** Platform category ids this proposition links to, in display order. */
  categories: readonly string[];
};

export const homeValueIntro = {
  eyebrow: "How it fits together",
  title: "One workflow, from first search to signed deal",
  description:
    "Every step shares the same contacts, accounts and activity, so the context you gather while prospecting carries through to outreach, follow-up and reporting.",
} as const;

export const homeValueProps: readonly HomeValueProp[] = [
  {
    id: "find",
    verb: "Find",
    icon: "radar",
    tint: "orange",
    title: "Find the accounts and people that fit",
    description:
      "Search companies and contacts by the attributes that define your ideal customer, keep records complete with enrichment and focus on the accounts showing buying signals.",
    categories: ["sales-intelligence", "data-enrichment"],
  },
  {
    id: "engage",
    verb: "Engage",
    icon: "send",
    tint: "mint",
    title: "Reach buyers with outreach that feels personal",
    description:
      "Run sequences across email, calls and tasks, and use AI research and drafting to make each message relevant to the person who receives it.",
    categories: ["sales-engagement", "ai"],
  },
  {
    id: "win",
    verb: "Win",
    icon: "trending",
    tint: "rose",
    title: "Win by acting on what moves deals forward",
    description:
      "Respond to inbound interest while it is fresh, route leads to the right owner and use analytics and conversation insight to see what is working.",
    categories: ["inbound", "analytics"],
  },
];

export const homePlatform = {
  eyebrow: "Platform",
  /** No count in the title: the tabs show only live categories. */
  title: "Every capability area, one connected platform",
  description:
    "Each area works on its own and alongside the others, sharing the same data. Every card links to the area and its key features.",
  /** Feature links shown per category (the handoff asks for four to six). */
  featureLimit: 6,
  /**
   * Feature slugs to highlight per category id, in display order. Non-live
   * slugs are skipped; if fewer than four remain, the first live features fill in.
   */
  featured: {
    "sales-intelligence": ["prospecting", "people-search", "company-search", "lookalike-search", "buying-intent", "buying-signals"],
    "data-enrichment": ["contact-enrichment", "company-enrichment", "crm-enrichment", "waterfall-enrichment", "data-verification", "job-change-tracking"],
    "sales-engagement": ["email-sequences", "multichannel-outreach", "email-personalization", "ai-email-writing", "email-deliverability", "ab-testing"],
    ai: ["ai-assistant", "ai-agents", "ai-workflows", "ai-prospect-research", "ai-lead-scoring", "ai-account-research"],
    inbound: ["website-visitor-identification", "form-enrichment", "lead-qualification", "lead-routing", "inbound-automation", "meeting-scheduling"],
    analytics: ["dashboards", "reports", "pipeline-analytics", "meeting-intelligence", "conversation-intelligence", "deal-insights"],
  } as Record<string, readonly string[]>,
  exploreLabel: "Explore the platform",
} as const;

export const homeProof = {
  eyebrow: "Proof points",
  title: "Data, coverage and results",
  description:
    "TODO: Introduce the figures below in one sentence. Publish each figure only after the data team has verified it.",
  labels: ["Contacts and companies", "Data refresh cadence", "Customers", "Integrations"],
} as const;

export const homeAi = {
  categoryId: "ai",
  eyebrow: "AI & Automation",
  title: "Let AI handle the groundwork.",
  /** Review and approval controls are not described until product confirms them (see the AI category FAQs). */
  description:
    "Use AI to research prospects, draft personalised outreach, score leads and run multi-step workflows, so more of your team's day goes to conversations with buyers.",
  /**
   * AI features shown as the checklist, in display order. Descriptions are
   * homepage-specific and avoid speed or scale claims.
   */
  features: [
    { slug: "ai-assistant", description: "Ask in plain language to find prospects, summarise accounts or draft messages." },
    { slug: "ai-prospect-research", description: "Briefings on a prospect's role, priorities and recent activity." },
    { slug: "ai-personalization", description: "Personalised openers and message variations for each prospect." },
    { slug: "ai-lead-scoring", description: "Scores based on fit and engagement, so reps know where to focus." },
    { slug: "ai-agents", description: "Agents for multi-step tasks such as account research and list building." },
    { slug: "ai-workflows", description: "Workflows that combine triggers, AI steps and actions." },
  ],
  exploreLabel: "Explore AI & Automation",
} as const;

export const homeSolutions = {
  eyebrow: "Solutions",
  title: "Built around how your team works",
  description:
    "See how the platform supports sales, sales development, operations and marketing teams, as well as founders and agencies.",
  /** Solution slugs from solutions.ts, in display order. */
  slugs: ["sales-teams", "sales-development", "revenue-operations", "marketing-teams", "founders", "agencies"],
  exploreLabel: "Explore all solutions",
} as const;

export const homeCustomers = {
  eyebrow: "Customers",
  title: "Customer stories, in their own words",
  description: "TODO: Introduce the customer logos and quotes below. Publish each one only with the customer's written approval.",
} as const;

export const homeCaseStudy = {
  eyebrow: "Case study",
  title: "How customers put the platform to work",
  description:
    "TODO: Summarise the featured customer story (the challenge, the approach and the verified results) once the customer has approved it for publication.",
  placeholderLabel: "Case study: approved customer story required",
  placeholderNote:
    "Add the customer's name, challenge, approach and results only with their written approval. Every metric must be verified before publishing.",
  resultLabels: ["Primary result", "Secondary result"],
} as const;

export const homePricing = {
  eyebrow: "Pricing",
  title: "Find the right plan for your team",
  description:
    "Compare plans, usage and add-ons on the pricing page, or talk to sales about requirements for larger teams.",
  /** What visitors can review on the pricing page. No plan names, prices or entitlements. */
  topics: [
    ["Plan comparison", "See how capabilities compare across plans."],
    ["Usage", "How usage is measured as your team grows."],
    ["Add-ons", "Optional extras to add when your team needs them."],
    ["Larger teams", "Talk to sales about requirements for larger organisations."],
  ],
  primaryLabel: "View pricing",
  secondaryLabel: "Contact sales",
} as const;

export const homeFaqIntro = {
  eyebrow: "FAQ",
  title: "Frequently asked questions",
  description: "Quick answers about the platform. If you need something else, our team can help.",
} as const;

export const homeFaqs: readonly QA[] = [
  [
    `What is ${site.name}?`,
    `${site.name} is a sales intelligence and engagement platform. It brings prospect search, data enrichment, multichannel outreach, AI assistance, inbound tools and analytics together, so go-to-market teams can work from one place.`,
  ],
  [
    `Who is ${site.name} for?`,
    "It is designed for go-to-market teams, including sales, sales development, revenue operations, marketing and growth teams, as well as founders and agencies. The solutions pages show how the platform fits each of them.",
  ],
  [
    "How do I get started?",
    "Enter your work email at the top of this page, or select Get Started, to create an account. If you would like a guided walkthrough first, book a demo with our team.",
  ],
  [
    `Does ${site.name} work with the tools we already use?`,
    "The platform connects with CRM, email, marketing, data and workflow tools, and offers an API, webhooks and an MCP server for custom integrations. The integrations directory lists each available connection and what it supports.",
  ],
  [
    "How much does it cost?",
    "Plans, usage and add-ons are described on the pricing page. If you have a larger team or specific requirements, contact sales to discuss the options.",
  ],
  [
    "How is customer data protected?",
    "Security, privacy and compliance information is published on the Trust pages. If your organisation needs to complete a security review, contact sales and the team will help.",
  ],
];
