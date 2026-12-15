# Marketing site: architecture and conventions

The source of truth for structure is `docs/marketing_website_navigation_handoff.md` (the handoff spec).
This file explains how the codebase implements it, and the rules every page must follow.

## Stack

- Next.js 16.5 (App Router, Turbopack) with **Cache Components** and **Partial Prefetching** enabled.
  This version differs from older Next.js. Check `node_modules/next/dist/docs/` before using an API you are unsure of.
- React 19, TypeScript, Tailwind CSS v4 (tokens in `src/app/globals.css`), `lucide-react` icons.
- `trailingSlash: true`: every internal URL ends with `/` (e.g. `/pricing/`).

## Directory map

```
src/
  app/                      Routes. Thin files: resolve data, export metadata, render a template.
  components/
    layout/                 Header (+ mega-menus, mobile nav), Footer, AnnouncementBar, CookieConsent, ChatWidget, Logo
    ui/                     Design-system primitives: Button/ButtonLink/ArrowLink, Section/SectionHeading/Eyebrow,
                            Cards (Card, FeatureCard, SolutionCard, LinkRow), Icon/TintIcon, IntegrationTile,
                            Breadcrumbs, FAQList, Steps/CheckList, ProductFrame, IndexPanel, Copy,
                            Placeholder components
    sections/               Reusable page sections: PageHero, FinalCTA, FeatureSplit (text + visual row),
                            IntegrationsStrip, LinkCardsSection
    blocks/BlockRenderer    Renders `Block[]` content (company, trust, developer pages); exports blockHeadingId,
                            blockRenders and blockTones for templates that link to or sit beside blocks
    forms/LeadForm          Contact/demo form (variants: demo, sales, contact, support, partner, press)
    templates/              One component per page template (A–H and variants)
    home/ pricing/ integrations/ auth/   Template-specific pieces
  content/                  All copy and structure as typed data
    site.ts                 Brand name ("Brandname" placeholder), URLs, feature flags, announcement
    registry.ts             PAGE REGISTRY: every URL with title, description, template, parent, status
    navigation.ts           Header mega-menus and footer columns, derived from content + registry
    platform.ts solutions.ts integrations.ts company.ts trust.ts legal.ts pricing.ts
    home.ts sales.ts support.ts types.ts
  lib/                      cn(), icons map, metadata helper, draft marker, useStoredValue (localStorage hook)
```

## The page registry (`src/content/registry.ts`)

- Every marketing URL has exactly one `PageEntry`: `path`, `name`, `title`, `description`, `template`, `section`, `parent`, `origin`, `status`.
- `status: "planned"` pages are never linked anywhere (handoff rule 10). Always filter dynamic links with `isLive(path)`.
- `origin: "navigation"` marks pages that the mega-menu spec lists but section 6 of the sitemap omits.
- Helpers: `getEntry`, `requireEntry`, `isLive`, `liveEntries`, `allEntries`, `paramsUnder(prefix, templates)`, `pathFromSegments`, `breadcrumbTrail`.
- Breadcrumbs (`<Breadcrumbs path>` and `PageHero path`) walk the `parent` chain.

## Writing a route

```tsx
// Static route
import { pageMetadata } from "@/lib/metadata";
export const metadata = pageMetadata("/pricing/");
export default function Page() { return <PricingTemplate />; }

// Dynamic route
export function generateStaticParams() {
  return paramsUnder("/company/", ["company"]).map((segments) => ({ slug: segments[0] }));
}
export async function generateMetadata({ params }: PageProps<"/company/[slug]">) {
  const { slug } = await params;
  const path = `/company/${slug}/`;
  return getEntry(path) ? pageMetadata(path) : {};
}
export default async function Page({ params }: PageProps<"/company/[slug]">) {
  const { slug } = await params;
  const page = findCompanyPage(slug);
  if (!page || !isLive(page.path)) notFound();
  return <CompanyTemplate page={page} />;
}
```

See `src/app/platform/[...slug]/page.tsx` for the reference implementation.

### Next.js 16 + Cache Components rules

