import Link from "next/link";
import { integrationCategories, integrations } from "@/content/integrations";
import { isLive } from "@/content/registry";
import type { Integration, IntegrationCategory } from "@/content/types";
import { ArrowLink, ButtonLink } from "@/components/ui/Button";
import { FeatureCard } from "@/components/ui/Cards";
import { TintIcon, tintAt } from "@/components/ui/Icon";
import { IntegrationCard } from "@/components/ui/IntegrationTile";
import { cn } from "@/lib/cn";
import type { SearchCard, SearchIndexItem } from "./IntegrationSearch";

export const ALL_INTEGRATIONS_PATH = "/integrations/all/";

/** "CRM Integrations" -> "CRM", for pills and card tags. */
export function shortCategoryName(category: IntegrationCategory) {
  return category.name.replace(/\s+Integrations$/, "");
}

/** Short name for use mid-sentence: "Data" -> "data", while acronyms such as "CRM" and "AI" keep their case. */
export function categoryInSentence(category: IntegrationCategory) {
  const short = shortCategoryName(category);
  return short === short.toUpperCase() ? short : short.toLowerCase();
}

export function liveCategories() {
  return integrationCategories.filter((c) => isLive(c.path));
}

/** A category's tint: its position among live categories, so it matches on every page. */
export function categoryTint(categoryId: string) {
  return tintAt(Math.max(0, liveCategories().findIndex((c) => c.id === categoryId)));
}

/** Every listing whose destination is live, including the developer entries (API, Webhooks, MCP). */
export function liveIntegrations() {
  return integrations.filter((i) => isLive(i.path));
}

export function integrationsInCategory(categoryId: string) {
  return liveIntegrations().filter((i) => i.categories.includes(categoryId));
}

export function categoryNamesFor(integration: Integration) {
  return integration.categories.flatMap((id) => {
    const category = integrationCategories.find((c) => c.id === id);
    return category ? [shortCategoryName(category)] : [];
  });
}

export const countLabel = (count: number) => `${count} ${count === 1 ? "integration" : "integrations"}`;

/** Plain search index passed to the client provider, which normalises case and accents. */
export function searchIndex(list: readonly Integration[]): SearchIndexItem[] {
  return list.map((integration) => {
    const categories = integration.categories.flatMap((id) => {
      const category = integrationCategories.find((c) => c.id === id);
      return category ? [category.name] : [];
    });
    const words = [integration.name, integration.slug, integration.tagline, ...categories];
    if (integration.kind === "developer") words.push("developer build custom");
    return { key: integration.slug, keywords: words.join(" ") };
  });
}

/** Cards rendered on the server and handed to the client results grid. */
export function searchCards(list: readonly Integration[]): SearchCard[] {
  return list.map((integration) => ({
    key: integration.slug,
    node: <IntegrationCard integration={integration} categoryNames={categoryNamesFor(integration)} />,
  }));
}

/** Server-rendered links shown in the search empty state (live pages only). */
export function SearchEmptyLinks({ showAll }: { showAll?: boolean }) {
  const links = [
    ...(showAll ? [{ label: "Browse all integrations", href: ALL_INTEGRATIONS_PATH }] : []),
    { label: "Build with the API", href: "/developers/api/" },
    { label: "Use webhooks", href: "/developers/webhooks/" },
    { label: "Contact sales", href: "/contact-sales/" },
  ].filter((link) => isLive(link.href));
  return (
    <>
      {links.map((link) => (
        <ArrowLink key={link.href} href={link.href}>
          {link.label}
        </ArrowLink>
      ))}
    </>
  );
}

/**
 * Category filter pills: "All" plus every live category. The current page's
 * pill is marked aria-current="page". On small screens the row scrolls sideways.
 */
