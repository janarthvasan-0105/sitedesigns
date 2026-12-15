import { PlaceholderBadge } from "@/components/ui/Placeholder";
import { cn } from "@/lib/cn";

/**
 * Illustrative usage summary for dark sections. Shapes only, no numbers or
 * limits: replace with a real product screenshot once usage terms are approved.
 */
export function UsageMock({ className }: { className?: string }) {
  const rows = [
    { dot: "bg-brand-500", w: "58%" },
    { dot: "bg-brand-300", w: "42%" },
    { dot: "bg-white/50", w: "30%" },
  ];
  return (
    <figure className={cn("relative", className)}>
      <div
        role="img"
        aria-label="Usage summary preview (illustrative placeholder)"
        className="rounded-[var(--radius-panel)] bg-ink-soft p-6 ring-1 ring-white/10 md:p-7"
      >
        <div aria-hidden="true">
          <div className="flex items-center justify-between gap-4">
            <span className="text-[11px] font-semibold tracking-wide text-white/60 uppercase">Usage this period</span>
            <span className="flex gap-1.5">
              <span className="rounded-full bg-white px-2 py-0.5 text-[11px] font-semibold text-ink">Workspace</span>
              <span className="rounded-full bg-white/10 px-2 py-0.5 text-[11px] font-semibold text-white/70">By user</span>
            </span>
          </div>
          <div className="mt-5 flex h-3 overflow-hidden rounded-full bg-white/10">
            <span className="h-full w-[36%] bg-brand-500" />
            <span className="h-full w-[18%] bg-brand-300" />
            <span className="h-full w-[10%] bg-white/50" />
          </div>
          <ul className="mt-6 space-y-4">
            {rows.map((row) => (
              <li key={row.w} className="flex items-center gap-3">
                <span className={cn("size-2.5 shrink-0 rounded-full", row.dot)} />
                <span className="block h-2.5 rounded-full bg-white/20" style={{ width: row.w }} />
                <span className="ml-auto block h-2.5 w-12 rounded-full bg-white/10" />
              </li>
            ))}
          </ul>
          <div className="mt-6 flex items-center justify-between rounded-2xl bg-white/[0.04] px-4 py-3 ring-1 ring-white/10">
            <span className="block h-2.5 w-1/3 rounded-full bg-white/20" />
            <span className="rounded-full bg-brand-500 px-3 py-1 text-[11px] font-semibold text-ink">View usage</span>
          </div>
        </div>
      </div>
      <figcaption className="mt-3">
        <PlaceholderBadge dark>Illustrative only</PlaceholderBadge>
      </figcaption>
    </figure>
  );
}
