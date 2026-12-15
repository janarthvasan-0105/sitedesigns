import { Check, Minus, MoveHorizontal } from "lucide-react";
import type { ComparisonValue } from "@/content/pricing";
import { cn } from "@/lib/cn";

type ComparisonGroup = {
  group: string;
  rows: readonly { label: string; values: readonly ComparisonValue[] }[];
};

/** One comparison cell. Icons are decorative; screen readers hear the sr-only text. */
export function ComparisonCell({ value }: { value: ComparisonValue }) {
  if (value === true) {
    return (
      <>
        <Check aria-hidden="true" className="mx-auto size-5 text-ink" strokeWidth={1.75} />
        <span className="sr-only">Included</span>
      </>
    );
  }
  if (value === false) {
    return (
      <>
        <Minus aria-hidden="true" className="mx-auto size-5 text-line-strong" strokeWidth={2.5} />
        <span className="sr-only">Not included</span>
      </>
    );
  }
  if (value === null) {
    return (
      <>
        <span
          aria-hidden="true"
          className="inline-flex rounded-md border border-dashed border-line-strong px-1.5 py-0.5 font-mono text-[10.5px] tracking-wide text-muted"
        >
          TBC
        </span>
        <span className="sr-only">To be confirmed</span>
      </>
    );
  }
  return <span className="type-small font-medium text-ink-2">{value}</span>;
}

/**
 * Feature comparison table (handoff section 4, item 5).
 *
 * A real <table> with a caption, column headers for plans, row headers for
 * features and a header row per group. On narrow screens it scrolls
 * horizontally inside a focusable region, with the feature column pinned.
 */
export function ComparisonTable({
  plans,
  groups,
  caption,
}: {
  plans: readonly { id: string; name: string; highlighted: boolean }[];
  groups: readonly ComparisonGroup[];
  caption: string;
}) {
  const stickyCell = "sticky left-0 border-r border-line";

  return (
    <div>
      <p className="mb-3 flex items-center gap-2 type-small text-muted lg:hidden">
        <MoveHorizontal aria-hidden="true" className="size-4" />
        Scroll sideways to compare every plan.
      </p>

      <div
        role="region"
        aria-label="Plan comparison table (scrolls horizontally)"
        tabIndex={0}
        className="relative overflow-x-auto rounded-[var(--radius-panel)] border border-line bg-white"
      >
        <table className="w-full min-w-[46rem] border-separate border-spacing-0 text-left type-body [&_tbody:last-child_tr:last-child>*]:border-b-0">
          <caption className="sr-only">{caption}</caption>
          <thead>
            <tr>
              <th
                scope="col"
                className={cn(
                  stickyCell,
                  "z-20 w-40 border-b bg-white px-4 py-5 align-bottom kicker kicker-sm sm:w-56 md:w-72 md:px-6",
                )}
              >
                Features
              </th>
              {plans.map((plan) => (
                <th
                  key={plan.id}
                  scope="col"
                  className={cn(
                    "border-b border-line px-3 py-5 text-center align-bottom type-title font-normal",
                    plan.highlighted ? "bg-brand-50 shadow-[inset_0_3px_0_var(--color-brand-400)]" : "bg-white",
                  )}
                >
                  {plan.name}
                </th>
              ))}
            </tr>
          </thead>

          {groups.map((group) => (
            <tbody key={group.group}>
              <tr>
                <th scope="rowgroup" colSpan={plans.length + 1} className="border-b border-line bg-paper p-0 text-left">
                  <span className="sticky left-0 inline-block px-4 py-3 kicker kicker-sm text-ink-2 md:px-6">
                    {group.group}
                  </span>
                </th>
              </tr>
              {group.rows.map((row) => (
                <tr key={row.label}>
                  <th
                    scope="row"
                    className={cn(stickyCell, "z-10 border-b bg-white px-4 py-3.5 align-middle font-medium text-ink-2 md:px-6")}
                  >
                    {row.label}
                  </th>
                  {plans.map((plan, index) => (
                    <td
                      key={plan.id}
                      className={cn("border-b border-line px-3 py-3.5 text-center align-middle", plan.highlighted && "bg-brand-50/60")}
                    >
                      <ComparisonCell value={row.values[index] ?? null} />
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          ))}
        </table>
      </div>

      <ul aria-label="Table key" className="mt-5 flex flex-wrap gap-x-6 gap-y-3 type-small text-muted">
        <li className="flex items-center gap-2">
          <Check aria-hidden="true" className="size-4 text-ink" strokeWidth={1.75} />
          Included
        </li>
        <li className="flex items-center gap-2">
          <Minus aria-hidden="true" className="size-4 text-line-strong" strokeWidth={2.5} />
          Not included
        </li>
        <li className="flex items-center gap-2">
          <span aria-hidden="true" className="rounded-md border border-dashed border-line-strong px-1.5 font-mono text-[10px] tracking-wide">
            TBC
          </span>
          To be confirmed
        </li>
      </ul>
    </div>
  );
}
