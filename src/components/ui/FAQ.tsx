import { Minus, Plus } from "lucide-react";
import type { QA } from "@/content/types";
import { cn } from "@/lib/cn";
import { Copy } from "./Copy";

/**
 * FAQ accordion built on native <details>/<summary>: keyboard and screen-reader
 * accessible with no client JavaScript. Rows are separated by hairlines.
 */
export function FAQList({ items, className }: { items: readonly QA[]; className?: string }) {
  return (
    <div className={cn("divide-y divide-line border-y border-line", className)}>
      {items.map(([question, answer]) => (
        <details key={question} className="group">
          <summary className="flex items-center justify-between gap-6 py-6 text-left type-title text-ink">
            {question}
            <span aria-hidden="true" className="flex size-6 shrink-0 items-center justify-center text-ink-2">
              <Plus className="size-5 group-open:hidden" strokeWidth={1.5} />
              <Minus className="hidden size-5 group-open:block" strokeWidth={1.5} />
            </span>
          </summary>
          <p className="-mt-1 max-w-3xl pr-10 pb-7 type-body text-ink-2">
            <Copy>{answer}</Copy>
          </p>
        </details>
      ))}
    </div>
  );
}
