import { site } from "./site";
import type { ContentPage, Integration, IntegrationCategory } from "./types";

/**
 * Integration directory, popular integration detail pages and developer pages.
 *
 * Partner names are used descriptively. Logo tiles are neutral monograms until
 * approved partner logo assets are available (handoff 3.3: "where permitted").
 * Confirm synced objects, actions and requirements with the product team before launch.
 */

export const integrationCategories: readonly IntegrationCategory[] = [
  { id: "crm", name: "CRM Integrations", menuLabel: "CRM Integrations", path: "/integrations/crm/", icon: "database", description: "Keep contacts, accounts and activity in sync with your system of record." },
  { id: "email", name: "Email Integrations", menuLabel: "Email Integrations", path: "/integrations/email/", icon: "mail", description: "Send from and track the mailboxes your team already uses." },
  { id: "marketing", name: "Marketing Integrations", menuLabel: "Marketing Integrations", path: "/integrations/marketing/", icon: "megaphone", description: "Connect audiences, forms and campaign data with marketing tools." },
  { id: "sales-engagement", name: "Sales Engagement Integrations", menuLabel: "Sales Engagement Integrations", path: "/integrations/sales-engagement/", icon: "send", description: "Bring prospect data and actions into the channels where you engage buyers." },
  { id: "data", name: "Data Integrations", menuLabel: "Data Integrations", path: "/integrations/data/", icon: "layers", description: "Move enriched data into warehouses, pipelines and internal systems." },
  { id: "ai", name: "AI Integrations", menuLabel: "AI Integrations", path: "/integrations/ai/", icon: "sparkles", description: "Give AI assistants and agents secure access to go-to-market data and actions." },
  { id: "workflow", name: "Workflow Integrations", menuLabel: "Workflow Integrations", path: "/integrations/workflow/", icon: "workflow", description: "Automate processes and notifications across the rest of your stack." },
];

const partner = (i: Omit<Integration, "kind">): Integration => ({ ...i, kind: "partner" });