- `params` / `searchParams` are Promises. `PageProps<"/route">` and `LayoutProps<"/route">` are global types (generate with `npx next typegen`).
- Do **not** export `dynamic`, `dynamicParams`, `revalidate` or `runtime` route-segment config.
- Do **not** call `Date.now()`, `new Date()` or `Math.random()` while rendering a Server Component. Use a `"use cache"` function (see `Footer.tsx`) or do it in a client event handler.
- Client hooks `useSearchParams()` (always) and `usePathname()`/`useParams()` (for params not in `generateStaticParams`) must sit inside a `<Suspense>` boundary.
- Keep content data out of client bundles: server components import content and pass plain props to `"use client"` components.
- ESLint (React Compiler rules) rejects calling `setState` synchronously inside `useEffect`. Use event handlers, `useSyncExternalStore` (`useStoredValue`), or derive state.

## Page rules (from the handoff)

1. **One design system.** Compose pages from `components/ui`, `components/sections` and existing templates. Use tokens (`bg-canvas`, `bg-sand`, `bg-ink`, `text-ink-2`, `text-muted`, `border-line`, `brand-*`, `tint-*`, `text-danger`), never ad-hoc hex colours. See "Visual design" below.
2. **Exactly one `<h1>` per page**, normally rendered by `PageHero`. Sections use `<h2>` (via `SectionHeading`) and `aria-labelledby`.
3. **Unique title, description and canonical** come from the registry through `pageMetadata(path)`.
4. **No invented claims.** No prices, plan names, entitlements, metrics, coverage numbers, customer names or logos, testimonials, certifications or legal text. Use `Placeholder`, `PlaceholderBadge`, `StatPlaceholders`, `LogoCloudPlaceholder`, `TestimonialPlaceholder` instead.
   **Draft copy:** a content string that is an instruction to writers (not publishable copy) starts with `TODO: `. FAQ answers, card descriptions, steps, checklists, section descriptions, hero leads and prose render it with a "Content needed" badge (`components/ui/Copy.tsx`). Search the repo for `TODO: ` to find every string still to write. When rendering content strings in a new component, wrap them in `<Copy>`.
5. **No dead links.** Link only to live registry paths (`isLive`) or to anchors on them. External destinations that do not exist yet (`site.links.*` set to `null`) render as clearly marked placeholders, never as `href="#"`.
6. **Functional CTAs.** Get Started → `/signup/`, Log in → `/login/`, Book a demo → `/book-demo/`, Contact sales → `/contact-sales/`. Forms use `LeadForm` with `endpoint={site.forms.endpoint}`.
7. **Accessible.** Semantic HTML, labelled controls, visible focus (global `:focus-visible` style), keyboard support, decorative icons `aria-hidden`.
8. **Responsive.** Mobile-first. Test mentally at 375px, 768px and 1280px. Tables must work on mobile.
9. **No Resources.** No blog, guides, academy, webinars, glossary, templates or free-tools links.
10. **Brand.** Always use `site.name`, never a hard-coded brand. The site follows Apollo.io's information architecture and visual style (layout, colour mood, type pairing), but the name, logo, copy, illustrations and claims are original. Never copy Apollo's logo, wordmark, customer logos, screenshots or metrics.

## Visual design

