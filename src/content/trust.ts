import { site } from "./site";
import type { ContentPage } from "./types";

/**
 * Trust pages (Template H).
 * Handoff rule: include only approved, accurate statements. Never generate or
 * imply certifications that have not been verified. Every certification,
 * sub-processor and policy detail below is a placeholder until supplied.
 */
export const trustPages: readonly ContentPage[] = [
  {
    slug: "security", name: "Security", path: "/trust/security/", icon: "lock",
    eyebrow: "Trust", headline: "Security at every layer.",
    lead: "How we protect customer data across infrastructure, application, people and processes.",
    seoDescription: "Learn how customer data is protected across infrastructure, application security, access control and incident response.",
    blocks: [
      { type: "cards", title: "Security program", intro: "TODO: Structure for the approved security overview.", items: [
        { title: "Infrastructure", body: "TODO: Describe hosting, network security and environment isolation.", icon: "server" },
        { title: "Data protection", body: "TODO: Describe encryption in transit and at rest, and key management.", icon: "lock" },
        { title: "Access control", body: "TODO: Describe authentication, SSO, role-based access and least privilege.", icon: "key" },
        { title: "Application security", body: "TODO: Describe secure development, testing and vulnerability management.", icon: "code" },
        { title: "Monitoring", body: "TODO: Describe logging, alerting and threat detection.", icon: "activity" },
        { title: "Incident response", body: "TODO: Describe how incidents are handled and communicated.", icon: "bell" },
      ] },
      { type: "placeholder", title: "Certifications and reports", label: "Verified certifications only", note: "List only certifications and audit reports that have been independently verified, with their scope and date." },
      { type: "links", title: "Related", items: [
        { label: "Trust Centre", href: "/trust/trust-center/" },
        { label: "Compliance", href: "/trust/compliance/" },
        { label: "Data processing", href: "/trust/data-processing/" },
      ] },
    ],
  },
  {
    slug: "privacy", name: "Privacy", path: "/trust/privacy/", icon: "fingerprint",
    eyebrow: "Trust", headline: "Privacy, explained clearly.",
    lead: "An overview of how personal data is collected, used and protected, and the choices available to customers and data subjects.",
    seoDescription: "An overview of the privacy program, data subject rights and how personal data is handled.",
    blocks: [
      { type: "cards", title: "Privacy commitments", intro: "TODO: Replace with approved commitments.", items: [
        { title: "Transparency", body: "TODO: Explain what data is processed and why.", icon: "eye" },
        { title: "Choice and control", body: "TODO: Explain opt-out and data subject request processes.", icon: "settings" },
        { title: "Minimisation", body: "TODO: Explain how data collection is limited to what is needed.", icon: "filter" },
      ] },
      { type: "steps", title: "Data subject requests", items: [
        ["Submit a request", "TODO: Describe how individuals can request access, correction, deletion or opt-out."],
        ["Verification", "TODO: Describe how identity is verified."],
        ["Response", "TODO: Describe response timelines in line with applicable law."],
      ] },
      { type: "links", title: "Related policies", items: [
        { label: "Privacy Policy", href: "/privacy-policy/" },
        { label: "Cookie Policy", href: "/cookie-policy/" },
        { label: "Data processing", href: "/trust/data-processing/" },
      ] },
    ],
  },
  {
    slug: "compliance", name: "Compliance", path: "/trust/compliance/", icon: "clipboard",
    eyebrow: "Trust", headline: "Compliance and regulatory frameworks.",
    lead: "The frameworks and regulations relevant to how we operate, and how customers can access supporting documentation.",
    seoDescription: "Learn about the compliance program and how to access compliance documentation.",
    blocks: [
      { type: "placeholder", title: "Frameworks", label: "Verified frameworks and attestations", note: "List only frameworks that have been formally assessed or attested, with scope and status. Do not list frameworks that are in progress as complete." },
      { type: "checklist", title: "Program elements", intro: "TODO: Confirm each item before publishing.", items: ["Documented security and privacy policies", "Regular risk assessments", "Vendor and sub-processor management", "Employee security and privacy training"] },
      { type: "links", title: "Related", items: [
        { label: "Trust Centre", href: "/trust/trust-center/" },
        { label: "GDPR", href: "/trust/gdpr/" },
      ] },
    ],
  },
  {
    slug: "gdpr", name: "GDPR", path: "/trust/gdpr/", icon: "scale", enabled: site.flags.gdprPage,
    eyebrow: "Trust", headline: "GDPR and data protection.",
    lead: "How we approach the EU General Data Protection Regulation and related data protection laws.",
    // Publish only if applicable and reviewed by legal counsel (site.flags.gdprPage).
    seoDescription: "How the company approaches GDPR, lawful basis, data subject rights and international transfers.",
    blocks: [
      { type: "cards", title: "Key topics", intro: "TODO: Replace each with counsel-approved content.", items: [
        { title: "Roles", body: "TODO: Explain when the company acts as controller or processor.", icon: "users" },
        { title: "Lawful basis", body: "TODO: Explain the lawful bases relied on for processing.", icon: "scale" },
        { title: "International transfers", body: "TODO: Explain transfer mechanisms where applicable.", icon: "globe" },
        { title: "Data subject rights", body: "TODO: Explain how rights requests are handled.", icon: "fingerprint" },
      ] },
      { type: "links", title: "Related", items: [
        { label: "Data processing", href: "/trust/data-processing/" },
        { label: "Privacy Policy", href: "/privacy-policy/" },
      ] },
    ],
  },
  {
    slug: "data-processing", name: "Data Processing", path: "/trust/data-processing/", icon: "database",
    eyebrow: "Trust", headline: "Data processing and sub-processors.",
    lead: "Information about the data processing agreement, sub-processors and how customer data is processed.",
    seoDescription: "Data processing agreement, sub-processor list and information on how customer data is processed.",
    blocks: [
      { type: "placeholder", title: "Data Processing Agreement", label: "DPA download or request", note: "Link the approved DPA or a request form." },
      { type: "placeholder", title: "Sub-processors", label: "Sub-processor list", note: "Publish the approved sub-processor list with purpose and location, and a way to subscribe to updates." },
      { type: "prose", title: "Data sources", paragraphs: ["TODO: Describe the categories of data the platform processes and their sources, as approved by legal and data teams."] },
    ],
  },
  {
    slug: "responsible-ai", name: "Responsible AI", path: "/trust/responsible-ai/", icon: "sparkles",
    eyebrow: "Trust", headline: "Responsible AI.",
    lead: "The principles and controls that guide how AI features are designed, deployed and governed.",
    seoDescription: "The principles and controls that guide how AI features are designed, deployed and governed responsibly.",
    blocks: [
      { type: "cards", title: "Principles", intro: "TODO: Replace with approved principles.", items: [
        { title: "Human oversight", body: "People review and approve customer-facing AI output.", icon: "userCheck" },
        { title: "Transparency", body: "Make it clear when content is AI-generated.", icon: "eye" },
        { title: "Data stewardship", body: "TODO: State clearly whether and how customer data is used for model training.", icon: "database" },
        { title: "Safety and quality", body: "Test, monitor and improve AI features over time.", icon: "shield" },
      ] },
      { type: "placeholder", title: "Model and provider information", label: "AI providers and data handling", note: "List AI providers and data handling terms once approved." },
    ],
  },
  {
    slug: "trust-center", name: "Trust Centre", path: "/trust/trust-center/", icon: "shield",
    eyebrow: "Trust", headline: "Trust Centre.",
    lead: "A single place for security documentation, policies and compliance reports.",
    seoDescription: "Access security documentation, policies and compliance reports in the Trust Centre.",
    blocks: [
      { type: "placeholder", title: "Documents", label: "Security documentation library", note: "Link a trust portal or list downloadable documents. Gate sensitive reports behind an NDA request where required." },
      { type: "form", title: "Request documentation", intro: "Security and procurement teams can request documentation here.", variant: "contact" },
    ],
  },
];

export function findTrustPage(slug: string) {
  return trustPages.find((p) => p.slug === slug) ?? null;
}