export const integrations: readonly Integration[] = [
  partner({
    slug: "salesforce", name: "Salesforce", path: "/integrations/salesforce/", monogram: "Sf", tint: "sky",
    categories: ["crm"],
    tagline: "Sync contacts, accounts and activity with your Salesforce org.",
    detail: {
      summary: "Connect Salesforce to keep records enriched, log outreach activity automatically and act on CRM data without switching tools.",
      enables: [
        ["Enriched CRM records", "Keep leads, contacts and accounts complete and current."],
        ["Activity logging", "Record emails, calls and meetings against the right records."],
        ["CRM-aware prospecting", "See ownership and status before you reach out."],
      ],
      syncedData: ["Leads", "Contacts", "Accounts", "Opportunities", "Activities and tasks"],
      actions: ["Create and update records", "Log activity", "Respect record ownership", "Sync custom field mappings"],
      setup: ["Open Settings → Integrations and choose Salesforce.", "Sign in with a Salesforce user that has API access.", "Map objects and fields, and choose sync direction.", "Run a test sync, then enable for your team."],
      workflow: ["A rep finds a new contact through People Search.", "The contact is enriched and checked against existing Salesforce records.", "The rep adds the contact to a sequence; every touch is logged to Salesforce.", "A positive reply updates the lead status and notifies the owner."],
      requirements: ["A Salesforce edition with API access", "A Salesforce user with permission to read and write the mapped objects", "Admin access to the integration settings"],
      faqs: [
        ["Is the sync one-way or two-way?", "TODO: Sync direction is configured per object during setup. Confirm the supported options with the product team before publishing."],
        ["Can I map custom fields?", "TODO: Describe custom field mapping support once confirmed by the product team."],
      ],
    },
  }),
  partner({
    slug: "hubspot", name: "HubSpot", path: "/integrations/hubspot/", monogram: "Hs", tint: "orange",
    categories: ["crm", "marketing"],
    tagline: "Keep HubSpot contacts and companies enriched and activity logged.",
    detail: {
      summary: "Connect HubSpot to enrich contacts and companies, sync outreach activity and align sales and marketing on the same records.",
      enables: [
        ["Enriched records", "Complete contact and company properties automatically."],
        ["Activity sync", "Log outreach against HubSpot timelines."],
        ["Aligned teams", "Sales and marketing work from the same data."],
      ],
      syncedData: ["Contacts", "Companies", "Deals", "Activities"],
      actions: ["Create and update contacts and companies", "Log emails and calls", "Map properties", "Respect owner assignments"],
      setup: ["Open Settings → Integrations and choose HubSpot.", "Authorise with a HubSpot user who can manage integrations.", "Map properties and choose what to sync.", "Test with a sample of records, then enable."],
      workflow: ["A new form submission creates a contact in HubSpot.", "The contact is enriched with company and role data.", "Qualified contacts are routed and added to a sequence.", "Replies and meetings are logged back to the HubSpot timeline."],
      requirements: ["A HubSpot account with API access", "Permission to install connected apps", "Admin access to the integration settings"],
      faqs: [
        ["Which HubSpot objects are supported?", "TODO: List supported objects once confirmed by the product team."],
        ["Will enrichment overwrite existing properties?", "TODO: Overwrite rules are configurable during setup. Confirm defaults before publishing."],
      ],
    },
  }),
  partner({
    slug: "linkedin", name: "LinkedIn", path: "/integrations/linkedin/", monogram: "Li", tint: "sky",
    categories: ["sales-engagement", "marketing"],
    tagline: "Bring prospect data and actions into your LinkedIn workflow.",
    detail: {
      summary: "Coordinate LinkedIn touches with the rest of your outreach and keep prospect context in one place.",
      // Confirm the integration method and permitted use with the product and legal teams before launch.
      enables: [
        ["Coordinated touches", "Plan social steps alongside email and calls in a sequence."],
        ["Prospect context", "See platform data while you research prospects."],
        ["Unified activity", "Track social touches with the rest of your outreach."],
      ],
      syncedData: ["Prospect profile matches", "Social touch tasks"],
      actions: ["Add social steps to sequences", "Save prospects to lists", "Create tasks"],
      setup: ["Install the browser extension or enable the integration in Settings.", "Sign in to your workspace.", "Choose which actions appear in your workflow.", "Add social steps to your sequences."],
      workflow: ["A rep researches a prospect profile.", "The prospect is saved to a list and enriched.", "A sequence combines a social touch with follow-up emails.", "All touches appear on the prospect's activity timeline."],
      requirements: ["A supported browser for the extension (if applicable)", "Use consistent with LinkedIn's terms of service"],
      faqs: [
        ["Does this automate actions on LinkedIn?", "TODO: Describe exactly what is and is not automated once confirmed by the product and legal teams."],
      ],
    },
  }),
  partner({
    slug: "gmail", name: "Gmail", path: "/integrations/gmail/", monogram: "Gm", tint: "rose",
    categories: ["email", "sales-engagement"],
    tagline: "Send and track outreach from Gmail and Google Workspace mailboxes.",
    detail: {
      summary: "Connect Gmail or Google Workspace mailboxes to send sequences, track replies and keep a complete activity history.",
      enables: [
        ["Send from your mailbox", "Outreach comes from each rep's real address."],
        ["Reply detection", "Sequences pause automatically when prospects reply."],
        ["Calendar scheduling", "Offer meeting times based on connected calendars."],
      ],
      syncedData: ["Sent emails", "Replies", "Calendar availability"],
      actions: ["Send emails", "Detect replies and bounces", "Schedule meetings"],
      setup: ["Open Settings → Mailboxes and choose Google.", "Sign in and grant the requested permissions.", "Set sending limits and signature.", "Send a test email, then add the mailbox to sequences."],
      workflow: ["A rep connects their Google Workspace mailbox.", "Sequence emails send from that mailbox on schedule.", "A reply pauses the sequence and creates a follow-up task.", "The prospect books a meeting through a scheduling link."],
      requirements: ["A Gmail or Google Workspace account", "Workspace admin approval where third-party access is restricted"],
      faqs: [["Which permissions are requested?", "TODO: List the requested scopes and why each is needed once confirmed by the product and security teams."]],
    },
  }),
  partner({
    slug: "outlook", name: "Microsoft Outlook", path: "/integrations/outlook/", monogram: "Ol", tint: "sky",
    categories: ["email", "sales-engagement"],
    tagline: "Send and track outreach from Microsoft 365 and Outlook mailboxes.",
    detail: {
      summary: "Connect Microsoft 365 mailboxes to send sequences, track replies and schedule meetings using Outlook calendars.",
      enables: [
        ["Send from your mailbox", "Outreach comes from each rep's Microsoft 365 address."],
        ["Reply detection", "Sequences pause automatically on reply."],
        ["Calendar scheduling", "Use Outlook availability for booking links."],
      ],
      syncedData: ["Sent emails", "Replies", "Calendar availability"],
      actions: ["Send emails", "Detect replies and bounces", "Schedule meetings"],
      setup: ["Open Settings → Mailboxes and choose Microsoft.", "Sign in and grant the requested permissions.", "Set sending limits and signature.", "Send a test email, then add the mailbox to sequences."],
      workflow: ["A rep connects their Microsoft 365 mailbox.", "Sequence emails send on schedule from Outlook.", "Replies pause the sequence and notify the rep.", "Meetings are booked against the rep's Outlook calendar."],
      requirements: ["A Microsoft 365 or Outlook account", "Tenant admin consent where required by your organisation"],
      faqs: [["Do we need admin consent?", "TODO: Some Microsoft 365 tenants require admin consent for third-party apps. Confirm the exact requirements before publishing."]],
    },
  }),
  partner({
    slug: "slack", name: "Slack", path: "/integrations/slack/", monogram: "Sl", tint: "violet",
    categories: ["workflow"],
    tagline: "Get alerts on signals, replies and hot leads in Slack.",
    detail: {
      summary: "Send real-time notifications about buying signals, replies, inbound leads and deal changes to the Slack channels where your team works.",
      enables: [
        ["Real-time alerts", "Know immediately when important events happen."],
        ["Channel routing", "Send different alerts to different channels or people."],
        ["Faster response", "Act on hot leads while interest is high."],
      ],
      syncedData: ["Notifications", "Alert summaries"],
      actions: ["Post alerts to channels", "Send direct messages", "Link back to records"],
      setup: ["Open Settings → Integrations and choose Slack.", "Authorise the app for your Slack workspace.", "Choose which events trigger alerts.", "Pick channels or recipients for each alert."],
      workflow: ["A target account shows new buying intent.", "An alert is posted to the account team's channel.", "The owner opens the account from Slack.", "A sequence starts within minutes."],
      requirements: ["A Slack workspace", "Permission to install apps in that workspace"],
      faqs: [["Can alerts go to individual reps?", "TODO: Describe direct-message alert options once confirmed by the product team."]],
    },
  }),
  partner({
    slug: "zapier", name: "Zapier", path: "/integrations/zapier/", monogram: "Zp", tint: "orange",
    categories: ["workflow"],
    tagline: "Connect to thousands of apps with no-code automations.",
    detail: {
      summary: "Use Zapier to connect platform events and actions with the other apps in your stack, without writing code.",
      enables: [
        ["No-code automation", "Build automations without engineering help."],
        ["Broad connectivity", "Reach apps that do not have a native integration."],
        ["Event-driven workflows", "Trigger actions from platform events."],
      ],
      syncedData: ["Triggers for platform events", "Actions on contacts, accounts and sequences"],
      actions: ["Trigger zaps from events", "Create or update records", "Add contacts to sequences"],
      setup: ["Open Zapier and search for the app.", "Connect your account using an API key or sign-in.", "Choose a trigger and action.", "Test the zap and turn it on."],
      workflow: ["A new row is added to a spreadsheet.", "Zapier creates and enriches the contact.", "The contact is added to a nurture sequence.", "A notification is posted to your team."],
      requirements: ["A Zapier account", "An API key for your workspace"],
      faqs: [["Which triggers and actions are available?", "TODO: List available triggers and actions once confirmed by the product team."]],
    },
  }),
  partner({
    slug: "make", name: "Make", path: "/integrations/make/", monogram: "Mk", tint: "violet",
    categories: ["workflow"],
    tagline: "Build visual, multi-step automations across your stack.",
    detail: {
      summary: "Use Make to design visual scenarios that move data and trigger actions between the platform and your other tools.",
      enables: [
        ["Visual scenarios", "Design multi-step automations on a canvas."],
        ["Advanced logic", "Use routers, filters and iterators for complex flows."],
        ["Flexible connectivity", "Combine platform data with hundreds of apps."],
      ],
      syncedData: ["Platform events", "Contacts, accounts and sequence data"],
      actions: ["Watch for events", "Create or update records", "Enrol contacts in sequences"],
      setup: ["Open Make and add the app module to a scenario.", "Create a connection with your API key.", "Configure modules, filters and mapping.", "Run once to test, then schedule the scenario."],
      workflow: ["A deal closes in your CRM.", "Make finds similar accounts using lookalike search.", "New accounts are enriched and assigned to owners.", "Owners receive a summary in their chat tool."],
      requirements: ["A Make account", "An API key for your workspace"],
      faqs: [["Is there a ready-made template?", "TODO: List available scenario templates once published."]],
    },
  }),
  // Developer ecosystem entries also appear in the directory so every category has a route forward.
  { slug: "api", name: "API", path: "/developers/api/", monogram: "{ }", tint: "sand", categories: ["data"], kind: "developer", tagline: "Build custom integrations with programmatic access to data and actions." },
  { slug: "webhooks", name: "Webhooks", path: "/developers/webhooks/", monogram: "Wh", tint: "mint", categories: ["data", "workflow"], kind: "developer", tagline: "Receive real-time events in your own systems." },
  { slug: "mcp", name: "MCP", path: "/developers/mcp/", monogram: "Mcp", tint: "sky", categories: ["ai"], kind: "developer", tagline: "Connect AI assistants and agents through the Model Context Protocol." },
];