- **Canvas and panel.** `html`/`body` are the warm grey `canvas`. `<main class="page-panel">` is an inset white panel with rounded corners; every direct child gets a white background unless it sets its own (`bg-sand`, etc.). The header and footer sit on the canvas.
- **Width.** `container-page` is fluid: content runs nearly edge to edge with a gutter of `max(2.5rem, 3.75vw)` from 1024px (78px from the screen edge at 1440, 96px at 1920), capped at 2000px. Keep reading measures in check with `max-w-*` on text blocks, not on the container.
- **Footer.** Deliberately large, like a section of its own: a ~300px brand mark, four link columns per row on a 34px row rhythm (14px text, 16px from 1920), and gutters of `56px + 3.33vw` from the canvas edge.
- **Hero film.** `components/home/HeroFilm.tsx` is the homepage's looping product animation (HTML/CSS, not a video file): six timed scenes, a visible pause button, paused for reduced-motion users and while off screen. Scene timings live in its `DURATION` map; keyframes are the `film-*` rules in `globals.css`. It is illustrative: no real people, customers, logos or metrics.
- **Closing panel.** `<FinalCTA />` renders `section.final-cta`, a separate yellow mesh panel (`bg-mesh`) below the white panel. It must be the **last element a template returns**, or the panel's bottom corners break.
- **Fonts.** Free Google Fonts matched to the reference site's commercial faces by measured x-height, cap height and text width (never self-host the reference site's font files): Newsreader at weight 400 for display (`font-display`; `h1`/`h2` by default), Hanken Grotesk for body and UI (`font-sans`), Space Mono for uppercase labels (`kicker`). `font-semibold` is mapped to weight 500.
- **Type scale.** Set copy with the `type-*` utilities in `globals.css`, never with ad hoc `text-*` sizes (those are only for miniature product mock-ups). Each role steps up at 768, 1024, 1440 (`3xl:`) and 1920px (`4xl:`). Sizes at 375 / 1440 / 1920:

  | Utility | Role | Size |
  |---|---|---|
  | `type-display-1` | Page H1 (`PageHero`, `HomeHero`) | 44 / 72 / 80 |
  | `type-display-2` | Closing CTA, statement headlines | 40 / 64 / 72 |
  | `type-display-3` | Homepage and FAQ section titles (`SectionHeading size="large"`) | 36 / 56 / 64 |
  | `type-display-4` | Inner-page section titles (`SectionHeading` default) | 32 / 48 / 56 |
  | `type-display-5` | Feature-row titles (`FeatureSplit`), plan prices | 28 / 40 / 48 |
  | `type-display-6` | Small serif titles (add-ons, legal sections) | 24 / 32 / 36 |
  | `type-stat` | Big numbers | 48 / 64 / 72 |
  | `type-title` | Card titles, FAQ questions, plan names | 20 / 24 / 28 |
  | `type-quote` | Quotes | 18 / 20 / 22 |
  | `type-intro` | Hero leads, large button text | 16 / 20 / 22 |
  | `type-body` | Paragraphs, nav, list items | 16 / 16 / 18 |
  | `type-small` | Buttons (sm), footer, captions, meta | 14 / 14 / 16 |
  | `type-xs` | Fine print | 12 / 12 / 14 |
  | `kicker` / `kicker kicker-sm` | Mono eyebrows / smaller labels | 12 / 14 / 16 · 10 / 12 / 14 |

  Text roles use a 1.3 line height (titles 1.2, display 1.0–1.15). `leading-*`, `tracking-*` and `font-*` classes still override a role, but never combine a `type-*` utility with a `text-[size]` class. Buttons: `sm` is 40px/14px, `md` 48px/16px, `lg` 48px/16px stepping to 56px/20px from 1024.
- **Colour.** Yellow `brand-500` is the primary button and accent; `ink` (#121212) is for text, dark buttons (`variant="dark"`) and dark panels; `sand`/`sand-2` are the soft neutral panels; `brand-600`/`brand-700` (muted violet) are small text accents, since yellow is not legible as text on white. Links are ink with an underline (`ArrowLink`). Error states use `danger`.
- **Shapes.** Buttons and inputs `rounded-lg` (8px); cards `rounded-[var(--radius-card)]`; panels `rounded-[var(--radius-panel)]`. Prefer hairlines (`border-line`) to drop shadows. Pills (`rounded-full`) only for toggles and tags.
- **Product visuals.** `ProductFrame` (and the integration and enterprise previews) sit on a `bg-sand-2` backdrop with a plain window bar and a `bg-spectrum` edge. They are illustrations, labelled with a placeholder badge until real screenshots exist.
- **Gradients.** `bg-mesh` (vivid, closing panel and accents) and `bg-spectrum` (thin accent bar); the hero film draws its own moving colour fields. Don't add glows, blur blobs or textures elsewhere.

## Section rhythm

Templates alternate `Section` tones (`white`, `sand`, `ink`) so neighbouring sections never share a background (`paper` renders white and is kept for compatibility). `ink` renders a rounded dark panel inside the white page.
The hero is white; the page always ends with `<FinalCTA />` (and then the global footer).
Exceptions: `/login/` and `/signup/` (a "Get Started" band would point at the page itself) and the unlinked `/internal/inventory/`.

When a hero `title` combines a name label and a headline, put `{" "}` between them so the heading text reads as two words.
