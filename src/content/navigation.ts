import type { IconName } from "@/lib/icons";
import { integrationCategories, popularIntegrations } from "./integrations";
import { platformCategories } from "./platform";
import { isLive } from "./registry";
import { solutionGroups } from "./solutions";
import type { Tint } from "./types";

/**
 * Header mega-menus and footer columns (handoff sections 2, 3 and 5).
 * Every link is filtered through isLive() so planned pages never appear as links.
 */

export type NavLink = { label: string; href: string; description?: string; icon?: IconName };

export type NavGroup = {
  id: string;
  label: string;
  /** Overview page for the group heading. */
  href?: string;
  overviewLabel?: string;
  icon?: IconName;
  tint?: Tint;
  description?: string;
  links: NavLink[];
};

const live = <T extends { href: string }>(links: T[]) => links.filter((l) => isLive(l.href));

// ---------------------------------------------------------------------------
// Header
// ---------------------------------------------------------------------------

export const platformMenu = {
  id: "platform",
  label: "Platform",
  heading: "Platform",
  intro: "Explore the platform's capabilities.",
  footerLink: { label: "Explore the platform", href: "/platform/" },
  groups: platformCategories.map<NavGroup>((c) => ({
    id: c.id,
    label: c.menuLabel,
    href: c.path,
    overviewLabel: c.overviewLabel,
    icon: c.icon,
    tint: c.tint,
    description: c.tagline,
    links: live(c.features.map((f) => ({ label: f.name, href: f.path, description: f.tagline }))),
  })),
};

export const solutionsMenu = {
  id: "solutions",
  label: "Solutions",
  heading: "Solutions",
  intro: "Find the right workflows for your team, business and industry.",
  footerLink: { label: "Explore all solutions", href: "/solutions/" },
  groups: solutionGroups.map<NavGroup>((g) => ({
    id: g.id,
    label: g.name,
    href: g.path,
    overviewLabel: `All solutions ${g.name.toLowerCase()}`,
    icon: g.icon,
    tint: g.tint,
    description: g.intro,
    links: live(g.items.map((s) => ({ label: s.name, href: s.path, icon: s.icon }))),
  })),
};

export const integrationsMenu = {
  id: "integrations",
  label: "Integrations",
  heading: "Integrations",
  intro: "Connect the platform to the tools your team already uses.",
  footerLink: { label: "Browse all integrations", href: "/integrations/all/" },
  popular: live(
    popularIntegrations.map((i) => ({ label: i.name, href: i.path, monogram: i.monogram, tint: i.tint })),
  ),
  categories: live(integrationCategories.map((c) => ({ label: c.menuLabel, href: c.path, icon: c.icon }))),
  developerHeading: { label: "Developer Ecosystem", href: "/developers/" },
  developer: live<NavLink>([
    { label: "API", href: "/developers/api/", icon: "code" },
    { label: "API Documentation", href: "/developers/documentation/", icon: "book" },
    { label: "Webhooks", href: "/developers/webhooks/", icon: "webhook" },
    { label: "MCP", href: "/developers/mcp/", icon: "cpu" },
    { label: "Developer Resources", href: "/developers/developer-resources/", icon: "puzzle" },
  ]),
};

export type IntegrationsMenu = typeof integrationsMenu;

export const primaryNav = {
  menus: [platformMenu, solutionsMenu, integrationsMenu] as const,
  pricing: { label: "Pricing", href: "/pricing/" },
  login: { label: "Log in", href: "/login/" },
  cta: { label: "Get Started", href: "/signup/" },
};

// ---------------------------------------------------------------------------
// Footer
// ---------------------------------------------------------------------------

export type FooterColumn = { title: string; links: NavLink[] };

export const footerColumns: FooterColumn[] = [
  {
    title: "Platform",
    links: [
      { label: "Platform Overview", href: "/platform/" },
      { label: "Sales Intelligence", href: "/platform/sales-intelligence/" },
      { label: "Prospecting", href: "/platform/prospecting/" },
      { label: "Data & Enrichment", href: "/platform/data-enrichment/" },
      { label: "Sales Engagement", href: "/platform/sales-engagement/" },
      { label: "AI & Automation", href: "/platform/ai/" },
      { label: "Inbound", href: "/platform/inbound/" },
      { label: "Analytics", href: "/platform/analytics/" },
    ],
  },
  {
    title: "Solutions",
    links: [
      { label: "Solutions Overview", href: "/solutions/" },
      { label: "Sales Teams", href: "/solutions/by-team/sales-teams/" },
      { label: "Marketing Teams", href: "/solutions/by-team/marketing-teams/" },
      { label: "Founders", href: "/solutions/by-team/founders/" },
      { label: "Startups", href: "/solutions/by-business-size/startups/" },
      { label: "Enterprise", href: "/solutions/by-business-size/enterprise/" },
      { label: "Lead Generation", href: "/solutions/by-use-case/lead-generation/" },
      { label: "Sales Automation", href: "/solutions/by-use-case/sales-automation/" },
      { label: "Industry Solutions", href: "/solutions/by-industry/" },
    ],
  },
  {
    title: "Integrations",
    links: [
      { label: "All Integrations", href: "/integrations/all/" },
      { label: "CRM Integrations", href: "/integrations/crm/" },
      { label: "Email Integrations", href: "/integrations/email/" },
      { label: "Marketing Integrations", href: "/integrations/marketing/" },
      { label: "AI Integrations", href: "/integrations/ai/" },
      { label: "Workflow Integrations", href: "/integrations/workflow/" },
      { label: "API", href: "/developers/api/" },
      { label: "Developer Documentation", href: "/developers/documentation/" },
      { label: "MCP", href: "/developers/mcp/" },
    ],
  },
  {
    title: "Company",
    links: [
      { label: "About Us", href: "/company/about/" },
      { label: "Mission", href: "/company/mission/" },
      { label: "Leadership", href: "/company/leadership/" },
      { label: "Careers", href: "/company/careers/" },
      { label: "Press", href: "/company/press/" },
      { label: "News", href: "/company/news/" },
      { label: "Partners", href: "/company/partners/" },
      { label: "Contact", href: "/company/contact/" },
    ],
  },
  {
    title: "Support",
    links: [
      { label: "Help Centre", href: "/help/" },
      { label: "Contact Support", href: "/support/#contact" },
      { label: "Product Documentation", href: "/help/#documentation" },
      { label: "System Status", href: "/status/" },
      { label: "Frequently Asked Questions", href: "/support/#faq" },
    ],
  },
  {
    title: "Trust & Legal",
    links: [
      { label: "Trust Centre", href: "/trust/trust-center/" },
      { label: "Security", href: "/trust/security/" },
      { label: "Privacy", href: "/trust/privacy/" },
      { label: "Compliance", href: "/trust/compliance/" },
      { label: "GDPR", href: "/trust/gdpr/" },
      { label: "Data Processing", href: "/trust/data-processing/" },
      { label: "Responsible AI", href: "/trust/responsible-ai/" },
      { label: "Privacy Policy", href: "/privacy-policy/" },
      { label: "Terms of Service", href: "/terms/" },
      { label: "Cookie Policy", href: "/cookie-policy/" },
    ],
  },
].map((column) => ({ ...column, links: live(column.links) }));

export const footerLegalLinks: NavLink[] = live([
  { label: "Privacy Policy", href: "/privacy-policy/" },
  { label: "Terms of Service", href: "/terms/" },
  { label: "Sitemap", href: "/sitemap/" },
]);
