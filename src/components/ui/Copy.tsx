import type { ReactNode } from "react";
import { isDraft, stripDraft } from "@/lib/draft";
import { cn } from "@/lib/cn";
import { PlaceholderBadge } from "./Placeholder";

/**
 * Renders a content string. Draft strings ("TODO: …", see lib/draft.ts) get a
 * "Content needed" badge and muted styling; anything else renders unchanged.
 */
export function Copy({ children, dark }: { children: ReactNode; dark?: boolean }) {
  if (!isDraft(children)) return <>{children}</>;
  return (
    <>
      <PlaceholderBadge dark={dark}>Content needed</PlaceholderBadge>{" "}
      <span className={cn("italic", dark ? "text-white/60" : "text-muted")}>{stripDraft(children)}</span>
    </>
  );
}
