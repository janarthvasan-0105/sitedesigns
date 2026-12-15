/**
 * Draft-copy marker.
 *
 * Content strings that are instructions to writers rather than publishable copy
 * start with "TODO: ". Shared components render them with a visible
 * "Content needed" badge (see components/ui/Copy.tsx), so unfinished copy is
 * obvious on the page and easy to find with a search for `TODO:`.
 */
export const DRAFT_PREFIX = "TODO: ";

export function isDraft(text: unknown): text is string {
  return typeof text === "string" && text.startsWith(DRAFT_PREFIX);
}

export function stripDraft(text: string) {
  return isDraft(text) ? text.slice(DRAFT_PREFIX.length) : text;
}
