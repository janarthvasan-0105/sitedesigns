import { Check, Database, Link2, Zap } from "lucide-react";
import { site } from "@/content/site";
import type { Integration } from "@/content/types";
import { LogoMark } from "@/components/layout/Logo";
import { IntegrationLogo } from "@/components/ui/IntegrationTile";
import { PlaceholderBadge } from "@/components/ui/Placeholder";
import { cn } from "@/lib/cn";
import { isDraft } from "@/lib/draft";

/** Cell centres of a 3x3 grid in a 300x300 viewBox, skipping the middle cell. */
const RING = [
  [50, 50],
  [150, 50],
  [250, 50],
  [50, 150],
  [250, 150],
  [50, 250],
  [150, 250],
  [250, 250],
] as const;

/**
 * Hub illustration: the brand mark in the centre, connected to up to eight
 * integrations. Partner marks are neutral monograms, never real logos.
 */
export function HubVisual({ items, className }: { items: readonly Integration[]; className?: string }) {
  const ring = items.slice(0, RING.length);
  const names = ring.map((i) => i.name).join(", ");
  return (
    <figure className={cn("relative mx-auto w-full max-w-[480px]", className)}>
      <div role="img" aria-label={`Illustration: ${site.name} connected to ${names}`} className="relative aspect-square w-full">
        <svg aria-hidden="true" viewBox="0 0 300 300" className="absolute inset-0 size-full text-line-strong">
          <circle cx="150" cy="150" r="62" fill="none" stroke="currentColor" strokeDasharray="2 6" />
          <circle cx="150" cy="150" r="118" fill="none" stroke="currentColor" strokeOpacity="0.6" strokeDasharray="2 6" />
          {ring.map((integration, index) => {
            const [x, y] = RING[index];
            return (
              <line
                key={integration.slug}
                x1="150"
                y1="150"
                x2={x}
                y2={y}
                stroke="currentColor"
                strokeWidth="1.5"
                strokeDasharray="5 5"
              />
            );
          })}
        </svg>
        <div aria-hidden="true" className="absolute inset-0 grid grid-cols-3 grid-rows-3">
          {Array.from({ length: 9 }, (_, cell) => {
            if (cell === 4) {
              return (
                <div key="brand" className="relative flex items-center justify-center">
                  <span className="relative flex size-[68%] items-center justify-center rounded-[28%] bg-white shadow-pop ring-1 ring-line">
                    <LogoMark className="size-[52%]" />
                  </span>
                </div>
              );
            }
            const integration = ring[cell < 4 ? cell : cell - 1];
            if (!integration) return <div key={`empty-${cell}`} />;
            return (
              <div key={integration.slug} className="flex items-center justify-center">
                <span className="flex size-[64%] flex-col items-center justify-center gap-2 rounded-[22%] bg-white shadow-card ring-1 ring-line">
                  <IntegrationLogo monogram={integration.monogram} tint={integration.tint} className="max-sm:size-9 max-sm:text-xs" />
                  <span className="hidden max-w-[90%] truncate text-[11px] font-semibold text-ink-2 sm:block">{integration.name}</span>
                </span>
              </div>
            );
          })}
        </div>
      </div>
      <figcaption className="mt-4 flex justify-center">
        <PlaceholderBadge>Monogram placeholders: approved partner logos only</PlaceholderBadge>
      </figcaption>
    </figure>
  );
}

/** Brand mark, connector glyph and partner monogram, shown above the H1 of an integration page. */
export function ConnectionLockup({ integration }: { integration: Integration }) {
  return (
    <div role="img" aria-label={`${site.name} and ${integration.name}`} className="inline-flex items-center gap-2 sm:gap-3">
      <span className="flex size-16 items-center justify-center rounded-2xl bg-white shadow-card ring-1 ring-line">
        <LogoMark className="size-10" />
      </span>
      <span aria-hidden="true" className="flex items-center">
        <span className="h-px w-4 border-t-2 border-dashed border-line-strong sm:w-6" />
        <span className="flex size-9 items-center justify-center rounded-full bg-ink text-white shadow-card">
          <Link2 className="size-4" />
        </span>
        <span className="h-px w-4 border-t-2 border-dashed border-line-strong sm:w-6" />
      </span>
      <span className="flex size-16 items-center justify-center rounded-2xl bg-white shadow-card ring-1 ring-line">
        <IntegrationLogo monogram={integration.monogram} tint={integration.tint} />
      </span>
    </div>
  );
}

