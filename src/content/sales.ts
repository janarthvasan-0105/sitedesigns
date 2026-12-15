import { site } from "./site";
import type { Pair, QA, Tint } from "./types";
import type { IconName } from "@/lib/icons";

/**
 * Copy for the Enterprise plan page and the Contact Sales / Book a Demo pages.
 *
 * Rule 4: no invented claims. Nothing here states prices, entitlements,
 * response times, certifications, customers or metrics. Capabilities only
 * restate what other content files already describe (pricing.enterprise,
 * the enterprise solution page, developer and trust pages).
 */

type LinkItem = { label: string; href: string; description: string };

// ---------------------------------------------------------------------------
// Enterprise plan page (/enterprise/)
// ---------------------------------------------------------------------------

export const enterpriseCapabilities: readonly {
  title: string;
  description: string;
  icon: IconName;
  tint: Tint;
  href?: string;
}[] = [
  {
    title: "Governance and admin controls",
    description: "Set up roles, permissions and team structures that mirror how your organisation works, with admin controls for large teams.",
    icon: "settings",
    tint: "orange",
  },
  {
    title: "Security review support",
    description: "Work through security questionnaires, data processing terms and procurement with our team. Start with the Trust overview.",
    icon: "shield",
    tint: "violet",
    href: "/trust/",
  },
  {
    title: "Integrations and API",
    description: "Connect your CRM and data stack, or build your own workflows on the REST API, webhooks and MCP server.",
    icon: "code",
    tint: "mint",
    href: "/developers/",
  },
  {
    title: "Dedicated onboarding and support",
    description: "Plan onboarding and rollout with a dedicated team, with account management as you expand.",
    icon: "lifebuoy",
    tint: "sky",
  },
];

export const enterpriseSteps: readonly Pair[] = [
  ["Discovery", "We learn how your teams, territories and systems fit together, and agree what a successful rollout looks like."],
  ["Security review", "We work through your security questionnaire, data processing terms and procurement steps with the right people."],
  ["Pilot", "A defined group uses the platform on real workflows, measured against the success criteria agreed in discovery."],
  ["Rollout", "We plan onboarding and integrations team by team, then review adoption with you as you expand."],
];

export const enterpriseFaqs: readonly QA[] = [
  [
    "How is this page different from the enterprise solutions page?",
    `This page covers the Enterprise plan: commercial terms, security review, onboarding and support. The enterprise solutions page explains how large go-to-market organisations use ${site.name} day to day.`,
  ],
  [
    "Is enterprise pricing published?",
    "Enterprise pricing depends on your team size, usage and requirements, so it is agreed with the sales team rather than listed on the pricing page.",
  ],
  [
    "Can you support our security and procurement review?",
    "Yes. Share your questionnaire and requirements through the form on this page and we will coordinate the review with the right people. Published security, privacy and compliance information is on the Trust pages.",
  ],
  [
    "Can we run a pilot before a full rollout?",
    "A pilot can be discussed during your evaluation. Its scope, duration and success criteria are agreed with your account team.",
  ],
  [
    "Which tools can we connect?",
    "See the integrations directory for supported tools. If you need something custom, the developer pages describe the API, webhooks and MCP server.",
  ],
];

export const enterpriseFormPoints: readonly string[] = [
  "The size and structure of your go-to-market teams",
  "The CRM and data tools you need to connect",
  "Any security, procurement or contract requirements",
  "Your timeline for evaluation and rollout",
];

export const enterpriseRelated: readonly LinkItem[] = [
  {
    label: "Enterprise solutions",
    href: "/solutions/by-business-size/enterprise/",
    description: `How large go-to-market organisations use ${site.name} day to day.`,
  },
  { label: "Compare plans", href: "/pricing/#compare", description: "See how plans differ, feature by feature." },
  { label: "Trust", href: "/trust/", description: "Security, privacy and compliance information." },
];

// ---------------------------------------------------------------------------
// Lead-form pages (/contact-sales/ and /book-demo/)
// ---------------------------------------------------------------------------