export const popularIntegrations = integrations.filter((i) => i.kind === "partner");

export function findIntegration(slug: string) {
  return integrations.find((i) => i.slug === slug && i.kind === "partner") ?? null;
}

export function findIntegrationCategory(slug: string) {
  return integrationCategories.find((c) => c.id === slug) ?? null;
}

// ---------------------------------------------------------------------------
// Developer ecosystem (/developers/)
// ---------------------------------------------------------------------------

export const developerPages: readonly ContentPage[] = [
  {
    slug: "api", name: "API", path: "/developers/api/", icon: "code",
    eyebrow: "Developers", headline: "Build on the platform with a REST API.",
    lead: "Programmatic access to search, enrichment and engagement data and actions, so you can build custom integrations and internal tools.",
    seoDescription: "Use the REST API to access search, enrichment and engagement capabilities from your own applications and data pipelines.",
    code: {
      label: "Illustrative example: replace with the published API reference",
      language: "bash",
      snippet: `curl -X POST https://api.example.com/v1/people/enrich \\
  -H "Authorization: Bearer $API_KEY" \\
  -H "Content-Type: application/json" \\
  -d '{ "email": "jordan@company.example" }'`,
    },
    blocks: [
      { type: "cards", title: "What you can build", items: [
        { title: "Custom enrichment", body: "Enrich records from your own applications and pipelines.", icon: "database" },
        { title: "Internal tools", body: "Bring search and data into internal dashboards and apps.", icon: "dashboard" },
        { title: "Workflow automation", body: "Create, update and enrol records from your own systems.", icon: "workflow" },
      ] },
      { type: "checklist", title: "Built for developers", items: ["Predictable, resource-oriented endpoints", "API key authentication", "Clear error messages and rate-limit headers", "Versioned changes with a public changelog"] },
      { type: "placeholder", title: "Rate limits and quotas", label: "Rate limits by plan", note: "Publish rate limits and credit consumption once approved by the product team." },
    ],
  },
  {
    slug: "documentation", name: "API Documentation", path: "/developers/documentation/", icon: "book",
    eyebrow: "Developers", headline: "Documentation for every integration path.",
    lead: "Guides, references and examples for the API, webhooks and MCP. Full documentation lives on the developer documentation site.",
    seoDescription: "Find guides, API reference and examples for building integrations with the API, webhooks and MCP server.",
    blocks: [
      { type: "links", title: "Start here", items: [
        { label: "API overview", href: "/developers/api/", description: "Authentication, endpoints and core concepts." },
        { label: "Webhooks", href: "/developers/webhooks/", description: "Subscribe to real-time events." },
        { label: "MCP server", href: "/developers/mcp/", description: "Connect AI assistants and agents." },
        { label: "Developer resources", href: "/developers/developer-resources/", description: "SDKs, samples, changelog and support." },
      ] },
      { type: "placeholder", title: "Full reference", label: "Developer documentation site", note: "Set site.links.developerDocs to link the external documentation subdomain." },
    ],
  },
  {
    slug: "webhooks", name: "Webhooks", path: "/developers/webhooks/", icon: "webhook",
    eyebrow: "Developers", headline: "Real-time events, delivered to your systems.",
    lead: "Subscribe to events such as new replies, meetings booked or records updated, and react in your own applications the moment they happen.",
    seoDescription: "Use webhooks to receive real-time platform events in your own applications and automate downstream workflows.",
    code: {
      label: "Illustrative payload: replace with the published event schema",
      language: "json",
      snippet: `{
  "event": "sequence.reply_received",
  "occurred_at": "2026-01-15T09:30:00Z",
  "data": {
    "contact_id": "con_123",
    "sequence_id": "seq_456"
  }
}`,
    },
    blocks: [
      { type: "cards", title: "Common uses", items: [
        { title: "Sync to your warehouse", body: "Stream activity into analytics and BI tools.", icon: "layers" },
        { title: "Trigger internal workflows", body: "Kick off processes in your own systems.", icon: "zap" },
        { title: "Alert the right people", body: "Notify teams about high-priority events.", icon: "bell" },
      ] },
      { type: "checklist", title: "Delivery and security", items: ["Signed payloads for verification", "Automatic retries on failure", "Event filtering per endpoint", "Delivery logs for debugging"] },
    ],
  },
  {
    slug: "mcp", name: "MCP", path: "/developers/mcp/", icon: "cpu",
    eyebrow: "Developers", headline: "Bring go-to-market data into your AI tools.",
    lead: "Connect AI assistants and agents to the platform using the Model Context Protocol, an open standard for giving AI tools access to data and actions.",
    seoDescription: "Connect AI assistants and agents to sales intelligence data and actions with the Model Context Protocol (MCP) server.",
    code: {
      label: "Illustrative client configuration: replace with published setup instructions",
      language: "json",
      snippet: `{
  "mcpServers": {
    "${site.name.toLowerCase().replace(/[^a-z0-9]+/g, "-")}": {
      "url": "https://mcp.example.com/sse",
      "headers": { "Authorization": "Bearer <API_KEY>" }
    }
  }
}`,
    },
    blocks: [
      { type: "prose", title: "What is MCP?", paragraphs: ["The Model Context Protocol is an open standard that lets AI applications connect to external tools and data sources in a consistent way.", "With an MCP server, an AI assistant can search for prospects, look up account context or prepare outreach using your workspace data, within the permissions you grant."] },
      { type: "cards", title: "What you can do", items: [
        { title: "Research from your assistant", body: "Ask your AI tool about accounts and contacts.", icon: "search" },
        { title: "Build agents", body: "Give custom agents access to data and actions.", icon: "bot" },
        { title: "Stay in control", body: "Scope access with API keys and permissions.", icon: "lock" },
      ] },
    ],
  },
  {
    slug: "developer-resources", name: "Developer Resources", path: "/developers/developer-resources/", icon: "puzzle",
    eyebrow: "Developers", headline: "Tools and resources to build and ship.",
    lead: "SDKs, sample code, the changelog and support channels for teams building on the platform.",
    seoDescription: "Developer resources including SDKs, sample code, changelog and support for building on the platform.",
    blocks: [
      { type: "cards", title: "Resources", items: [
        { title: "SDKs and libraries", body: "TODO: Client libraries for popular languages. List them once published.", icon: "code" },
        { title: "Sample projects", body: "TODO: Example integrations to start from. Link them once published.", icon: "terminal" },
        { title: "Changelog", body: "TODO: API changes and deprecations. Link the changelog once published.", icon: "news" },
        { title: "Developer support", body: "Get help from the team through the support centre.", icon: "lifebuoy" },
      ] },
      { type: "links", title: "Related", items: [
        { label: "API", href: "/developers/api/" },
        { label: "Webhooks", href: "/developers/webhooks/" },
        { label: "MCP", href: "/developers/mcp/" },
        { label: "Contact support", href: "/support/" },
      ] },
    ],
  },
];

export function findDeveloperPage(slug: string) {
  return developerPages.find((p) => p.slug === slug) ?? null;
}