export function IntegrationCategoryPills({ activePath, className }: { activePath?: string; className?: string }) {
  const pills = [
    { label: "All", href: ALL_INTEGRATIONS_PATH, count: liveIntegrations().length },
    ...liveCategories().map((c) => ({ label: shortCategoryName(c), href: c.path, count: integrationsInCategory(c.id).length })),
  ].filter((pill) => isLive(pill.href));

  return (
    <nav aria-labelledby="category-filters-label" className={className}>
      <p id="category-filters-label" className="mb-1 type-small font-semibold text-ink-2">
        Filter by category
      </p>
      <ul className="relative -mx-5 flex gap-2 overflow-x-auto px-5 py-1.5 [scrollbar-width:none] md:mx-0 md:flex-wrap md:overflow-visible md:px-0 [&::-webkit-scrollbar]:hidden">
        {pills.map((pill) => {
          const active = pill.href === activePath;
          return (
            <li key={pill.href} className="shrink-0">
              <Link
                href={pill.href}
                aria-current={active ? "page" : undefined}
                className={cn(
                  "inline-flex h-10 items-center gap-2 rounded-full pr-2 pl-4 type-small font-semibold whitespace-nowrap transition-[background-color,box-shadow,color]",
                  active ? "bg-ink text-white" : "bg-white text-ink-2 ring-1 ring-line-strong hover:text-ink hover:ring-ink",
                )}
              >
                {pill.label}
                <span
                  aria-hidden="true"
                  className={cn(
                    "inline-flex min-w-6 items-center justify-center rounded-full px-1.5 py-0.5 type-xs tabular-nums",
                    active ? "bg-white/15 text-white" : "bg-sand text-muted",
                  )}
                >
                  {pill.count}
                </span>
                <span className="sr-only">({countLabel(pill.count)})</span>
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}

/**
 * Card grid of live categories, each linking to its filtered directory page.
 * `exclude` drops the current category; `showAll` adds an "All integrations" card.
 */
export function CategoryCards({ exclude, showAll, className }: { exclude?: string; showAll?: boolean; className?: string }) {
  return (
    <div className={cn("grid gap-4 sm:grid-cols-2 lg:grid-cols-4", className)}>
      {liveCategories().map((category, index) =>
        category.id === exclude ? null : (
          <FeatureCard
            key={category.id}
            icon={category.icon}
            tint={tintAt(index)}
            meta={countLabel(integrationsInCategory(category.id).length)}
            title={category.name}
            description={category.description}
            href={category.path}
          />
        ),
      )}
      {showAll && isLive(ALL_INTEGRATIONS_PATH) && (
        <FeatureCard
          icon="plug"
          tint="sand"
          meta={countLabel(liveIntegrations().length)}
          title="All integrations"
          description="Every integration in one searchable directory."
          href={ALL_INTEGRATIONS_PATH}
        />
      )}
    </div>
  );
}

/** "Need something else?" block shown under small category grids. */
export function NeedSomethingElse({ className }: { className?: string }) {
  const api = isLive("/developers/api/");
  const webhooks = isLive("/developers/webhooks/");
  const sales = isLive("/contact-sales/");
  return (
    <aside
      aria-labelledby="need-something-else-heading"
      className={cn(
        "grid gap-8 rounded-[var(--radius-panel)] border border-line bg-paper p-7 md:p-10 lg:grid-cols-[1fr_auto] lg:items-center",
        className,
      )}
    >
      <div className="flex flex-col gap-5 sm:flex-row sm:items-start">
        <TintIcon name="code" tint="sand" size="lg" />
        <div>
          <h3 id="need-something-else-heading" className="type-display-6">
            Need something else?
          </h3>
          <p className="mt-2 max-w-xl leading-relaxed text-muted">
            Build the connection yourself with the API and webhooks, or contact sales to talk through the tools your team relies on.
          </p>
        </div>
      </div>
      <div className="flex flex-wrap gap-3">
        {api && (
          <ButtonLink href="/developers/api/" variant="secondary">
            Explore the API
          </ButtonLink>
        )}
        {webhooks && (
          <ButtonLink href="/developers/webhooks/" variant="secondary">
            Webhooks
          </ButtonLink>
        )}
        {sales && (
          <ButtonLink href="/contact-sales/" arrow>
            Contact sales
          </ButtonLink>
        )}
      </div>
    </aside>
  );
}
