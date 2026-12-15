import { companyPages } from "./company";
import { developerPages, integrationCategories, popularIntegrations } from "./integrations";
import { legalDocs } from "./legal";
import { platformCategories } from "./platform";
import { site } from "./site";
import { solutionGroups } from "./solutions";
import { trustPages } from "./trust";
import type { PageOrigin } from "./types";

/**
 * Page registry: the single source of truth for every marketing URL.
 *
 * - Routes, metadata, breadcrumbs, the header/footer, sitemap.xml and the
 *   HTML sitemap all read from here.
 * - A page with status "planned" is never linked (handoff rule 10, "no dead
 *   links"). It still appears in the internal inventory at /internal/inventory/.
 */

export type Template =
  | "home"
  | "platform-overview"
  | "platform-category"
  | "platform-feature"
  | "solutions-overview"
  | "solution-group"
  | "solution"
  | "integrations-hub"
  | "integration-directory"
  | "integration-category"
  | "integration"
  | "developers-hub"
  | "developer"
  | "pricing"
  | "enterprise"
  | "lead-form"
  | "company-hub"
  | "company"
  | "trust-hub"
  | "trust"
  | "support"
  | "help"
  | "status"
  | "auth"
  | "legal"
  | "sitemap";

export type Section =
  | "Home"
  | "Platform"
  | "Solutions"
  | "Integrations"
  | "Developers"
  | "Pricing & Sales"
  | "Company"
  | "Trust & Legal"
  | "Support"
  | "Account";

export type PageStatus = "live" | "planned";

export type PageEntry = {
  path: string;
  /** Short name used in navigation and breadcrumbs. */
  name: string;
  /** Unique <title> (the layout appends the brand name). */
  title: string;
  /** Unique meta description (about 155 characters or fewer). */
  description: string;
  template: Template;
  section: Section;
  parent?: string;
  origin: PageOrigin;
  status: PageStatus;
};

function describe(text: string, max = 158) {
  if (text.length <= max) return text;
  const cut = text.slice(0, max - 1);
  return `${cut.slice(0, cut.lastIndexOf(" "))}…`;
}

const entries: PageEntry[] = [];

function add(entry: Omit<PageEntry, "origin" | "status"> & { origin?: PageOrigin; status?: PageStatus }) {
  entries.push({ origin: "sitemap", status: "live", ...entry, description: describe(entry.description) });
}

// Home -----------------------------------------------------------------------
add({
  path: "/",
  name: "Home",
  title: `${site.name}: Sales intelligence and engagement platform`,
  description: site.description,
  template: "home",
  section: "Home",
});

// Platform -------------------------------------------------------------------
add({
  path: "/platform/",
  name: "Platform",
  title: "Platform overview",
  description: "Explore sales intelligence, data enrichment, sales engagement, AI and automation, inbound and analytics capabilities in one go-to-market platform.",
  template: "platform-overview",
  section: "Platform",
  parent: "/",
});

for (const category of platformCategories) {
  add({
    path: category.path,
    name: category.name,
    title: `${category.name} overview`,
    description: category.summary,
    template: "platform-category",
    section: "Platform",
    parent: "/platform/",
  });
  for (const feature of category.features) {
    add({
      path: feature.path,
      name: feature.name,
      title: `${feature.name} | ${category.name}`,
      description: feature.summary,
      template: "platform-feature",
      section: "Platform",
      parent: category.path,
      origin: feature.origin,
    });
  }
}

// Solutions ------------------------------------------------------------------
add({
  path: "/solutions/",
  name: "Solutions",
  title: "Solutions for every team, use case, size and industry",
  description: "Find the right go-to-market workflows for your team, use case, business size and industry.",
  template: "solutions-overview",
  section: "Solutions",
  parent: "/",
});