/**
 * Illustrative integration settings panel built from the page's own synced
 * data and actions. Decorative: the same information is listed in the page body.
 */
export function ConnectionPreview({ integration }: { integration: Integration }) {
  const detail = integration.detail;
  if (!detail) return null;
  // Draft ("TODO: ") items are writer notes, not UI labels: leave them out of the mock.
  const rows = detail.syncedData.filter((item) => !isDraft(item)).slice(0, 5);
  const actions = detail.actions.filter((item) => !isDraft(item)).slice(0, 3);

  return (
    <figure className="relative rounded-[var(--radius-panel)] bg-sand-2 p-3 sm:p-8 lg:p-10">
      <div
        role="img"
        aria-label={`Illustrative preview of ${integration.name} integration settings (placeholder)`}
        className="overflow-hidden rounded-xl bg-white shadow-frame"
      >
        <div aria-hidden="true">
          {/* Window chrome */}
          <div className="flex items-center gap-1.5 bg-[#e4e3dc] px-4 py-3">
            <span className="size-2.5 rounded-full bg-[#c7c6be]" />
            <span className="size-2.5 rounded-full bg-[#c7c6be]" />
            <span className="size-2.5 rounded-full bg-[#c7c6be]" />
          </div>

          <div className="p-5 md:p-7">
            {/* Header */}
            <div className="flex items-center gap-3">
              <LogoMark className="size-9" />
              <span className="flex flex-1 items-center gap-1.5">
                <span className="h-px flex-1 border-t-2 border-dashed border-line-strong" />
                <Link2 className="size-4 text-muted" />
                <span className="h-px flex-1 border-t-2 border-dashed border-line-strong" />
              </span>
              <IntegrationLogo monogram={integration.monogram} tint={integration.tint} size="sm" className="size-9" />
            </div>
            <p className="mt-4 font-display text-xl">{integration.name} settings</p>

            {/* Synced data */}
            <p className="mt-5 font-mono text-[11px] tracking-wide text-muted uppercase">Synced data</p>
            <ul className="mt-2.5 divide-y divide-line overflow-hidden rounded-xl border border-line">
              {rows.map((row) => (
                <li key={row} className="flex items-center gap-3 px-3.5 py-2.5">
                  <span className="flex size-7 shrink-0 items-center justify-center rounded-lg bg-sand text-ink-2">
                    <Database className="size-3.5" />
                  </span>
                  <span className="flex-1 truncate text-sm font-medium text-ink-2">{row}</span>
                  <span className="flex h-5 w-9 shrink-0 items-center justify-end rounded-full bg-ink p-0.5">
                    <span className="size-4 rounded-full bg-white shadow-card" />
                  </span>
                </li>
              ))}
            </ul>

            {/* Actions */}
            <p className="mt-5 font-mono text-[11px] tracking-wide text-muted uppercase">Actions</p>
            <div className="mt-2.5 flex flex-wrap gap-2">
              {actions.map((action) => (
                <span key={action} className="inline-flex items-center gap-1.5 rounded-md bg-brand-100 px-2.5 py-1.5 text-xs font-medium text-ink">
                  <Check className="size-3" strokeWidth={3} />
                  {action}
                </span>
              ))}
            </div>

            <div className="mt-6 flex items-center justify-between gap-3 border-t border-line pt-5">
              <span className="flex items-center gap-2 text-xs text-muted">
                <Zap className="size-3.5 text-brand-600" />
                <span className="h-2.5 w-24 rounded-full bg-sand-2" />
              </span>
              <span className="rounded-md bg-ink px-4 py-2 text-xs font-medium text-white">Save settings</span>
            </div>
          </div>
          <div className="bg-spectrum h-1.5" />
        </div>
      </div>
      <figcaption className="absolute right-4 -bottom-3">
        <span className="rounded-full bg-white px-1 py-0.5 shadow-card">
          <PlaceholderBadge>Illustrative preview</PlaceholderBadge>
        </span>
      </figcaption>
    </figure>
  );
}
