import type { QA } from "./types";

/**
 * Pricing data (Template F).
 *
 * Handoff section 4: do NOT invent prices, plan names, limits or feature
 * entitlements. Every value below is an explicit placeholder. Set `approved`
 * to true only after product/business sign-off; until then the page shows a
 * visible placeholder notice.
 *
 * Price values: number (amount per unit), "custom" (contact sales) or null (not yet supplied).
 * Comparison values: true / false / short text, or null (to be confirmed).
 */

export type PlanPrice = number | "custom" | null;

export type Plan = {
  id: string;
  name: string;
  audience: string;
  monthly: PlanPrice;
  annual: PlanPrice;
  unit: string;
  highlighted?: boolean;
  cta: { label: string; href: string };
  inclusions: readonly string[];
};

export type ComparisonValue = boolean | string | null;

type Pricing = {
  approved: boolean;
  currency: string;
  annualNote: string;
  plans: readonly Plan[];
  comparison: readonly { group: string; rows: readonly { label: string; values: readonly ComparisonValue[] }[] }[];
  usage: readonly { title: string; body: string }[];
  addOns: readonly { title: string; body: string }[];
  enterprise: readonly string[];
  faqs: readonly QA[];
};

export const pricing: Pricing = {
  approved: false,
  currency: "USD",
  annualNote: "Annual billing terms to be confirmed",
  plans: [
    { id: "plan-1", name: "Plan 1", audience: "For individuals getting started", monthly: null, annual: null, unit: "per user / month", cta: { label: "Get started", href: "/signup/" }, inclusions: [] },
    { id: "plan-2", name: "Plan 2", audience: "For growing sales teams", monthly: null, annual: null, unit: "per user / month", cta: { label: "Get started", href: "/signup/" }, inclusions: [] },
    { id: "plan-3", name: "Plan 3", audience: "For teams scaling multichannel outreach", monthly: null, annual: null, unit: "per user / month", highlighted: true, cta: { label: "Get started", href: "/signup/" }, inclusions: [] },
    { id: "plan-4", name: "Plan 4", audience: "For large organisations with advanced needs", monthly: "custom", annual: "custom", unit: "", cta: { label: "Contact sales", href: "/contact-sales/" }, inclusions: [] },
  ],

  /** Rows grouped by platform category. Each values array has one entry per plan, in order. */
  comparison: [
    { group: "Sales Intelligence", rows: ["People and company search", "Advanced filters", "Buying intent", "Buying signals"] },
    { group: "Data & Enrichment", rows: ["Contact and company enrichment", "CRM enrichment", "Bulk and CSV enrichment", "Data verification"] },
    { group: "Sales Engagement", rows: ["Email sequences", "Multichannel steps", "A/B testing", "Deliverability tools"] },
    { group: "AI & Automation", rows: ["AI assistant", "AI personalisation", "AI workflows and agents"] },
    { group: "Inbound", rows: ["Website visitor identification", "Form enrichment", "Lead routing", "Meeting scheduling"] },
    { group: "Analytics & Intelligence", rows: ["Reports and dashboards", "Conversation intelligence"] },
    { group: "Administration", rows: ["Team management", "Single sign-on (SSO)", "Advanced permissions", "Dedicated support"] },
  ].map((g) => ({
    group: g.group,
    rows: g.rows.map((label) => ({ label, values: [null, null, null, null] })),
  })),

  usage: [
    { title: "Credits", body: "Explain what consumes credits (for example contact reveals, exports or enrichment), how many are included per plan and what happens when they run out." },
    { title: "Limits", body: "List any per-user or per-workspace limits such as mailboxes, sequences or API calls, once approved." },
    { title: "Top-ups", body: "Explain whether additional credits can be purchased and how they are billed." },
  ],

  addOns: [
    { title: "Additional credits", body: "Add-on details to be confirmed." },
    { title: "Additional mailboxes", body: "Add-on details to be confirmed." },
    { title: "Advanced data packages", body: "Add-on details to be confirmed." },
    { title: "Premium support", body: "Add-on details to be confirmed." },
  ],

  enterprise: [
    "Single sign-on and advanced access controls",
    "Custom contracts, security reviews and data processing terms",
    "Volume pricing for large teams",
    "Dedicated onboarding and account management",
  ],

  faqs: [
    ["Is there a free option?", "TODO: Describe the free plan or trial terms here once approved by the business team."],
    ["Can I switch plans later?", "TODO: Explain upgrade, downgrade and proration rules once approved."],
    ["How does annual billing work?", "TODO: Explain annual billing terms and any discount once approved."],
    ["What counts as a credit?", "TODO: Define credit consumption clearly once approved, with examples."],
    ["Do you offer discounts for startups or non-profits?", "TODO: Describe any approved programs here, or remove this question."],
    ["How do I contact sales?", "Use the Contact Sales page to discuss team size, enterprise requirements and custom terms."],
  ],
};