for (const group of solutionGroups) {
  add({
    path: group.path,
    name: group.name,
    title: `Solutions ${group.name.toLowerCase()}`,
    description: `${group.intro} Explore solutions ${group.name.toLowerCase()}.`,
    template: "solution-group",
    section: "Solutions",
    parent: "/solutions/",
  });
  for (const solution of group.items) {
    add({
      path: solution.path,
      name: solution.name,
      title: `${solution.name} solutions`,
      description: solution.summary,
      template: "solution",
      section: "Solutions",
      parent: group.path,
      origin: solution.origin,
    });
  }
}

// Integrations ---------------------------------------------------------------
add({
  path: "/integrations/",
  name: "Integrations",
  title: "Integrations",
  description: "Connect the platform to your CRM, email, marketing, workflow and AI tools, or build your own integration with the API, webhooks and MCP.",
  template: "integrations-hub",
  section: "Integrations",
  parent: "/",
});
add({
  path: "/integrations/all/",
  name: "All Integrations",
  title: "All integrations directory",
  description: "Browse every available integration by category, from CRM and email to workflow automation, data and AI.",
  template: "integration-directory",
  section: "Integrations",
  parent: "/integrations/",
});
for (const category of integrationCategories) {
  add({
    path: category.path,
    name: category.name,
    title: category.name,
    description: `${category.description} Browse ${category.name.toLowerCase()}.`,
    template: "integration-category",
    section: "Integrations",
    parent: "/integrations/",
  });
}
for (const integration of popularIntegrations) {
  add({
    path: integration.path,
    name: integration.name,
    title: `${integration.name} integration`,
    description: integration.detail?.summary ?? integration.tagline,
    template: "integration",
    section: "Integrations",
    parent: "/integrations/",
  });
}

// Developers -----------------------------------------------------------------
add({
  path: "/developers/",
  name: "Developers",
  title: "Developers",
  description: "Build on the platform with the REST API, webhooks and MCP server. Find documentation and developer resources.",
  template: "developers-hub",
  section: "Developers",
  parent: "/",
});
for (const page of developerPages) {
  add({
    path: page.path,
    name: page.name,
    title: `${page.name} | Developers`,
    description: page.seoDescription,
    template: "developer",
    section: "Developers",
    parent: "/developers/",
  });
}

// Pricing and sales ----------------------------------------------------------
add({
  path: "/pricing/",
  name: "Pricing",
  title: "Pricing and plans",
  description: "Compare plans, features, usage and add-ons, and find the right option for your team.",
  template: "pricing",
  section: "Pricing & Sales",
  parent: "/",
});
add({
  path: "/enterprise/",
  name: "Enterprise",
  title: "Enterprise plan",
  description: "Security, governance, integrations and dedicated support for large go-to-market organisations. Talk to sales about enterprise requirements.",
  template: "enterprise",
  section: "Pricing & Sales",
  parent: "/",
});
add({
  path: "/contact-sales/",
  name: "Contact Sales",
  title: "Contact sales",
  description: "Talk to the sales team about plans, pricing, team size and enterprise requirements.",
  template: "lead-form",
  section: "Pricing & Sales",
  parent: "/",
});
add({
  path: "/book-demo/",
  name: "Book a Demo",
  title: "Book a demo",
  description: "See the platform in action with a product specialist and get answers tailored to your team.",
  template: "lead-form",
  section: "Pricing & Sales",
  parent: "/",
});

// Company --------------------------------------------------------------------
add({
  path: "/company/",
  name: "Company",
  title: "Company",
  description: "Learn about the company, our mission, leadership, careers, press, news and partners.",
  template: "company-hub",
  section: "Company",
  parent: "/",
});
for (const page of companyPages) {
  add({
    path: page.path,
    name: page.name,
    title: page.name,
    description: page.seoDescription,
    template: "company",
    section: "Company",
    parent: "/company/",
  });
}

