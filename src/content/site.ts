/**
 * Global site configuration.
 *
 * "Brandname" is a deliberate placeholder: replace `name` (and the logo in
 * components/layout/Logo.tsx) once the real brand is approved.
 *
 * Any value set to `null` is a destination that does not exist yet. Components
 * read these values and render a clearly marked placeholder instead of a dead link.
 */
export const site = {
  name: "Brandname",
  /** Production origin, used for canonical URLs, the sitemap and Open Graph. */
  url: "https://www.example.com",
  description:
    "Brandname is a sales intelligence and engagement platform that helps go-to-market teams find, reach and win their best-fit buyers.",
  shortDescription:
    "One platform to find your best-fit buyers, enrich your data, engage at scale and measure what works.",

  links: {
    /** Application login. Until set, /login/ shows a development placeholder form. */
    appLogin: null as string | null,
    /** Application registration. Until set, /signup/ shows a development placeholder form. */
    appSignup: null as string | null,
    /** External developer documentation, e.g. https://docs.example.com */
    developerDocs: null as string | null,
    /** External help centre, e.g. https://help.example.com */
    helpCenter: null as string | null,
    /** External status page, e.g. https://status.example.com */
    statusPage: null as string | null,
  },

  forms: {
    /**
     * POST endpoint for contact, demo and support forms (JSON body).
     * While null, forms validate input and show a "development placeholder: not sent" message.
     */
    endpoint: null as string | null,
  },

  /** Only list active, official accounts. Empty means no social links are rendered. */
  social: [] as { label: string; href: string }[],

  announcement: {
    enabled: true,
    text: "Explore AI & Automation: assistants, agents and workflows in one place.",
    linkLabel: "Learn more",
    href: "/platform/ai/",
  },

  /** Feature flags for conditional pages and widgets in the handoff spec. */
  flags: {
    /** "System Status (only if available)" */
    statusPage: true,
    /** "GDPR (if applicable)" */
    gdprPage: true,
    /** "Chat/support widget (if enabled)" */
    chatWidget: false,
  },
} as const;

export type Site = typeof site;
