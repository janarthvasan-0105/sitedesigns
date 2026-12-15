"use client";

import { createContext, use, useId, useMemo, useRef, useState, type FormEvent, type ReactNode, type RefObject } from "react";
import { ArrowDown, Search, SearchX, X } from "lucide-react";
import { cn } from "@/lib/cn";

/**
 * Client-side search for the integration directory.
 *
 * Server components build a small search index (key + keywords) and render the
 * cards, so no content data or card markup logic ships to the client. The
 * provider holds the query; the field sits in the hero and the results grid
 * further down the page, so they share state through context.
 */

export type SearchIndexItem = { key: string; keywords: string };
export type SearchCard = { key: string; node: ReactNode };

type Noun = { one: string; many: string };

type SearchState = {
  query: string;
  setQuery: (value: string) => void;
  /** Keys of matching items, in directory order. */
  matches: readonly string[];
  total: number;
  /** Id of the results container, for aria-controls and in-page links. */
  resultsId: string;
  noun: Noun;
  /** Result summary above the grid. Focus moves here on Enter and when the search is cleared from the results. */
  summaryRef: RefObject<HTMLParagraphElement | null>;
};

const SearchContext = createContext<SearchState | null>(null);

function useSearch() {
  const value = use(SearchContext);
  if (!value) throw new Error("Integration search components must be inside <IntegrationSearchProvider>.");
  return value;
}

/** Lower case, accents removed, so "Integrações" matches "integracoes". */
const normalise = (value: string) =>
  value
    .toLowerCase()
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .trim();

const DEFAULT_NOUN: Noun = { one: "integration", many: "integrations" };

const plural = (count: number, noun: Noun) => `${count} ${count === 1 ? noun.one : noun.many}`;

export function IntegrationSearchProvider({
  index,
  resultsId,
  noun = DEFAULT_NOUN,
  children,
}: {
  index: readonly SearchIndexItem[];
  resultsId: string;
  noun?: Noun;
  children: ReactNode;
}) {
  const [query, setQuery] = useState("");
  const summaryRef = useRef<HTMLParagraphElement>(null);

  const searchable = useMemo(() => index.map((item) => ({ key: item.key, keywords: normalise(item.keywords) })), [index]);

  const matches = useMemo(() => {
    const terms = normalise(query).split(/\s+/).filter(Boolean);
    return searchable.filter((item) => terms.every((term) => item.keywords.includes(term))).map((item) => item.key);
  }, [searchable, query]);

  const value = useMemo<SearchState>(
    () => ({ query, setQuery, matches, total: index.length, resultsId, noun, summaryRef }),
    [query, matches, index.length, resultsId, noun],
  );

  return <SearchContext value={value}>{children}</SearchContext>;
}

/** Labelled search input with a live, politely announced result count. */
export function IntegrationSearchField({
  label = "Search integrations",
  placeholder = "Search by name or category",
  className,
}: {
  label?: string;
  placeholder?: string;
  className?: string;
}) {
  const { query, setQuery, matches, total, resultsId, noun, summaryRef } = useSearch();
  const inputRef = useRef<HTMLInputElement>(null);
  const inputId = useId();
  const statusId = useId();
  const term = query.trim();
  const active = term.length > 0;

  const status = !active
    ? `${plural(total, noun)} listed`
    : matches.length === 0
      ? `No ${noun.many} match “${term}”`
      : `${plural(matches.length, noun)} ${matches.length === 1 ? "matches" : "match"} “${term}”`;

  function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    // Enter takes keyboard and screen-reader users to the result summary above the grid.
    const summary = summaryRef.current;
    if (!summary) return;
    summary.focus({ preventScroll: true });
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    summary.scrollIntoView({ behavior: reduceMotion ? "auto" : "smooth", block: "start" });
  }

  return (
    <form role="search" onSubmit={onSubmit} className={cn("w-full max-w-xl", className)}>
      <label htmlFor={inputId} className="mb-2.5 block type-small font-semibold text-ink-2">
        {label}
      </label>
      <div className="relative">
        <Search aria-hidden="true" className="pointer-events-none absolute top-1/2 left-5 size-5 -translate-y-1/2 text-muted" />
        <input
          ref={inputRef}
          id={inputId}
          type="search"
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          placeholder={placeholder}
          autoComplete="off"
          spellCheck={false}
          aria-controls={resultsId}
          aria-describedby={statusId}
          className="h-14 w-full appearance-none rounded-full border border-line-strong bg-white pr-14 pl-13 type-body text-ink shadow-card transition-[border-color,box-shadow] placeholder:text-muted hover:border-ink-2 focus:border-ink focus:outline-none focus-visible:ring-4 focus-visible:ring-brand-200 [&::-webkit-search-cancel-button]:hidden"
        />
        {active && (
          <button
            type="button"
            onClick={() => {
              setQuery("");
              inputRef.current?.focus();
            }}
            className="absolute top-1/2 right-3 flex size-9 -translate-y-1/2 items-center justify-center rounded-full text-muted transition-colors hover:bg-sand hover:text-ink"
          >
            <X aria-hidden="true" className="size-4" />
            <span className="sr-only">Clear search</span>
          </button>
        )}
      </div>
      <div className="mt-3 flex min-h-6 flex-wrap items-center gap-x-4 gap-y-1 type-small">
        <p id={statusId} aria-live="polite" aria-atomic="true" className="text-muted">
          {status}
        </p>
        {active && matches.length > 0 && (
          <a href={`#${resultsId}`} className="inline-flex items-center gap-1 font-semibold text-ink underline-offset-4 hover:underline">
            View results
            <ArrowDown aria-hidden="true" className="size-3.5" />
          </a>
        )}
      </div>
    </form>
  );
}

