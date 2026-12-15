import type { ContentPage } from "./types";

/**
 * Company pages (Template G). Leadership, press and news use placeholders until
 * approved names, photos, releases and articles are supplied.
 */
export const companyPages: readonly ContentPage[] = [
  {
    slug: "about", name: "About Us", path: "/company/about/", icon: "building",
    eyebrow: "Company", headline: "We help go-to-market teams do their best work.",
    lead: "We build software that brings data, engagement and intelligence together, so sellers and marketers can focus on the conversations that matter.",
    seoDescription: "Learn about the team behind the platform, what we build and why we build it.",
    blocks: [
      { type: "prose", title: "Our story", paragraphs: [
        "TODO: Replace this section with the approved company story: when and why the company was founded, the problem the founders set out to solve, and the milestones that shaped the product.",
        "TODO: Keep it specific and factual. Avoid metrics or customer names unless they are verified and approved for publication.",
      ] },
      { type: "cards", title: "What we believe", items: [
        { title: "Data should be useful, not overwhelming", body: "We turn information into clear next steps.", icon: "target" },
        { title: "People sell to people", body: "Technology should make human conversations better, not replace them.", icon: "users" },
        { title: "Trust is earned", body: "We handle data responsibly and are transparent about how.", icon: "shield" },
      ] },
      { type: "stats", title: "Company at a glance", labels: ["Founded", "Team members", "Offices", "Customers"] },
      { type: "links", title: "Learn more", items: [
        { label: "Our mission", href: "/company/mission/" },
        { label: "Leadership", href: "/company/leadership/" },
        { label: "Careers", href: "/company/careers/" },
        { label: "Contact", href: "/company/contact/" },
      ] },
    ],
  },
  {
    slug: "mission", name: "Mission", path: "/company/mission/", icon: "target",
    eyebrow: "Company", headline: "Our mission is to make every go-to-market team more effective.",
    lead: "TODO: Replace with the approved mission statement. The supporting principles below are a starting structure for the final copy.",
    seoDescription: "Our mission and the principles that guide how we build products for go-to-market teams.",
    blocks: [
      { type: "cards", title: "Principles", items: [
        { title: "Customer outcomes first", body: "We measure success by the results our customers achieve.", icon: "trending" },
        { title: "Simplicity over complexity", body: "Powerful products should still feel easy to use.", icon: "sparkles" },
        { title: "Responsible by design", body: "Privacy, security and responsible AI are part of how we build.", icon: "shield" },
        { title: "Always improving", body: "We learn quickly and ship continuously.", icon: "refresh" },
      ] },
      { type: "prose", title: "Why it matters", paragraphs: [
        "TODO: Describe the change the company wants to create in the market and for its customers. Keep the language plain and avoid unverifiable claims.",
      ] },
    ],
  },
  {
    slug: "leadership", name: "Leadership", path: "/company/leadership/", icon: "usersRound",
    eyebrow: "Company", headline: "The team leading the company.",
    lead: "Meet the people responsible for our strategy, product and customers.",
    seoDescription: "Meet the leadership team responsible for company strategy, product and customer success.",
    blocks: [
      { type: "people", title: "Leadership team", intro: "TODO: Add approved names, titles, photos and short bios.", count: 6 },
      { type: "people", title: "Board and advisors", intro: "TODO: Optional. Add only if approved for publication.", count: 3 },
    ],
  },
  {
    slug: "careers", name: "Careers", path: "/company/careers/", icon: "briefcase",
    eyebrow: "Careers", headline: "Build the future of go-to-market with us.",
    lead: "We are building a team that cares about customers, craft and each other. Explore how we work and the roles we are hiring for.",
    seoDescription: "Explore careers, our values, how we work and open roles across the company.",
    blocks: [
      { type: "cards", title: "How we work", items: [
        { title: "Ownership", body: "Small teams with clear goals and the autonomy to reach them.", icon: "target" },
        { title: "Craft", body: "We care about the details of what we ship.", icon: "wand" },
        { title: "Growth", body: "We invest in learning and development.", icon: "trending" },
      ] },
      { type: "placeholder", title: "Benefits", label: "Benefits and perks", note: "List approved benefits by location once confirmed by People/HR." },
      { type: "placeholder", title: "Open roles", label: "Job listings", note: "Connect the applicant tracking system feed or list open roles here. Do not show this section as live until roles are published." },
    ],
  },
  {
    slug: "press", name: "Press", path: "/company/press/", icon: "news",
    eyebrow: "Press", headline: "Press and media resources.",
    lead: "Brand assets, company facts and contacts for journalists and analysts.",
    seoDescription: "Press resources including brand assets, company facts and media contact information.",
    blocks: [
      { type: "placeholder", title: "Press kit", label: "Logos, product screenshots and fact sheet", note: "Upload approved brand assets and a downloadable press kit." },
      { type: "placeholder", title: "Press releases", label: "Release archive", note: "Add approved press releases with dates." },
      { type: "form", title: "Media enquiries", intro: "Journalists and analysts can contact the communications team.", variant: "press" },
    ],
  },
  {
    slug: "news", name: "News", path: "/company/news/", icon: "megaphone",
    eyebrow: "News", headline: "Company news and announcements.",
    lead: "Product launches, company milestones and announcements.",
    seoDescription: "Read the latest company news, product announcements and milestones.",
    blocks: [
      { type: "placeholder", title: "Latest news", label: "News articles", note: "Connect a CMS collection or add approved company announcements." },
    ],
  },
  {
    slug: "partners", name: "Partners", path: "/company/partners/", icon: "handshake",
    eyebrow: "Partners", headline: "Grow together with our partner program.",
    lead: "Work with us as a technology, agency or referral partner to deliver more value to go-to-market teams.",
    seoDescription: "Join the partner program as a technology, agency or referral partner.",
    blocks: [
      { type: "cards", title: "Partner types", items: [
        { title: "Technology partners", body: "Build integrations that connect your product to the platform.", icon: "plug" },
        { title: "Agency and solutions partners", body: "Deliver services and programs for shared customers.", icon: "briefcase" },
        { title: "Referral partners", body: "Introduce customers who would benefit from the platform.", icon: "handshake" },
      ] },
      { type: "placeholder", title: "Partner benefits", label: "Program tiers and benefits", note: "Add approved partner program terms and benefits." },
      { type: "form", title: "Become a partner", intro: "Tell us about your company and how you would like to partner.", variant: "partner" },
    ],
  },
  {
    slug: "contact", name: "Contact", path: "/company/contact/", icon: "message",
    eyebrow: "Contact", headline: "Get in touch.",
    lead: "Choose the best route below so your message reaches the right team quickly.",
    seoDescription: "Contact the sales, support, partnerships or press teams.",
    blocks: [
      { type: "links", title: "How can we help?", items: [
        { label: "Talk to sales", href: "/contact-sales/", description: "Pricing, plans and enterprise requirements." },
        { label: "Book a demo", href: "/book-demo/", description: "See the platform with a product specialist." },
        { label: "Get support", href: "/support/", description: "Help with your account or the product." },
        { label: "Partnerships", href: "/company/partners/", description: "Technology, agency and referral partners." },
      ] },
      { type: "form", title: "Send us a message", intro: "For anything else, use the form below.", variant: "contact" },
      { type: "placeholder", title: "Offices", label: "Office addresses", note: "Add approved office locations, or remove this section." },
    ],
  },
];

export function findCompanyPage(slug: string) {
  return companyPages.find((p) => p.slug === slug) ?? null;
}
