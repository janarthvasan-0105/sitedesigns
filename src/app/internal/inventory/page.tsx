import type { Metadata } from "next";
import Link from "next/link";
import { allEntries, type PageEntry } from "@/content/registry";
import { cn } from "@/lib/cn";
import { PageHero } from "@/components/sections/PageHero";
import { Section, SectionHeading } from "@/components/ui/Section";

/**
 * Internal planned-page inventory (handoff rule 10). Not in the registry,
 * never linked, excluded from sitemap.xml, disallowed in robots.txt and noindex.
 */
export const metadata: Metadata = {
  title: "Page inventory (internal)",
  robots: { index: false, follow: false },
};

function countBy(entries: readonly PageEntry[], predicate: (entry: PageEntry) => boolean) {
  return entries.filter(predicate).length;
}

function Badge({ tone, children }: { tone: "live" | "planned" | "navigation" | "neutral"; children: string }) {
  const tones = {
    live: "bg-tint-mint text-tint-mint-fg",
    planned: "bg-tint-orange text-tint-orange-fg ring-1 ring-brand-300",
    navigation: "bg-tint-violet text-tint-violet-fg ring-1 ring-tint-violet-fg/30",
    neutral: "bg-sand text-ink-2",
  } as const;
  return (
    <span className={cn("inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-semibold whitespace-nowrap", tones[tone])}>
      {children}
    </span>
  );
}

