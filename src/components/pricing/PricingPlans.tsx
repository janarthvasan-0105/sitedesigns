"use client";

import { useState } from "react";
import { cn } from "@/lib/cn";
import { BillingSelector } from "./BillingSelector";
import { PlanCard } from "./PlanCard";
import type { Billing, BillingTerms, PlanView } from "./pricingView";

/**
 * Billing selector and plan cards (handoff section 4, items 2-4).
 * Receives plain, pre-formatted props from the server-rendered PricingTemplate.
 */
export function PricingPlans({
  plans,
  terms,
  currencyNote,
}: {
  plans: readonly PlanView[];
  terms: BillingTerms;
  currencyNote: string;
}) {
  const [billing, setBilling] = useState<Billing>("monthly");

  return (
    <div>
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <BillingSelector value={billing} onChange={setBilling} />
        <p className="type-small text-muted">{currencyNote}</p>
      </div>

      {/* Announces the change for screen-reader users after a selection. */}
      <p className="sr-only" aria-live="polite">
        Showing {billing === "annual" ? "annual" : "monthly"} billing prices.
      </p>

      {/* On wide screens the plans sit side by side as columns split by hairlines;
          the highlighted plan draws its own outline, so its neighbours drop theirs. */}
      <ul className="mt-10 grid gap-4 md:grid-cols-2 xl:grid-cols-4 xl:gap-0">
        {plans.map((plan, index) => (
          <li
            key={plan.id}
            className={cn(
              index > 0 && !plan.highlighted && !plans[index - 1]?.highlighted && "xl:border-l xl:border-line",
            )}
          >
            <PlanCard plan={plan} billing={billing} terms={terms} />
          </li>
        ))}
      </ul>
    </div>
  );
}