/**
 * Results grid. Cards are rendered on the server and passed in; this component
 * only decides which ones are visible. `empty` holds server-rendered links for
 * the empty state (already filtered to live pages).
 */
export function IntegrationSearchResults({
  cards,
  empty,
  className,
}: {
  cards: readonly SearchCard[];
  empty?: ReactNode;
  className?: string;
}) {
  const { query, setQuery, matches, total, resultsId, noun, summaryRef } = useSearch();
  const term = query.trim();
  const active = term.length > 0;
  const visible = active ? cards.filter((card) => matches.includes(card.key)) : cards;

  // The clear buttons disappear once the query is empty, so focus moves to the summary instead of being lost.
  function clear() {
    setQuery("");
    summaryRef.current?.focus();
  }

  return (
    <div id={resultsId} className={className}>
      <div className="flex min-h-9 flex-wrap items-center justify-between gap-3 border-b border-line pb-4 type-small">
        {/* No outline suppression: the global :focus-visible ring shows when a keyboard action moved focus here. */}
        <p ref={summaryRef} tabIndex={-1} className="text-muted">
          {active ? (
            <>
              Showing <span className="font-semibold text-ink">{visible.length}</span> of {plural(total, noun)} for{" "}
              <span className="font-semibold text-ink">“{term}”</span>
            </>
          ) : (
            <>
              Showing all <span className="font-semibold text-ink">{plural(total, noun)}</span>
            </>
          )}
        </p>
        {active && (
          <button
            type="button"
            onClick={clear}
            className="inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 font-semibold text-ink ring-1 ring-line-strong transition-colors hover:ring-ink"
          >
            <X aria-hidden="true" className="size-3.5" />
            Clear search
          </button>
        )}
      </div>

      {visible.length > 0 ? (
        <ul className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {visible.map((card) => (
            <li key={card.key} className="animate-fade-up">
              {card.node}
            </li>
          ))}
        </ul>
      ) : (
        <div className="mt-6 flex flex-col items-start gap-5 rounded-[var(--radius-panel)] border-2 border-dashed border-line-strong bg-white/60 p-8 md:flex-row md:items-center md:p-10">
          <span className="flex size-12 shrink-0 items-center justify-center rounded-2xl bg-sand text-ink-2">
            <SearchX aria-hidden="true" className="size-6" />
          </span>
          <div className="flex-1">
            <p className="type-display-6">
              No {noun.many} match “{term}”
            </p>
            <p className="mt-1.5 max-w-xl leading-relaxed text-muted">
              Check the spelling, try a broader term or browse by category. If the tool you need is not listed, you can build the connection yourself or ask our team.
            </p>
            {empty && <div className="mt-5 flex flex-wrap items-center gap-x-6 gap-y-3">{empty}</div>}
          </div>
          <button
            type="button"
            onClick={clear}
            className="inline-flex h-11 shrink-0 items-center justify-center rounded-full bg-ink px-5 type-body font-semibold text-white transition-colors hover:bg-ink-2"
          >
            Clear search
          </button>
        </div>
      )}
    </div>
  );
}
