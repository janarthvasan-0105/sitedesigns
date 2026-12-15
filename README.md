# Brandname marketing website

The public marketing site for a B2B sales intelligence and engagement platform. It follows the information architecture in
[`docs/marketing_website_navigation_handoff.md`](docs/marketing_website_navigation_handoff.md).

The site echoes Apollo.io's information architecture, but all branding, copy, visuals and code are original.
**"Brandname" is a placeholder.**

## Quick start

```bash
npm install
npm run dev        # http://localhost:3000
npm run build      # production build (prerenders every page)
npm run start      # serve the production build
npm run lint
```

Requires Node.js 20.9+ (developed on Node 22).

## Stack

- Next.js 16.5 App Router with Cache Components and Partial Prefetching
- React 19, TypeScript, Tailwind CSS v4, lucide-react icons
- No CMS: content is typed TypeScript data in `src/content/`

## How it is organised

Everything is data-driven. Pages are generated from content files through a small set of shared templates, so the
~180 URLs share one design system.

| What | Where |
| --- | --- |
| Brand name, URLs, feature flags, announcement bar | `src/content/site.ts` |
| Every URL with title, description, template, breadcrumb parent, live/planned status | `src/content/registry.ts` |
| Header mega-menus and footer columns | `src/content/navigation.ts` |
| Page copy | `src/content/{platform,solutions,integrations,company,trust,legal,pricing}.ts` |
| Design tokens (colours, type, radii, shadows) | `src/app/globals.css` |
| Templates A–H | `src/components/templates/` |
| Shared UI primitives | `src/components/ui/` |

Read [`docs/CONVENTIONS.md`](docs/CONVENTIONS.md) before adding pages.

## Launch checklist: content the business must supply

The handoff forbids invented claims, so these areas ship as clearly marked placeholders (dashed boxes or badges):

- **Brand**: replace `site.name`, the logo in `src/components/layout/Logo.tsx` and `site.url`.
- **Pricing**: plan names, prices, billing terms, entitlements, credits and add-ons in `src/content/pricing.ts`, then set `approved: true`.
- **Proof**: metrics, customer logos, testimonials and case studies.
- **Product screenshots**: every `ProductFrame` is an illustrative mock with a "Replace with product screenshot" badge.
- **Trust and legal**: certifications (verified only), sub-processors, DPA, and the full Privacy Policy, Terms and Cookie Policy text.
- **Company**: story, leadership, careers feed, press kit and news.
- **Destinations**: `site.links.appLogin`, `appSignup`, `developerDocs`, `helpCenter` and `statusPage`. Until set, those pages show placeholders instead of dead links.
- **Forms**: set `site.forms.endpoint` to a POST endpoint. Until then, forms validate and show a "development placeholder: nothing was sent" message.
- **Partner logos**: integrations use neutral monogram tiles until logo use is approved.
- **Feature copy**: review every capability description against the shipped product.

### Finding unfinished copy

Content strings that are instructions to writers start with `TODO: ` (for example `"TODO: Describe your data sourcing…"`).
They render with a visible **Content needed** badge. Search the repo for `TODO: ` to list every string still to write.
Currently 26 pages show at least one.

## Quality checks

With a production build running (`npm run build && npm run start`):

```bash
npm run qa:crawl      # every page: status, broken links and anchors, one h1, unique titles/descriptions/canonicals,
                      # heading order, duplicate ids, banned content ("Resources", raw TODO text)
npm run qa:interact   # Chrome: mega-menus (mouse + keyboard), mobile menu, cookie consent, homepage tabs,
                      # billing toggle, integration search, form validation, and a 375px overflow sweep of every page
```

`qa:interact` needs Google Chrome; set `CHROME_PATH` if it is not in the default Windows location. Screenshots go to `qa-output/`.

## Pages added beyond the sitemap

Section 6 of the handoff sitemap omits some items that the section 3 mega-menus list. They were added so every menu link resolves, and they are
tagged `origin: "navigation"` in the registry. See the internal inventory at `/internal/inventory/` (noindex, unlinked).
To hide any page, set its status to `"planned"`: it disappears from menus, the footer, sitemaps and internal links automatically.

## Conditional pages

| Flag (`site.flags`) | Effect |
| --- | --- |
| `statusPage` | `/status/` and its footer link |
| `gdprPage` | `/trust/gdpr/` and its footer link |
| `chatWidget` | Floating chat/support widget |

## Out of scope (this phase)

Resources: no blog, guides, templates, academy, webinars, glossary or free tools.
