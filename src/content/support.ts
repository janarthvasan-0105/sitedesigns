import type { IconName } from "@/lib/icons";
import type { QA } from "./types";

/**
 * Copy for the Support section (/support/, /help/, /status/) and the Account
 * pages (/login/, /signup/).
 *
 * Rules (handoff rule 8): no response times, SLAs, uptime figures, plan
 * entitlements or other claims. Anything that depends on an external system
 * (help centre, status provider, authentication) is shown as a placeholder by
 * the templates until the matching `site.links.*` value is set.
 */

// ---------------------------------------------------------------------------
// Support (/support/)
// ---------------------------------------------------------------------------

/** What to include in a support request, shown beside the contact form. */
export const supportRequestTips: readonly string[] = [
  "The email address on your account",
  "What you were trying to do, and what happened instead",
  "Steps that reproduce the issue, if you can share them",
  "Your browser and operating system for technical issues",
];

export const supportFaqs: readonly QA[] = [
  [
    "How do I contact support?",
    "Use the contact form on this page. Choose the topic that best matches your question, describe what happened in as much detail as you can, and enter an email address you can access so the team can reply.",
  ],
  [
    "I can't log in to my account. What should I do?",
    "Check that you're using the email address your account was created with. If you still can't log in, send a request with the topic \"Account and billing\" and include the email address on the account. Don't include your password in a support request.",
  ],
  [
    "How do I report a technical issue?",
    "Send a request with the topic \"Technical issue\". Include what you were doing, what you expected to happen, what happened instead, and your browser and operating system. Steps to reproduce the issue help the team investigate faster.",
  ],
  [
    "Where can I find product documentation?",
    "Product documentation lives in the Help Centre. Developers can find documentation for the API, webhooks and MCP in the developer documentation.",
  ],
  [
    "Who do I talk to about plans and pricing?",
    "For questions about plans and pricing, contact the sales team. For questions about billing on an existing account, contact support and choose the topic \"Account and billing\".",
  ],
  [
    "How do I raise a security or privacy concern?",
    "Contact support and describe the concern. Don't include passwords, API keys or other secrets in your message. Information about how customer data is protected is in the Trust Centre.",
  ],
];

/** Added to the support FAQ only while the /status/ page is live. */
export const statusFaq: QA = [
  "Where can I check the status of the platform?",
  "Start with the System status page. If something still isn't working as expected, contact support with the topic \"Technical issue\" and describe what you're seeing.",
];

// ---------------------------------------------------------------------------
// Help Centre (/help/)
// ---------------------------------------------------------------------------

export type HelpTopic = {
  title: string;
  description: string;
  icon: IconName;
};

export const helpTopics: readonly HelpTopic[] = [
  {
    title: "Getting started",
    description: "Set up your workspace, invite your team and find your way around the platform.",
    icon: "rocket",
  },
  {
    title: "Account and billing",
    description: "Manage your profile, users, invoices and payment details.",
    icon: "settings",
  },
  {
    title: "Integrations",
    description: "Connect your CRM, email and workflow tools, and keep data in sync.",
    icon: "plug",
  },
  {
    title: "Data and enrichment",
    description: "Search for people and companies, enrich records and keep your data accurate.",
    icon: "database",
  },
  {
    title: "Outreach and sequences",
    description: "Build sequences, send emails and manage multichannel outreach.",
    icon: "send",
  },
  {
    title: "Admin and security",
    description: "Configure permissions, sign-in settings and workspace-wide controls.",
    icon: "shield",
  },
];

// ---------------------------------------------------------------------------
// System status (/status/)
// ---------------------------------------------------------------------------

export type StatusComponent = {
  name: string;
  description: string;
  icon: IconName;
};

export const statusComponents: readonly StatusComponent[] = [
  { name: "Web app", description: "The browser application your team signs in to.", icon: "globe" },
  { name: "API", description: "Programmatic access for custom integrations.", icon: "code" },
  { name: "Data enrichment", description: "Contact and company enrichment jobs.", icon: "database" },
  { name: "Email sending", description: "Outbound email from sequences and campaigns.", icon: "mail" },
  { name: "Integrations", description: "Connections to CRM, email and workflow tools.", icon: "plug" },
];

// ---------------------------------------------------------------------------
// Account (/login/, /signup/)
// ---------------------------------------------------------------------------

export type AuthPanel = {
  title: string;
  points: readonly string[];
};

/** Brand panel beside the login and signup forms: generic capabilities, no claims. */
export const authPanels: Record<"login" | "signup", AuthPanel> = {
  login: {
    title: "Pick up where your team left off.",
    points: [
      "Return to your saved searches, lists and sequences",
      "Review replies, tasks and meetings in one place",
      "See how outreach is performing across your team",
    ],
  },
  signup: {
    title: "Find, enrich and engage your best-fit buyers.",
    points: [
      "Search for people and companies that match your ideal customer profile",
      "Keep contact and company records enriched and up to date",
      "Run personalised, multichannel outreach from one workspace",
      "Measure what works with built-in analytics",
    ],
  },
};