// Trust ----------------------------------------------------------------------
add({
  path: "/trust/",
  name: "Trust",
  title: "Trust: security, privacy and compliance",
  description: "How customer data is protected: security, privacy, compliance, data processing and responsible AI.",
  template: "trust-hub",
  section: "Trust & Legal",
  parent: "/",
});
for (const page of trustPages) {
  add({
    path: page.path,
    name: page.name,
    title: `${page.name} | Trust`,
    description: page.seoDescription,
    template: "trust",
    section: "Trust & Legal",
    parent: "/trust/",
    status: page.enabled === false ? "planned" : "live",
  });
}

// Support --------------------------------------------------------------------
add({
  path: "/support/",
  name: "Support",
  title: "Support",
  description: "Get help with your account and the product: contact support, browse documentation and find answers to common questions.",
  template: "support",
  section: "Support",
  parent: "/",
});
add({
  path: "/help/",
  name: "Help Centre",
  title: "Help Centre",
  description: "Guides and answers for getting started, managing your account, integrations, data and outreach.",
  template: "help",
  section: "Support",
  parent: "/",
});
add({
  path: "/status/",
  name: "System Status",
  title: "System status",
  description: "Where to check the status of the platform and its services.",
  template: "status",
  section: "Support",
  parent: "/",
  status: site.flags.statusPage ? "live" : "planned",
});

// Account --------------------------------------------------------------------
add({
  path: "/login/",
  name: "Log in",
  title: "Log in",
  description: `Log in to your ${site.name} account.`,
  template: "auth",
  section: "Account",
  parent: "/",
});
add({
  path: "/signup/",
  name: "Get Started",
  title: "Get started",
  description: `Create your ${site.name} account and start finding and engaging your best-fit buyers.`,
  template: "auth",
  section: "Account",
  parent: "/",
});

// Legal ----------------------------------------------------------------------
for (const doc of legalDocs) {
  add({
    path: doc.path,
    name: doc.name,
    title: doc.name,
    description: doc.description,
    template: "legal",
    section: "Trust & Legal",
    parent: "/",
  });
}
add({
  path: "/sitemap/",
  name: "Sitemap",
  title: "Sitemap",
  description: "A complete list of pages on this website.",
  template: "sitemap",
  section: "Support",
  parent: "/",
});

// ---------------------------------------------------------------------------
// Queries
// ---------------------------------------------------------------------------

const byPath = new Map(entries.map((e) => [e.path, e]));

if (byPath.size !== entries.length) {
  const seen = new Set<string>();
  const dupes = entries.filter((e) => (seen.has(e.path) ? true : (seen.add(e.path), false))).map((e) => e.path);
  throw new Error(`Duplicate paths in page registry: ${dupes.join(", ")}`);
}

export const allEntries: readonly PageEntry[] = entries;

export function getEntry(path: string): PageEntry | undefined {
  return byPath.get(path);
}

/** Entry for a path, throwing at build time if a route has no registry entry. */
export function requireEntry(path: string): PageEntry {
  const entry = byPath.get(path);
  if (!entry) throw new Error(`No registry entry for ${path}`);
  return entry;
}

export function isLive(path: string): boolean {
  // Anchors on live pages are valid destinations.
  const base = path.split("#")[0];
  return byPath.get(base)?.status === "live";
}

export function liveEntries(): PageEntry[] {
  return entries.filter((e) => e.status === "live");
}

/** Static params (live pages only) for a dynamic route mounted at `prefix` (e.g. "/platform/"). */
export function paramsUnder(prefix: string, templates: readonly Template[]) {
  return entries
    .filter((e) => e.status === "live" && e.path !== prefix && e.path.startsWith(prefix) && templates.includes(e.template))
    .map((e) => e.path.slice(prefix.length).replace(/\/$/, "").split("/"));
}

export function pathFromSegments(prefix: string, segments: readonly string[]) {
  return `${prefix}${segments.join("/")}/`;
}

/** Breadcrumb trail from the homepage to the given page (inclusive). */
export function breadcrumbTrail(path: string): PageEntry[] {
  const trail: PageEntry[] = [];
  let current = byPath.get(path);
  while (current) {
    trail.unshift(current);
    current = current.parent ? byPath.get(current.parent) : undefined;
  }
  return trail;
}
