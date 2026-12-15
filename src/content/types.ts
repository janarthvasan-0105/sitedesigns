import type { IconName } from "@/lib/icons";

export type Tint = "orange" | "violet" | "mint" | "sky" | "rose" | "sand";

/** [title, description] */
export type Pair = readonly [string, string];

/** [question, answer] */
export type QA = readonly [string, string];

/**
 * Where a page came from:
 * - "sitemap": listed in section 6 of the handoff sitemap.
 * - "navigation": listed in a header mega-menu (section 3) but missing from the
 *   sitemap. Added so every menu link resolves; review before launch.
 */
export type PageOrigin = "sitemap" | "navigation";

// ---------------------------------------------------------------------------
// Platform
// ---------------------------------------------------------------------------

export type Feature = {
  slug: string;
  name: string;
  path: string;
  icon: IconName;
  tagline: string;
  summary: string;
  problem: string;
  points: readonly Pair[];
  origin?: PageOrigin;
};

export type ProductMock = "prospects" | "enrichment" | "sequence" | "assistant" | "inbound" | "analytics";

export type PlatformCategory = {
  id: string;
  name: string;
  menuLabel: string;
  overviewLabel: string;
  path: string;
  icon: IconName;
  tint: Tint;
  mock: ProductMock;
  tagline: string;
  summary: string;
  workflow: readonly Pair[];
  benefits: readonly Pair[];
  /** Paths of solution pages that commonly use this category. */
  solutions: readonly string[];
  faqs: readonly QA[];
  features: readonly Feature[];
};

// ---------------------------------------------------------------------------
// Solutions
// ---------------------------------------------------------------------------

export type Solution = {
  slug: string;
  name: string;
  path: string;
  icon: IconName;
  /** Audience-specific hero headline. */
  headline: string;
  summary: string;
  /** Short statements of the audience's problems. */
  challenges: readonly string[];
  /** Platform feature slugs (or category ids) most relevant to this audience. */
  capabilities: readonly string[];
  benefits: readonly Pair[];
  /** Slugs of related solution pages. */
  related?: readonly string[];
  origin?: PageOrigin;
};

export type SolutionGroup = {
  id: string;
  name: string;
  path: string;
  icon: IconName;
  tint: Tint;
  intro: string;
  workflow: readonly Pair[];
  items: readonly Solution[];
};

// ---------------------------------------------------------------------------
// Integrations
// ---------------------------------------------------------------------------

export type IntegrationCategory = {
  id: string;
  name: string;
  menuLabel: string;
  path: string;
  icon: IconName;
  description: string;
};

export type Integration = {
  slug: string;
  name: string;
  /** Detail page path, or a developer page for API/Webhooks/MCP listings. */
  path: string;
  /** Text monogram for the placeholder logo tile. Replace with approved partner logos. */
  monogram: string;
  tint: Tint;
  categories: readonly string[];
  tagline: string;
  kind: "partner" | "developer";
  detail?: IntegrationDetail;
};

export type IntegrationDetail = {
  summary: string;
  enables: readonly Pair[];
  syncedData: readonly string[];
  actions: readonly string[];
  setup: readonly string[];
  workflow: readonly string[];
  requirements: readonly string[];
  faqs: readonly QA[];
};

// ---------------------------------------------------------------------------
// Content blocks for company, trust, support and legal pages
// ---------------------------------------------------------------------------

export type Block =
  | { type: "prose"; title?: string; paragraphs: readonly string[] }
  | { type: "cards"; title: string; intro?: string; items: readonly { title: string; body: string; icon?: IconName }[] }
  | { type: "checklist"; title: string; intro?: string; items: readonly string[] }
  | { type: "steps"; title: string; intro?: string; items: readonly Pair[] }
  | { type: "links"; title: string; intro?: string; items: readonly { label: string; href: string; description?: string }[] }
  | { type: "placeholder"; title: string; label: string; note: string }
  | { type: "people"; title: string; intro?: string; count: number }
  | { type: "stats"; title: string; labels: readonly string[] }
  | { type: "faq"; title: string; items: readonly QA[] }
  | { type: "form"; title: string; intro?: string; variant: "contact" | "support" | "partner" | "press" };

export type ContentPage = {
  slug: string;
  name: string;
  path: string;
  icon: IconName;
  eyebrow: string;
  headline: string;
  lead: string;
  seoDescription: string;
  blocks: readonly Block[];
  /** Optional illustrative code sample (developer pages). */
  code?: { label: string; language: string; snippet: string };
  /** If false, the page is treated as planned and hidden from navigation. */
  enabled?: boolean;
};