export type LeadFormPageContent = {
  path: "/contact-sales/" | "/book-demo/";
  variant: "sales" | "demo";
  eyebrow: string;
  title: string;
  lead: string;
  expectations: readonly string[];
  formTitle: string;
  alternatives: readonly LinkItem[];
  faqTitle: string;
  faqs: readonly QA[];
  cta: {
    title: string;
    description: string;
    primary: { label: string; href: string };
    secondary: { label: string; href: string };
  };
};

const pricingLink: LinkItem = { label: "Pricing", href: "/pricing/", description: "Compare plans, usage and add-ons." };
const supportLink: LinkItem = { label: "Support", href: "/support/", description: "Already a customer? Get help with your account." };
const trustLink: LinkItem = { label: "Trust", href: "/trust/", description: "Security, privacy and compliance information." };

export const leadFormPages = {
  sales: {
    path: "/contact-sales/",
    variant: "sales",
    eyebrow: "Contact sales",
    title: "Let's find the right plan for your team.",
    lead: "Tell us about your team and what you need. Our sales team will follow up to talk through plans, pricing, contracts and enterprise requirements.",
    expectations: [
      "A conversation about your goals, team size and current tools",
      "Guidance on plans, usage and add-ons for your use case",
      "Help with security reviews, procurement and custom terms",
      "A tailored demo if you would like to see the platform first",
    ],
    formTitle: "Tell us about your team",
    alternatives: [
      pricingLink,
      { label: "Book a demo", href: "/book-demo/", description: "See the platform with a product specialist." },
      supportLink,
      trustLink,
    ],
    faqTitle: "Questions about contacting sales",
    faqs: [
      [
        "What should I include in my message?",
        "Your team size, the tools you use today and what you would like to achieve. Mention any security, procurement or contract requirements so the right people join the conversation.",
      ],
      [
        "Can you help with a security review?",
        'Yes. Choose "Security review" in the form and share your requirements. Published security, privacy and compliance information is available on the Trust pages.',
      ],
      [
        "Where can I learn about enterprise options?",
        "The Enterprise page gives an overview of governance, security review support, integrations and onboarding for large organisations.",
      ],
      [
        "I need help with my existing account.",
        "For account, billing and technical questions, please use the Support page so your request reaches the support team.",
      ],
    ],
    cta: {
      title: "Prefer to explore on your own?",
      description: "Create an account to get started, or compare plans and features side by side.",
      primary: { label: "Get Started", href: "/signup/" },
      secondary: { label: "Compare plans", href: "/pricing/" },
    },
  },
  demo: {
    path: "/book-demo/",
    variant: "demo",
    eyebrow: "Book a demo",
    title: `See ${site.name} in action.`,
    lead: "Tell us about your team and goals, and a product specialist will walk you through the workflows that matter most to you.",
    expectations: [
      "A conversation about your team, goals and current tools",
      "A walkthrough tailored to the workflows you care about",
      "Answers to your questions about data, outreach, integrations and setup",
      "Clear next steps, including which plan may suit your team",
    ],
    formTitle: "Request your demo",
    alternatives: [
      pricingLink,
      { label: "Contact sales", href: "/contact-sales/", description: "Talk about pricing, contracts and enterprise needs." },
      supportLink,
      trustLink,
    ],
    faqTitle: "Questions about demos",
    faqs: [
      [
        "What happens in a demo?",
        "A product specialist walks you through the parts of the platform that match your goals and answers your questions. Tell us in the form what you would like to see.",
      ],
      [
        "Who should attend?",
        "Anyone involved in the decision, for example sales leaders, operations and the people who will use the platform day to day.",
      ],
      [
        "Do I need to prepare anything?",
        "No preparation is required. Sharing your goals, current tools and team size in the form helps us make the session more relevant.",
      ],
      [
        "Can I explore the platform on my own instead?",
        "Yes. Create an account from the Get Started page and explore at your own pace.",
      ],
    ],
    cta: {
      title: "Ready to start today?",
      description: "Create an account to explore the platform, or talk to sales about plans and enterprise requirements.",
      primary: { label: "Get Started", href: "/signup/" },
      secondary: { label: "Contact sales", href: "/contact-sales/" },
    },
  },
} as const satisfies Record<"sales" | "demo", LeadFormPageContent>;