export default function InventoryPage() {
  const entries = allEntries;
  const live = countBy(entries, (e) => e.status === "live");
  const planned = countBy(entries, (e) => e.status === "planned");
  const navigation = countBy(entries, (e) => e.origin === "navigation");
  const sections = [...new Set(entries.map((e) => e.section))];

  const summary = [
    { label: "Total pages", value: entries.length, note: "Every URL in the page registry" },
    { label: "Live", value: live, note: "Routed and listed in both sitemaps" },
    { label: "Planned", value: planned, note: "Never linked; returns 404" },
    { label: "Origin: navigation", value: navigation, note: "From the mega-menus, not the sitemap" },
  ];

  return (
    <>
      <PageHero
        path="/internal/inventory/"
        eyebrow="Internal"
        title="Page inventory"
        lead="Every URL in the page registry, including planned pages that are never linked. This page is not linked anywhere, is left out of both sitemaps and is excluded from search engines."
      />

      {/* Summary and definitions */}
      <Section tone="white" labelledBy="summary-heading">
        <SectionHeading id="summary-heading" title="Summary" />
        <dl className="mt-8 grid grid-cols-2 gap-4 lg:grid-cols-4">
          {summary.map((item) => (
            <div key={item.label} className="rounded-[var(--radius-card)] border border-line bg-paper p-5 md:p-6">
              <dt className="text-sm font-semibold text-ink-2">{item.label}</dt>
              <dd className="mt-2">
                <span className="block font-display text-4xl font-semibold tracking-tight">{item.value}</span>
                <span className="mt-1 block text-sm text-muted">{item.note}</span>
              </dd>
            </div>
          ))}
        </dl>

        <div className="mt-8 grid gap-4 md:grid-cols-2">
          <div className="rounded-[var(--radius-card)] border border-line p-6">
            <h3 className="text-lg font-semibold">Origin</h3>
            <p className="mt-2 text-[15px] leading-relaxed text-muted">
              <Badge tone="neutral">sitemap</Badge> pages are listed in section 6 of the handoff sitemap.{" "}
              <Badge tone="navigation">navigation</Badge> pages are listed in a header mega-menu (section 3) but missing from the
              sitemap. They were added so every menu link resolves, and need review before launch.
            </p>
          </div>
          <div className="rounded-[var(--radius-card)] border border-line p-6">
            <h3 className="text-lg font-semibold">Status</h3>
            <p className="mt-2 text-[15px] leading-relaxed text-muted">
              <Badge tone="live">live</Badge> pages are routed, may be linked anywhere on the site and are listed in both sitemaps.{" "}
              <Badge tone="planned">planned</Badge> pages are not published: they are never linked, are left out of the sitemaps
              and their URLs return a 404. Publish one by setting its status (or feature flag) once content and proof points exist.
            </p>
          </div>
        </div>

        {/* By section */}
        <div className="relative mt-8 overflow-x-auto rounded-[var(--radius-card)] border border-line" role="region" aria-labelledby="by-section-caption" tabIndex={0}>
          <table className="w-full min-w-[560px] text-left text-sm">
            <caption id="by-section-caption" className="border-b border-line bg-paper px-5 py-3 text-left font-semibold">
              Pages by section
            </caption>
            <thead className="text-muted">
              <tr className="border-b border-line">
                <th scope="col" className="px-5 py-3 font-semibold">Section</th>
                <th scope="col" className="px-5 py-3 text-right font-semibold">Total</th>
                <th scope="col" className="px-5 py-3 text-right font-semibold">Live</th>
                <th scope="col" className="px-5 py-3 text-right font-semibold">Planned</th>
                <th scope="col" className="px-5 py-3 text-right font-semibold">Navigation</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-line">
              {sections.map((section) => {
                const inSection = entries.filter((e) => e.section === section);
                return (
                  <tr key={section}>
                    <th scope="row" className="px-5 py-2.5 font-medium">{section}</th>
                    <td className="px-5 py-2.5 text-right tabular-nums">{inSection.length}</td>
                    <td className="px-5 py-2.5 text-right tabular-nums">{countBy(inSection, (e) => e.status === "live")}</td>
                    <td className="px-5 py-2.5 text-right tabular-nums">{countBy(inSection, (e) => e.status === "planned")}</td>
                    <td className="px-5 py-2.5 text-right tabular-nums">{countBy(inSection, (e) => e.origin === "navigation")}</td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </Section>

      {/* Full inventory */}
      <Section tone="sand" labelledBy="inventory-heading">
        <SectionHeading
          id="inventory-heading"
          title="All pages"
          description="In registry order. Live paths link to the page; planned paths are plain text because they are not published."
        />
        <div
          className="relative mt-8 overflow-x-auto rounded-[var(--radius-card)] border border-line bg-white shadow-card"
          role="region"
          aria-labelledby="inventory-caption"
          tabIndex={0}
        >
          <table className="w-full min-w-[960px] text-left text-sm">
            <caption id="inventory-caption" className="sr-only">
              All {entries.length} registry entries with template, section, origin and status
            </caption>
            <thead className="bg-paper text-muted">
              <tr className="border-b border-line">
                <th scope="col" className="px-4 py-3 font-semibold">Path</th>
                <th scope="col" className="px-4 py-3 font-semibold">Name</th>
                <th scope="col" className="px-4 py-3 font-semibold">Template</th>
                <th scope="col" className="px-4 py-3 font-semibold">Section</th>
                <th scope="col" className="px-4 py-3 font-semibold">Origin</th>
                <th scope="col" className="px-4 py-3 font-semibold">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-line">
              {entries.map((entry) => {
                const isPlanned = entry.status === "planned";
                return (
                  <tr key={entry.path} className={cn(isPlanned ? "bg-brand-50" : entry.origin === "navigation" && "bg-tint-violet/40")}>
                    <th scope="row" className="px-4 py-2.5 font-mono text-[13px] font-normal">
                      {isPlanned ? (
                        <span className="text-muted">{entry.path}</span>
                      ) : (
                        <Link href={entry.path} className="text-ink underline decoration-line-strong underline-offset-2 hover:decoration-ink">
                          {entry.path}
                        </Link>
                      )}
                    </th>
                    <td className="px-4 py-2.5">{entry.name}</td>
                    <td className="px-4 py-2.5 font-mono text-[13px] text-ink-2">{entry.template}</td>
                    <td className="px-4 py-2.5 text-ink-2">{entry.section}</td>
                    <td className="px-4 py-2.5">
                      <Badge tone={entry.origin === "navigation" ? "navigation" : "neutral"}>{entry.origin}</Badge>
                    </td>
                    <td className="px-4 py-2.5">
                      <Badge tone={isPlanned ? "planned" : "live"}>{entry.status}</Badge>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </Section>
    </>
  );
}
