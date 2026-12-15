import type { Feature, PlatformCategory } from "./types";

/**
 * Platform categories and feature pages.
 *
 * URL rules follow the handoff sitemap exactly:
 * - Sales Intelligence features sit directly under /platform/.
 * - Data & Enrichment, Sales Engagement, AI and Inbound features are nested under their category.
 * - Reporting, Meeting Intelligence and Conversation Intelligence sit directly under /platform/.
 * Menu items missing from the sitemap are nested under their category and marked origin: "navigation".
 *
 * Copy describes capabilities in general terms. Confirm every feature against
 * the shipped product before publishing (handoff rule 8).
 */

const nav = "navigation" as const;

const f = (feature: Feature): Feature => feature;

export const platformCategories: readonly PlatformCategory[] = [
  // -------------------------------------------------------------------------
  {
    id: "sales-intelligence",
    name: "Sales Intelligence",
    menuLabel: "Sales Intelligence",
    overviewLabel: "Sales Intelligence overview",
    path: "/platform/sales-intelligence/",
    icon: "radar",
    tint: "orange",
    mock: "prospects",
    tagline: "Find and prioritise the buyers who fit.",
    summary:
      "Search, filter and prioritise the companies and contacts that match your ideal customer profile, then turn every list into targets your team can act on.",
    workflow: [
      ["Define your ideal customer", "Describe best-fit accounts with firmographic, technographic and role-based filters."],
      ["Search and refine", "Combine people and company search, advanced filters and lookalikes to build precise lists."],
      ["Prioritise with signals", "Rank accounts by buying intent and recent activity so reps work the warmest first."],
      ["Act immediately", "Save lists, sync them to your CRM or add contacts to a sequence in a click."],
    ],
    benefits: [
      ["Less time building lists", "Replace spreadsheet assembly with searches your whole team can reuse."],
      ["Sharper targeting", "Focus effort on accounts and roles that actually match how you win."],
      ["Better timing", "Reach buyers when signals suggest they are ready to talk."],
    ],
    solutions: [
      "/solutions/by-team/sales-development/",
      "/solutions/by-use-case/lead-generation/",
      "/solutions/by-use-case/account-based-marketing/",
      "/solutions/by-business-size/startups/",
    ],
    faqs: [
      ["What is sales intelligence?", "Sales intelligence is the data and tooling that helps sellers find, understand and prioritise prospective buyers, so outreach goes to the right people at the right time."],
      ["How is the data kept current?", "TODO: Describe your data sourcing, refresh cadence and verification process here once confirmed by the data team."],
      ["Can I export lists to my CRM?", "Lists can be synced to supported CRMs through the integrations listed on this page. Availability can vary by plan."],
    ],
    features: [
      f({
        slug: "prospecting", name: "Prospecting", path: "/platform/prospecting/", icon: "target",
        tagline: "Build targeted prospect lists in minutes, not days.",
        summary: "Combine search filters, saved views and buying signals to assemble prospect lists that match your ideal customer profile, then hand them straight to your reps or sequences.",
        problem: "Reps lose hours stitching lists together from disconnected sources, and the result is often outdated, duplicated or off-target.",
        points: [
          ["Saved searches", "Reuse proven filter combinations across the team so good targeting becomes the default."],
          ["List management", "Organise prospects into shareable, de-duplicated lists with clear ownership."],
          ["One-click actions", "Add prospects to a sequence or sync them to your CRM without leaving the list."],
        ],
      }),
      f({
        slug: "people-search", name: "People Search", path: "/platform/people-search/", icon: "userSearch",
        tagline: "Reach the decision-makers, not just the inbox.",
        summary: "Search business contacts by role, seniority, department, location and more to find the people who actually influence a purchase.",
        problem: "Job titles vary from company to company, so finding the real decision-makers inside a target account is slow and inconsistent.",
        points: [
          ["Role and seniority filters", "Target by function, level and title keywords to cut through inconsistent job titles."],
          ["Location and territory", "Narrow results to the regions and markets your team covers."],
          ["Contact details on demand", "Reveal available contact information only when you are ready to reach out."],
        ],
      }),
      f({
        slug: "company-search", name: "Company Search", path: "/platform/company-search/", icon: "building",
        tagline: "Find every company that fits your ideal customer profile.",
        summary: "Filter companies by industry, size, location, growth and technology to map your addressable market and prioritise the accounts most likely to buy.",
        problem: "Without a reliable view of the market, teams chase the same familiar logos and miss accounts that fit just as well.",
        points: [
          ["Firmographic filters", "Segment by industry, headcount, revenue range and geography."],
          ["Technology filters", "Find companies by the tools they use, where that data is available."],
          ["Account views", "Open a single company profile with people, signals and history in one place."],
        ],
      }),
      f({
        slug: "lead-database", name: "Lead Database", path: "/platform/lead-database/", icon: "database",
        tagline: "A searchable source of business contacts, on demand.",
        summary: "Search and filter a database of business contacts whenever you need new leads, instead of buying static lists that go stale.",
        problem: "Purchased lead lists are expensive, one-off and out of date almost as soon as they arrive.",
        points: [
          ["On-demand access", "Search for new leads whenever a campaign or territory needs them."],
          ["Structured profiles", "See role, company and contact attributes in a consistent format."],
          ["Export and sync", "Move leads into your CRM or sequences with field mapping that matches your setup."],
        ],
      }),
      f({
        slug: "account-database", name: "Account Database", path: "/platform/account-database/", icon: "layers",
        tagline: "Company-level data for territory and account planning.",
        summary: "Explore company profiles, structures and attributes to plan territories, build target account lists and align sales and marketing on where to focus.",
        problem: "Territory and account planning often relies on partial CRM data and individual reps' intuition.",
        points: [
          ["Account profiles", "Consolidated company attributes, contacts and activity in one record."],
          ["Account hierarchies", "Understand subsidiaries and related entities before you plan coverage."],
          ["Territory planning", "Group accounts by region, segment or owner to balance coverage."],
        ],
      }),
      f({
        slug: "advanced-search", name: "Advanced Search", path: "/platform/advanced-search/", icon: "filter",
        tagline: "Precise results with boolean logic and exclusions.",
        summary: "Layer filters, keyword logic and exclusions to narrow huge result sets down to exactly the accounts and contacts you want.",
        problem: "Broad searches return thousands of near-misses, and manual cleanup eats the time saved.",
        points: [
          ["Boolean keywords", "Combine AND, OR and NOT logic across titles, industries and keywords."],
          ["Include and exclude", "Remove existing customers, open opportunities or competitors from any search."],
          ["Shared filter sets", "Save complex searches and share them with your team."],
        ],
      }),
      f({
        slug: "lookalike-search", name: "Lookalike Search", path: "/platform/lookalike-search/", icon: "arrows",
        tagline: "Find more companies like your best customers.",
        summary: "Start from accounts you already win with and surface similar companies across attributes such as industry, size and technology.",
        problem: "Your best customers share patterns, but finding more accounts like them by hand is guesswork.",
        points: [
          ["Seed accounts", "Choose one or more best-fit customers as the starting point."],
          ["Similarity matching", "Surface companies that share the attributes that matter to your sales motion."],
          ["Expand your market", "Turn a short list of wins into a larger, prioritised target list."],
        ],
      }),
      f({
        slug: "buying-intent", name: "Buying Intent", path: "/platform/buying-intent/", icon: "telescope",
        tagline: "Spot accounts researching solutions like yours.",
        summary: "Track research activity on the topics that matter to your business and prioritise accounts that show signs of being in-market.",
        problem: "Cold outreach to accounts that are not in-market wastes effort and erodes response rates.",
        points: [
          ["Topic tracking", "Choose the research topics that indicate interest in your category."],
          ["Intent prioritisation", "Rank accounts by the strength and recency of intent activity."],
          ["Alerts", "Notify owners when a target account shows new intent."],
        ],
      }),
      f({
        slug: "buying-signals", name: "Buying Signals", path: "/platform/buying-signals/", icon: "signal",
        tagline: "Act on the moments that make buyers ready.",
        summary: "Monitor events such as hiring, funding, technology changes and job moves, and turn them into timely, relevant outreach.",
        problem: "The best time to reach out is when something changes at an account, but those moments are easy to miss.",
        points: [
          ["Event triggers", "Follow the company and contact events that predict buying activity for you."],
          ["Signal feeds", "See new signals across your target accounts in one prioritised view."],
          ["Automated plays", "Start a sequence or task automatically when a signal fires."],
        ],
      }),
    ],
  },

  // -------------------------------------------------------------------------
  {
    id: "data-enrichment",
    name: "Data & Enrichment",
    menuLabel: "Data & Enrichment",
    overviewLabel: "Data & Enrichment overview",
    path: "/platform/data-enrichment/",
    icon: "database",
    tint: "violet",
    mock: "enrichment",
    tagline: "Fill the gaps in your data and keep it current.",
    summary:
      "Fill gaps in contact and company records, keep your CRM accurate over time and verify data before it reaches your reps, in real time or in bulk.",
    workflow: [
      ["Connect your sources", "Bring in records from your CRM, CSV files, forms or the API."],
      ["Match and enrich", "Match records and append missing contact and company attributes."],
      ["Verify and clean", "Check data quality and flag records that need attention."],
      ["Keep it fresh", "Re-enrich on a schedule and track changes such as job moves."],
    ],
    benefits: [
      ["Cleaner CRM", "Reduce duplicates, blanks and outdated fields across your system of record."],
      ["Better routing and reporting", "Complete data makes segmentation, routing and analysis reliable."],
      ["Less manual research", "Reps spend less time looking up details before every call."],
    ],
    solutions: [
      "/solutions/by-team/revenue-operations/",
      "/solutions/by-use-case/crm-data-management/",
      "/solutions/by-team/marketing-teams/",
      "/solutions/by-business-size/enterprise/",
    ],
    faqs: [
      ["What is data enrichment?", "Data enrichment adds missing or updated information, such as job titles, company attributes and contact details, to the records you already have."],
      ["Can enrichment run automatically?", "Enrichment can run on new records, on a schedule or on demand, depending on the method and your plan."],
      ["Which fields can be enriched?", "TODO: List the supported contact and company fields here once confirmed by the product team."],
    ],
    features: [
      f({
        slug: "contact-enrichment", name: "Contact Enrichment", path: "/platform/data-enrichment/contact-enrichment/", icon: "userCheck",
        tagline: "Complete every contact record automatically.",
        summary: "Append missing contact attributes such as job title, seniority, department and available contact details to the people already in your systems.",
        problem: "Incomplete contact records stall outreach and make segmentation and routing unreliable.",
        points: [
          ["Field-level enrichment", "Fill only the fields you choose, with rules for when to overwrite."],
          ["Real-time or batch", "Enrich new contacts as they arrive or update existing records in batches."],
          ["Source transparency", "See when a field was last updated so reps know what to trust."],
        ],
      }),
      f({
        slug: "company-enrichment", name: "Company Enrichment", path: "/platform/data-enrichment/company-enrichment/", icon: "building",
        tagline: "Rich firmographic data on every account.",
        summary: "Add company attributes such as industry, headcount, location and technology to account records for better segmentation, scoring and territory design.",
        problem: "Account records with missing firmographics make it hard to score, segment or assign accounts correctly.",
        points: [
          ["Firmographic attributes", "Industry, size, location and other company fields in a consistent format."],
          ["Technology data", "Append technology information where available to support targeting."],
          ["Normalised values", "Standardised picklists keep reports and routing rules clean."],
        ],
      }),
      f({
        slug: "crm-enrichment", name: "CRM Enrichment", path: "/platform/data-enrichment/crm-enrichment/", icon: "refresh",
        tagline: "Keep your CRM accurate without manual cleanup.",
        summary: "Connect your CRM and keep contact and account records enriched and up to date on a schedule you control.",
        problem: "CRM data decays constantly as people change roles and companies change shape.",
        points: [
          ["Scheduled refresh", "Re-enrich records on a cadence that fits your data governance."],
          ["Field mapping", "Map enriched attributes to standard and custom CRM fields."],
          ["Overwrite rules", "Protect fields your team owns while updating the rest."],
        ],
      }),
      f({
        slug: "bulk-enrichment", name: "Bulk Enrichment", path: "/platform/data-enrichment/bulk-enrichment/", icon: "layers",
        tagline: "Enrich thousands of records in one run.",
        summary: "Process large volumes of contacts and accounts at once, ideal for migrations, list imports and periodic database refreshes.",
        problem: "Enriching large databases record by record is slow and impossible to keep consistent.",
        points: [
          ["High-volume jobs", "Queue large enrichment jobs and track progress until complete."],
          ["Match reporting", "See match rates and which records could not be enriched."],
          ["Credit visibility", "Understand consumption before and after each job."],
        ],
      }),
      f({
        slug: "csv-enrichment", name: "CSV Enrichment", path: "/platform/data-enrichment/csv-enrichment/", icon: "spreadsheet",
        tagline: "Upload a spreadsheet, download complete data.",
        summary: "Upload a CSV of contacts or companies, choose the fields to append and download an enriched file ready for import or analysis.",
        problem: "Event lists, partner lists and exports arrive incomplete and in inconsistent formats.",
        points: [
          ["Simple upload", "Drag in a CSV and map columns to contact or company fields."],
          ["Choose your fields", "Select exactly which attributes to append."],
          ["Clean output", "Download a standardised file or push the results to your CRM."],
        ],
      }),
      f({
        slug: "api-enrichment", name: "API Enrichment", path: "/platform/data-enrichment/api-enrichment/", icon: "code",
        tagline: "Enrichment inside your own products and pipelines.",
        summary: "Call enrichment endpoints from your own applications, data pipelines and workflows to enrich records the moment they are created.",
        problem: "Enrichment that only runs inside one tool cannot reach the systems where data is actually created.",
        points: [
          ["Real-time endpoints", "Enrich a person or company on demand from any system."],
          ["Batch requests", "Send multiple records per request for pipeline workloads."],
          ["Developer documentation", "Reference docs and examples to get integrated quickly."],
        ],
      }),
      f({
        slug: "waterfall-enrichment", name: "Waterfall Enrichment", path: "/platform/data-enrichment/waterfall-enrichment/", icon: "workflow",
        tagline: "Cascade through sources to maximise coverage.",
        summary: "Check multiple data sources in sequence until a field is found, so you improve coverage without managing several vendors by hand.",
        problem: "No single data source covers every contact and region, but juggling vendors is costly and complex.",
        points: [
          ["Ordered sources", "Define which sources are checked first for each field."],
          ["Stop when found", "Only move to the next source when a value is still missing."],
          ["Unified results", "Receive one consolidated record regardless of where data came from."],
        ],
      }),
      f({
        slug: "data-verification", name: "Data Verification", path: "/platform/data-enrichment/data-verification/", icon: "mailCheck",
        tagline: "Check contact data before it reaches your reps.",
        summary: "Verify email addresses and other contact details to reduce bounces, protect sender reputation and give reps confidence in their data.",
        problem: "Unverified contact data leads to bounces, wasted sends and damaged domain reputation.",
        points: [
          ["Email verification", "Check deliverability status before contacts enter a sequence."],
          ["Status labels", "Clear verification states so reps know which records are safe to use."],
          ["Automatic checks", "Verify on import, on enrichment or on a recurring schedule."],
        ],
      }),
      f({
        slug: "data-quality", name: "Data Quality", path: "/platform/data-enrichment/data-quality/", icon: "clipboard", origin: nav,
        tagline: "Measure and improve the health of your data.",
        summary: "See completeness, duplication and freshness across your records, then fix the issues that most affect routing, reporting and outreach.",
        problem: "Most teams know their data is messy but have no clear way to measure or prioritise the fixes.",
        points: [
          ["Health scores", "Track completeness and freshness across contacts and accounts."],
          ["Duplicate detection", "Find and merge duplicate records before they cause confusion."],
          ["Fix workflows", "Prioritise and resolve the issues with the biggest impact."],
        ],
      }),
      f({
        slug: "job-change-tracking", name: "Job Change Tracking", path: "/platform/data-enrichment/job-change-tracking/", icon: "briefcase", origin: nav,
        tagline: "Know when champions and buyers move.",
        summary: "Get notified when contacts change jobs so you can follow champions to new companies and keep records accurate at existing accounts.",
        problem: "When a champion leaves, deals stall and records go stale. When they join a new company, the opportunity is often missed.",
        points: [
          ["Change alerts", "Receive notifications when tracked contacts change role or company."],
          ["Record updates", "Update CRM records automatically when a change is detected."],
          ["Follow-on plays", "Trigger outreach to champions at their new company."],
        ],
      }),
    ],
  },

  // -------------------------------------------------------------------------
  {
    id: "sales-engagement",
    name: "Sales Engagement",
    menuLabel: "Sales Engagement",
    overviewLabel: "Sales Engagement overview",
    path: "/platform/sales-engagement/",
    icon: "send",
    tint: "mint",
    mock: "sequence",
    tagline: "Personal outreach at scale, across channels.",
    summary:
      "Plan, personalise and run multichannel outreach from one place, with the deliverability controls and testing you need to keep improving results.",
    workflow: [
      ["Build a sequence", "Combine email, call and task steps with timing that fits your sales motion."],
      ["Personalise", "Use variables, snippets and AI drafts to make every message relevant."],
      ["Send safely", "Warm up mailboxes, respect sending limits and monitor deliverability."],
      ["Test and improve", "Compare variants and refine steps based on replies and meetings booked."],
    ],
    benefits: [
      ["Consistent execution", "Every rep follows proven plays instead of improvising."],
      ["Relevant messaging", "Personalisation at scale without hours of manual writing."],
      ["Protected reputation", "Deliverability tooling keeps your domains healthy."],
    ],
    solutions: [
      "/solutions/by-use-case/cold-outreach/",
      "/solutions/by-team/sales-development/",
      "/solutions/by-use-case/pipeline-generation/",
      "/solutions/by-business-size/agencies/",
    ],
    faqs: [
      ["What is sales engagement?", "Sales engagement covers the tools and processes reps use to contact prospects, such as email sequences, calls and tasks, and to track how those prospects respond."],
      ["Which channels are supported?", "TODO: Confirm the supported channels, such as email, phone and manual tasks, with the product team before publishing."],
      ["How do you protect deliverability?", "TODO: Describe the warmup, sending limits and monitoring that protect sender reputation once confirmed."],
    ],
    features: [
      f({
        slug: "email-outreach", name: "Email Outreach", path: "/platform/sales-engagement/email-outreach/", icon: "mail",
        tagline: "Send outreach that gets read and answered.",
        summary: "Write, schedule and send prospecting emails from connected mailboxes with tracking, templates and reply handling built in.",
        problem: "Reps juggle inboxes, spreadsheets and templates, and replies slip through the cracks.",
        points: [
          ["Connected mailboxes", "Send from your team's own mailboxes so outreach stays personal."],
          ["Templates and snippets", "Reuse proven messages while keeping room for personal touches."],
          ["Reply detection", "Pause follow-ups automatically when a prospect replies."],
        ],
      }),
      f({
        slug: "email-sequences", name: "Email Sequences", path: "/platform/sales-engagement/email-sequences/", icon: "repeat",
        tagline: "Automated follow-up that still feels personal.",
        summary: "Build multi-step sequences with delays, conditions and manual steps so every prospect gets timely, consistent follow-up.",
        problem: "Most replies come after several touches, but manual follow-up is inconsistent and easy to forget.",
        points: [
          ["Step builder", "Mix automatic emails, manual emails, calls and tasks."],
          ["Smart timing", "Schedule steps around business hours and time zones."],
          ["Exit conditions", "Stop sequences on reply, meeting booked or status change."],
        ],
      }),
      f({
        slug: "multichannel-outreach", name: "Multichannel Outreach", path: "/platform/sales-engagement/multichannel-outreach/", icon: "network",
        tagline: "Meet buyers on the channels they prefer.",
        summary: "Coordinate email, phone and social touches in one sequence so prospects hear a consistent story wherever they engage.",
        problem: "Buyers ignore single-channel outreach, and coordinating channels manually is hard to manage.",
        points: [
          ["Channel steps", "Add calls, social touches and tasks alongside email."],
          ["Unified timeline", "See every touch and response for a prospect in one place."],
          ["Task queues", "Give reps a clear daily list of what to do next."],
        ],
      }),
      f({
        slug: "email-personalization", name: "Email Personalization", path: "/platform/sales-engagement/email-personalization/", icon: "wand",
        tagline: "Relevant messages for every recipient.",
        summary: "Use dynamic variables, conditional content and research-based snippets to tailor messages to each recipient's role, company and context.",
        problem: "Generic templates get ignored, but writing every email from scratch does not scale.",
        points: [
          ["Dynamic variables", "Insert names, companies and custom fields with safe fallbacks."],
          ["Conditional content", "Change copy based on industry, persona or segment."],
          ["Preview before send", "Check personalised output for every recipient."],
        ],
      }),
      f({
        slug: "ai-email-writing", name: "AI Email Writing", path: "/platform/sales-engagement/ai-email-writing/", icon: "sparkles", origin: nav,
        tagline: "Draft strong first versions in seconds.",
        summary: "Generate outreach drafts from prospect and company context, then edit them to match your voice before anything is sent.",
        problem: "Writing good cold emails takes time, and quality varies widely across a team.",
        points: [
          ["Context-aware drafts", "Drafts draw on prospect role, company and your value proposition."],
          ["Tone controls", "Adjust length and tone to fit your brand."],
          ["Human review", "Reps review and edit every draft before sending."],
        ],
      }),
      f({
        slug: "email-deliverability", name: "Email Deliverability", path: "/platform/sales-engagement/email-deliverability/", icon: "inbox",
        tagline: "Land in the inbox, not the spam folder.",
        summary: "Monitor sender health, control sending volumes and follow best practices that keep your outreach reaching the inbox.",
        problem: "Poor deliverability quietly kills outreach performance and can damage your primary domain.",
        points: [
          ["Sending limits", "Cap daily volumes per mailbox to protect reputation."],
          ["Health monitoring", "Track bounces and other warning signs by mailbox."],
          ["Setup guidance", "Check domain authentication settings before you scale."],
        ],
      }),
      f({
        slug: "email-warmup", name: "Email Warmup", path: "/platform/sales-engagement/email-warmup/", icon: "trending",
        tagline: "Build sender reputation before you scale.",
        summary: "Gradually increase sending activity on new mailboxes to establish a healthy reputation before they carry full outreach volume.",
        problem: "New mailboxes that send at full volume immediately are far more likely to be filtered as spam.",
        points: [
          ["Gradual ramp-up", "Increase volume steadily over a configurable period."],
          ["Progress tracking", "See when each mailbox is ready for production sending."],
          ["Ongoing maintenance", "Keep reputation stable alongside live campaigns."],
        ],
      }),
      f({
        slug: "campaign-management", name: "Campaign Management", path: "/platform/sales-engagement/campaign-management/", icon: "megaphone",
        tagline: "Run and govern outreach programs at team scale.",
        summary: "Organise sequences into campaigns, assign owners, manage audiences and keep an eye on performance across the whole team.",
        problem: "As teams grow, outreach becomes a sprawl of overlapping sequences with no clear ownership or results.",
        points: [
          ["Campaign workspaces", "Group sequences, audiences and assets by initiative."],
          ["Ownership and permissions", "Control who can edit, launch and pause campaigns."],
          ["Performance rollups", "Compare campaigns on replies, meetings and pipeline."],
        ],
      }),
      f({
        slug: "ab-testing", name: "A/B Testing", path: "/platform/sales-engagement/ab-testing/", icon: "split", origin: nav,
        tagline: "Learn what works, then do more of it.",
        summary: "Test subject lines, messages and step timing against each other and roll out the winners across your sequences.",
        problem: "Teams rely on opinion about what messaging works because testing is hard to run consistently.",
        points: [
          ["Variant testing", "Split recipients across message or subject line variants."],
          ["Clear results", "Compare reply and meeting rates for each variant."],
          ["Roll out winners", "Promote the winning variant with one action."],
        ],
      }),
      f({
        slug: "mailbox-management", name: "Mailbox Management", path: "/platform/sales-engagement/mailbox-management/", icon: "settings", origin: nav,
        tagline: "Every sending mailbox, managed in one place.",
        summary: "Connect, monitor and rotate the mailboxes your team sends from, with limits, health and assignment visible at a glance.",
        problem: "Managing many sending mailboxes across reps and domains quickly becomes error-prone.",
        points: [
          ["Central connection", "Connect and reconnect team mailboxes from one admin view."],
          ["Mailbox rotation", "Spread volume across mailboxes to stay within healthy limits."],
          ["Status at a glance", "Spot disconnected or unhealthy mailboxes before they cause issues."],
        ],
      }),
    ],
  },

  // -------------------------------------------------------------------------
  {
    id: "ai",
    name: "AI & Automation",
    menuLabel: "AI & Automation",
    overviewLabel: "AI & Automation overview",
    path: "/platform/ai/",
    icon: "sparkles",
    tint: "sky",
    mock: "assistant",
    tagline: "Put research, writing and busywork on autopilot.",
    summary:
      "Use AI to research accounts, personalise outreach, score leads and automate multi-step workflows, so your team spends its time on conversations, not admin.",
    workflow: [
      ["Ask or configure", "Describe what you need in plain language or set up a workflow."],
      ["AI does the groundwork", "Research, drafts, scores and updates are prepared for you."],
      ["Review and approve", "Keep humans in the loop for anything customer-facing."],
      ["Automate what works", "Turn repeatable tasks into always-on workflows and agents."],
    ],
    benefits: [
      ["More selling time", "Hand off research and admin so reps focus on buyers."],
      ["Consistent quality", "Bring your best practices into every draft and decision."],
      ["Human control", "Review steps and permissions keep AI output accountable."],
    ],
    solutions: [
      "/solutions/by-team/sales-teams/",
      "/solutions/by-use-case/sales-automation/",
      "/solutions/by-team/founders/",
      "/solutions/by-use-case/sales-productivity/",
    ],
    faqs: [
      ["How is AI used in the platform?", "TODO: AI helps with research, drafting, scoring and workflow automation. Confirm the specific models and capabilities with the product team before publishing."],
      ["Is my data used to train models?", "TODO: State your data usage and model training policy here, consistent with the Responsible AI page."],
      ["Can I review AI output before it is sent?", "TODO: Describe review and approval controls once confirmed by the product team."],
    ],
    features: [
      f({
        slug: "ai-for-sales", name: "AI for Sales", path: "/platform/ai/ai-for-sales/", icon: "brain", origin: nav,
        tagline: "AI built into every step of the sales workflow.",
        summary: "See how AI supports prospecting, research, outreach and analysis across the platform, with controls that keep your team in charge.",
        problem: "Standalone AI tools create more copy-and-paste work instead of fitting into how sellers actually work.",
        points: [
          ["Embedded, not bolted on", "AI assistance appears where the work already happens."],
          ["Grounded in your data", "Outputs use account, contact and activity context."],
          ["Admin controls", "Decide which AI capabilities are available to which teams."],
        ],
      }),
      f({
        slug: "ai-assistant", name: "AI Assistant", path: "/platform/ai/ai-assistant/", icon: "message",
        tagline: "Ask questions, get answers and take action.",
        summary: "Ask the assistant to find prospects, summarise accounts, draft messages or explain results, all in plain language.",
        problem: "Powerful tools are often underused because finding the right filter or report takes too long.",
        points: [
          ["Natural language search", "Describe the prospects you want instead of building filters."],
          ["Instant summaries", "Get a quick briefing on any account or contact."],
          ["Action from chat", "Turn answers into lists, drafts and tasks."],
        ],
      }),
      f({
        slug: "ai-prospect-research", name: "AI Prospect Research", path: "/platform/ai/ai-prospect-research/", icon: "userSearch",
        tagline: "Pre-call research, done in seconds.",
        summary: "Generate concise briefings on prospects, covering role, priorities and recent activity, so every conversation starts informed.",
        problem: "Good research makes outreach relevant, but doing it manually for every prospect is not realistic.",
        points: [
          ["Prospect briefings", "Key context about a person and their role in one summary."],
          ["Talking points", "Suggested angles based on role and company context."],
          ["Saved to the record", "Research stays attached to the contact for the whole team."],
        ],
      }),
      f({
        slug: "ai-personalization", name: "AI Personalization", path: "/platform/ai/ai-personalization/", icon: "wand",
        tagline: "One-to-one relevance across thousands of prospects.",
        summary: "Generate personalised openers and message variations for each prospect at scale, then review before they go out.",
        problem: "Personalisation drives replies, but it does not scale when every line is written by hand.",
        points: [
          ["Personalised openers", "Lines tailored to each prospect's context."],
          ["Bulk generation", "Personalise a full sequence audience at once."],
          ["Approval workflow", "Review, edit or reject suggestions before sending."],
        ],
      }),
      f({
        slug: "ai-lead-scoring", name: "AI Lead Scoring", path: "/platform/ai/ai-lead-scoring/", icon: "gauge",
        tagline: "Focus on the leads most likely to convert.",
        summary: "Score leads and accounts using fit and engagement data so reps prioritise the opportunities most likely to turn into pipeline.",
        problem: "Static, rule-based scoring drifts out of date and rarely reflects what actually converts.",
        points: [
          ["Fit and engagement", "Combine profile fit with behavioural signals."],
          ["Explainable scores", "See which factors drove each score."],
          ["Score-based routing", "Use scores to route, prioritise or trigger workflows."],
        ],
      }),
      f({
        slug: "ai-agents", name: "AI Agents", path: "/platform/ai/ai-agents/", icon: "bot",
        tagline: "Agents that handle multi-step work for you.",
        summary: "Configure AI agents to carry out multi-step tasks such as researching accounts, building lists and preparing outreach, with checkpoints for human review.",
        problem: "Repetitive, multi-step prospecting work consumes hours that reps should spend with buyers.",
        points: [
          ["Goal-based tasks", "Give an agent an objective and the guardrails to work within."],
          ["Human checkpoints", "Require approval before customer-facing actions."],
          ["Activity log", "See every step an agent took and why."],
        ],
      }),
      f({
        slug: "ai-workflows", name: "AI Workflows", path: "/platform/ai/ai-workflows/", icon: "workflow",
        tagline: "Automate repeatable go-to-market processes.",
        summary: "Build workflows that combine triggers, AI steps and actions, from enriching new leads to alerting owners about high-intent accounts.",
        problem: "Manual handoffs between tools slow teams down and lead to dropped follow-ups.",
        points: [
          ["Triggers and actions", "Start workflows from events, schedules or signals."],
          ["AI steps", "Add classification, summarisation or drafting inside a workflow."],
          ["Templates", "Start from common workflows and adapt them."],
        ],
      }),
      f({
        slug: "ai-data-enrichment", name: "AI Data Enrichment", path: "/platform/ai/ai-data-enrichment/", icon: "database", origin: nav,
        tagline: "Custom data points, researched by AI.",
        summary: "Ask AI to research and fill custom fields, such as whether a company sells to enterprises, that standard databases do not provide.",
        problem: "The attributes that matter most to your targeting are often too specific for any standard data provider.",
        points: [
          ["Custom questions", "Define the attribute you need in plain language."],
          ["Structured answers", "Results land in fields you can filter and report on."],
          ["Review queue", "Spot-check AI answers before they drive decisions."],
        ],
      }),
      f({
        slug: "ai-account-research", name: "AI Account Research", path: "/platform/ai/ai-account-research/", icon: "telescope", origin: nav,
        tagline: "Account plans in minutes, not hours.",
        summary: "Generate account briefings that summarise company context, priorities and potential angles, ready for planning and outreach.",
        problem: "Account research for strategic deals is valuable but takes hours per account.",
        points: [
          ["Company briefings", "A structured summary of what matters about an account."],
          ["Stakeholder mapping", "Identify likely stakeholders and their roles."],
          ["Shareable notes", "Attach research to the account for the whole deal team."],
        ],
      }),
    ],
  },

  // -------------------------------------------------------------------------
  {
    id: "inbound",
    name: "Inbound",
    menuLabel: "Inbound",
    overviewLabel: "Inbound overview",
    path: "/platform/inbound/",
    icon: "click",
    tint: "rose",
    mock: "inbound",
    tagline: "Turn website interest into qualified meetings.",
    summary:
      "Identify the companies visiting your site, capture and enrich leads, qualify and route them automatically, and book meetings while interest is high.",
    workflow: [
      ["Identify", "See which companies are engaging with your website."],
      ["Capture and enrich", "Shorten forms and enrich submissions automatically."],
      ["Qualify and route", "Score leads and send them to the right owner in real time."],
      ["Book the meeting", "Let qualified buyers schedule time with the right rep immediately."],
    ],
    benefits: [
      ["Faster speed to lead", "Respond while interest is at its peak."],
      ["Higher conversion", "Shorter forms and instant scheduling remove friction."],
      ["Less leakage", "Every inbound lead reaches a clear owner."],
    ],
    solutions: [
      "/solutions/by-team/marketing-teams/",
      "/solutions/by-use-case/lead-qualification/",
      "/solutions/by-team/growth-teams/",
      "/solutions/by-business-size/mid-market/",
    ],
    faqs: [
      ["How does website visitor identification work?", "TODO: Describe your identification method, coverage and privacy safeguards here once confirmed by the product and legal teams."],
      ["Can inbound leads be routed to specific reps?", "TODO: Routing rules can assign leads by territory, segment, account owner and other criteria. Confirm supported rules before publishing."],
      ["Does form enrichment change my forms?", "TODO: Explain how form shortening and enrichment are implemented once confirmed by the product team."],
    ],
    features: [
      f({
        slug: "website-visitor-identification", name: "Website Visitor Identification", path: "/platform/inbound/website-visitor-identification/", icon: "eye",
        tagline: "See which companies are on your website.",
        summary: "Reveal the companies visiting your site and the pages they view, so sales and marketing can follow up with relevant, timely outreach.",
        problem: "Most website visitors never fill out a form, so interested accounts leave without a trace.",
        points: [
          ["Company identification", "See which organisations are engaging with your site."],
          ["Page-level activity", "Understand which pages and topics each account explores."],
          ["Privacy controls", "Configure collection in line with your privacy and consent policies."],
        ],
      }),
      f({
        slug: "visitor-intelligence", name: "Visitor Intelligence", path: "/platform/inbound/visitor-intelligence/", icon: "activity", origin: nav,
        tagline: "Turn anonymous traffic into account insight.",
        summary: "Combine visit activity with company data and intent to understand which accounts are warming up and why.",
        problem: "Raw traffic data rarely tells sellers which accounts to prioritise or what to say.",
        points: [
          ["Engagement scoring", "Rank accounts by depth and recency of site engagement."],
          ["Account context", "See firmographics alongside visit history."],
          ["Owner alerts", "Notify account owners when target accounts return."],
        ],
      }),
      f({
        slug: "lead-capture", name: "Lead Capture", path: "/platform/inbound/lead-capture/", icon: "magnet",
        tagline: "Capture more of the demand you already create.",
        summary: "Capture leads from website forms and landing pages and send them directly into qualification, routing and follow-up.",
        problem: "Leads from different forms land in different places, and some are never followed up at all.",
        points: [
          ["Form connections", "Capture submissions from your existing website forms."],
          ["Unified inbox", "Bring inbound leads into one consistent pipeline."],
          ["Instant follow-up", "Trigger acknowledgements, tasks or sequences right away."],
        ],
      }),
      f({
        slug: "form-enrichment", name: "Form Enrichment", path: "/platform/inbound/form-enrichment/", icon: "file", origin: nav,
        tagline: "Shorter forms, richer leads.",
        summary: "Ask for less on your forms and enrich submissions with company and contact attributes automatically.",
        problem: "Long forms reduce conversion, but short forms leave sales without the context they need.",
        points: [
          ["Fewer fields", "Ask only for an email address and enrich the rest."],
          ["Automatic appending", "Add company and role data to every submission."],
          ["Cleaner handoff", "Sales receives complete records without chasing details."],
        ],
      }),
      f({
        slug: "lead-qualification", name: "Lead Qualification", path: "/platform/inbound/lead-qualification/", icon: "badge",
        tagline: "Separate real buyers from noise.",
        summary: "Apply fit and intent criteria to every inbound lead so sales spends time only on the leads that match your ideal customer profile.",
        problem: "Sales teams waste time on unqualified inbound leads while good ones wait in the queue.",
        points: [
          ["Qualification rules", "Define what makes a lead sales-ready for your business."],
          ["Scoring", "Combine fit and engagement into a single priority."],
          ["Disqualification paths", "Send poor-fit leads to nurture instead of sales."],
        ],
      }),
      f({
        slug: "lead-routing", name: "Lead Routing", path: "/platform/inbound/lead-routing/", icon: "route",
        tagline: "The right lead to the right rep, immediately.",
        summary: "Route leads by territory, segment, account ownership or round-robin so every lead has a clear owner within moments.",
        problem: "Manual lead assignment is slow and inconsistent, and slow responses lose deals.",
        points: [
          ["Flexible rules", "Route by geography, size, owner, product interest and more."],
          ["Round-robin", "Balance lead distribution fairly across a team."],
          ["Account matching", "Send leads from existing accounts to the current owner."],
        ],
      }),
      f({
        slug: "inbound-automation", name: "Inbound Automation", path: "/platform/inbound/inbound-automation/", icon: "zap", origin: nav,
        tagline: "From form fill to follow-up without manual steps.",
        summary: "Automate the steps after every inbound conversion, including enrichment, scoring, routing, alerts and first-touch outreach.",
        problem: "Every manual step between a form fill and a first response adds delay and risk.",
        points: [
          ["End-to-end flows", "Chain enrichment, scoring, routing and follow-up together."],
          ["Real-time alerts", "Notify reps the moment a high-priority lead arrives."],
          ["Automatic first touch", "Start the right sequence for each lead type."],
        ],
      }),
      f({
        slug: "meeting-scheduling", name: "Meeting Scheduling", path: "/platform/inbound/meeting-scheduling/", icon: "calendarCheck", origin: nav,
        tagline: "Let qualified buyers book time without the back-and-forth.",
        summary: "Offer booking links and on-form scheduling so qualified leads can pick a time with the right rep without back-and-forth emails.",
        problem: "Every email exchanged to find a meeting time is a chance for a buyer to lose interest.",
        points: [
          ["Booking links", "Share personal and team scheduling links."],
          ["Routed scheduling", "Show the calendar of the right rep based on routing rules."],
          ["Calendar sync", "Availability stays accurate with connected calendars."],
        ],
      }),
    ],
  },

  // -------------------------------------------------------------------------
  {
    id: "analytics",
    name: "Analytics & Intelligence",
    menuLabel: "Analytics & Intelligence",
    overviewLabel: "Analytics overview",
    path: "/platform/analytics/",
    icon: "bars",
    tint: "sand",
    mock: "analytics",
    tagline: "See what drives pipeline, and coach to it.",
    summary:
      "Report on activity, outreach, campaigns and pipeline, and analyse meetings and calls, so leaders know what is working and reps know what to do next.",
    workflow: [
      ["Capture activity", "Emails, calls, meetings and pipeline changes are recorded automatically."],
      ["Measure", "Dashboards and reports show performance by rep, team and campaign."],
      ["Understand", "Conversation and deal insights explain why deals move or stall."],
      ["Improve", "Turn insights into coaching, playbooks and process changes."],
    ],
    benefits: [
      ["One source of truth", "Activity and outcome data in the same place."],
      ["Faster decisions", "Spot what is working without exporting spreadsheets."],
      ["Better coaching", "Ground coaching in real conversations and results."],
    ],
    solutions: [
      "/solutions/by-team/sales-leadership/",
      "/solutions/by-team/revenue-operations/",
      "/solutions/by-use-case/sales-productivity/",
      "/solutions/by-business-size/enterprise/",
    ],
    faqs: [
      ["What can I report on?", "TODO: Activity, outreach, campaign and pipeline performance. Confirm the available reports and dimensions with the product team before publishing."],
      ["Are calls and meetings recorded?", "TODO: Describe recording, consent and storage behaviour here once confirmed by the product and legal teams."],
      ["Can I build custom dashboards?", "TODO: Explain dashboard customisation options once confirmed by the product team."],
    ],
    features: [
      f({
        slug: "sales-analytics", name: "Sales Analytics", path: "/platform/analytics/sales-analytics/", icon: "chartLine", origin: nav,
        tagline: "Understand performance across the whole team.",
        summary: "Track activity, conversion and outcomes by rep and team to see where performance is strong and where it needs support.",
        problem: "Sales performance data is scattered across tools, so leaders rely on lagging, incomplete reports.",
        points: [
          ["Team performance", "Compare activity and results by rep, team and period."],
          ["Conversion tracking", "See how prospects move from first touch to meeting."],
          ["Trend analysis", "Spot changes in performance over time."],
        ],
      }),
      f({
        slug: "outreach-analytics", name: "Outreach Analytics", path: "/platform/analytics/outreach-analytics/", icon: "send", origin: nav,
        tagline: "Know which messages and sequences work.",
        summary: "Measure sequence, step and template performance to double down on outreach that earns replies and meetings.",
        problem: "Teams keep sending underperforming sequences because results are hard to compare.",
        points: [
          ["Sequence performance", "Replies, meetings and bounces for every sequence."],
          ["Step-level insight", "Find the steps where prospects engage or drop off."],
          ["Template comparison", "Rank templates by the outcomes they produce."],
        ],
      }),
      f({
        slug: "campaign-analytics", name: "Campaign Analytics", path: "/platform/analytics/campaign-analytics/", icon: "megaphone", origin: nav,
        tagline: "Measure every campaign from touch to pipeline.",
        summary: "Report on campaign reach, engagement and pipeline contribution so you can invest in the programs that move revenue.",
        problem: "Campaign results stop at opens and clicks, without a clear link to pipeline.",
        points: [
          ["Campaign rollups", "Combine results across sequences and audiences."],
          ["Pipeline attribution", "Connect campaign activity to meetings and opportunities."],
          ["Audience insight", "See which segments respond best."],
        ],
      }),
      f({
        slug: "pipeline-analytics", name: "Pipeline Analytics", path: "/platform/analytics/pipeline-analytics/", icon: "trending", origin: nav,
        tagline: "A clear view of pipeline health and risk.",
        summary: "Analyse pipeline creation, coverage and movement to forecast with more confidence and act on risk earlier.",
        problem: "Leaders discover pipeline gaps too late to fix them within the quarter.",
        points: [
          ["Pipeline creation", "Track new pipeline by source, team and segment."],
          ["Stage movement", "See how deals progress and where they stall."],
          ["Coverage", "Compare pipeline to targets by team and period."],
        ],
      }),
      f({
        slug: "lead-analytics", name: "Lead Analytics", path: "/platform/analytics/lead-analytics/", icon: "chartPie", origin: nav,
        tagline: "See which leads and sources convert.",
        summary: "Analyse lead volume, quality and conversion by source and segment to focus spend and effort where it pays off.",
        problem: "Teams generate more leads without knowing which sources actually turn into revenue.",
        points: [
          ["Source performance", "Compare lead sources on quality and conversion."],
          ["Funnel analysis", "Follow leads from capture through to opportunity."],
          ["Speed to lead", "Measure how quickly leads receive a first response."],
        ],
      }),
      f({
        slug: "reports", name: "Reports", path: "/platform/reporting/", icon: "file",
        tagline: "Flexible reports for every go-to-market question.",
        summary: "Build, save and share reports on activity, outreach and pipeline, and schedule them to land in stakeholders' inboxes.",
        problem: "Answering simple performance questions often means exporting data and building spreadsheets by hand.",
        points: [
          ["Report builder", "Choose metrics, dimensions and filters to answer specific questions."],
          ["Saved and shared", "Save reports and share them with the people who need them."],
          ["Scheduled delivery", "Send reports automatically on a regular cadence."],
        ],
      }),
      f({
        slug: "dashboards", name: "Dashboards", path: "/platform/analytics/dashboards/", icon: "dashboard", origin: nav,
        tagline: "The metrics that matter, at a glance.",
        summary: "Combine key reports into dashboards for reps, managers and executives, each focused on the decisions they make.",
        problem: "Different roles need different views, and one-size-fits-all reporting serves no one well.",
        points: [
          ["Role-based views", "Dashboards tailored to reps, managers and leadership."],
          ["Drill-down", "Move from a headline metric to the underlying records."],
          ["Shared dashboards", "Align the team around the same numbers."],
        ],
      }),
      f({
        slug: "meeting-intelligence", name: "Meeting Intelligence", path: "/platform/meeting-intelligence/", icon: "calendar",
        tagline: "Capture what happens in every meeting.",
        summary: "Record, transcribe and summarise sales meetings so notes, next steps and key moments are captured without manual effort.",
        problem: "Important details from sales meetings get lost in inconsistent notes and memory.",
        points: [
          ["Automatic summaries", "Key points and next steps after every meeting."],
          ["Searchable transcripts", "Find what was said across all your meetings."],
          ["CRM updates", "Push notes and next steps to the right records."],
        ],
      }),
      f({
        slug: "conversation-intelligence", name: "Conversation Intelligence", path: "/platform/conversation-intelligence/", icon: "mic",
        tagline: "Learn from every customer conversation.",
        summary: "Analyse calls and meetings for themes, objections and talk patterns to improve messaging and coach reps with real examples.",
        problem: "Leaders cannot listen to every call, so coaching relies on anecdotes rather than evidence.",
        points: [
          ["Topic and objection tracking", "See which themes come up across conversations."],
          ["Talk patterns", "Understand talk ratio, questions and pacing."],
          ["Coaching moments", "Share clips of great and challenging moments."],
        ],
      }),
      f({
        slug: "call-insights", name: "Call Insights", path: "/platform/analytics/call-insights/", icon: "phone", origin: nav,
        tagline: "Make every call count.",
        summary: "Track call activity and outcomes, and surface insights that help reps connect with more prospects and run better conversations.",
        problem: "Calling is hard to measure beyond raw dial counts, so improvement stalls.",
        points: [
          ["Call outcomes", "Track connects, conversations and meetings booked."],
          ["Best times to call", "Spot when prospects are most likely to answer."],
          ["Call summaries", "Capture highlights and follow-ups after each call."],
        ],
      }),
      f({
        slug: "deal-insights", name: "Deal Insights", path: "/platform/analytics/deal-insights/", icon: "handshake", origin: nav,
        tagline: "Know which deals need attention, and why.",
        summary: "Combine activity, engagement and conversation signals to highlight deal risk and suggest next steps for each opportunity.",
        problem: "Deals go quiet without warning, and by the time anyone notices it is often too late.",
        points: [
          ["Risk signals", "Flag deals with declining engagement or missing stakeholders."],
          ["Activity timeline", "See every touch on a deal in one place."],
          ["Suggested next steps", "Prompts to re-engage and advance stalled deals."],
        ],
      }),
    ],
  },
];

export const allFeatures = platformCategories.flatMap((c) => c.features.map((feature) => ({ feature, category: c })));

/**
 * Resolve a capability reference (feature slug or category id) to a linkable
 * card shape. Used by solution pages.
 */
export function resolveCapability(ref: string) {
  const category = platformCategories.find((c) => c.id === ref);
  if (category) return { name: category.name, path: category.path, icon: category.icon, tint: category.tint, description: category.tagline, categoryName: "Platform" };
  const match = allFeatures.find(({ feature }) => feature.slug === ref);
  if (match) {
    const { feature, category: parent } = match;
    return { name: feature.name, path: feature.path, icon: feature.icon, tint: parent.tint, description: feature.tagline, categoryName: parent.name };
  }
  throw new Error(`Unknown platform capability reference: ${ref}`);
}

export function findPlatformPage(path: string) {
  const category = platformCategories.find((c) => c.path === path);
  if (category) return { kind: "category" as const, category };
  const match = allFeatures.find(({ feature }) => feature.path === path);
  if (match) return { kind: "feature" as const, ...match };
  return null;
}
