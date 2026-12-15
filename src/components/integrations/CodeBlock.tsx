import type { ReactNode } from "react";
import { PlaceholderBadge } from "@/components/ui/Placeholder";
import { cn } from "@/lib/cn";

export type CodeSample = { label: string; language: string; snippet: string };

type TokenKind = "key" | "string" | "flag" | "literal" | "variable" | "command";

const tokenClasses: Record<TokenKind, string> = {
  key: "text-brand-300",
  string: "text-tint-mint",
  flag: "text-tint-sky",
  literal: "text-tint-violet",
  variable: "text-brand-200",
  command: "font-semibold text-white",
};

/**
 * Groups: 1 double-quoted string, 2 trailing colon (marks a JSON key),
 * 3 single-quoted string, 4 whitespace before a flag, 5 CLI flag,
 * 6 literal, 7 placeholder variable, 8 shell command or HTTP verb.
 */
const TOKEN_PATTERN =
  /("(?:\\.|[^"\\\n])*")(\s*:)?|('(?:\\.|[^'\\])*')|(^|\s)(--?[A-Za-z][\w-]*)|\b(true|false|null|\d+(?:\.\d+)?)\b|(\$[A-Za-z_]+|<[A-Z_]+>)|\b(curl|POST|GET|PUT|PATCH|DELETE)\b/gm;

/** Minimal, dependency-free highlighting for the short JSON and shell samples on developer pages. */
function highlight(snippet: string): ReactNode[] {
  const out: ReactNode[] = [];
  let last = 0;
  const push = (text: string, kind?: TokenKind) => {
    if (!text) return;
    out.push(
      kind ? (
        <span key={out.length} className={tokenClasses[kind]}>
          {text}
        </span>
      ) : (
        text
      ),
    );
  };

  for (const m of snippet.matchAll(TOKEN_PATTERN)) {
    const start = m.index ?? 0;
    push(snippet.slice(last, start));
    if (m[1] !== undefined) {
      push(m[1], m[2] ? "key" : "string");
      push(m[2] ?? "");
    } else if (m[3] !== undefined) {
      push(m[3], "string");
    } else if (m[5] !== undefined) {
      push(m[4] ?? "");
      push(m[5], "flag");
    } else if (m[6] !== undefined) {
      push(m[6], "literal");
    } else if (m[7] !== undefined) {
      push(m[7], "variable");
    } else if (m[8] !== undefined) {
      push(m[8], "command");
    }
    last = start + m[0].length;
  }
  push(snippet.slice(last));
  return out;
}

/**
 * The scrollable code itself. It is a focusable, labelled region so keyboard
 * users can scroll long lines horizontally. Long lines scroll inside it rather
 * than widening the page: its panels (CodeBlock, CodeTabs) clip overflow, and
 * PageHero's aside column has min-w-0.
 */
export function CodeSnippet({ code, className }: { code: CodeSample; className?: string }) {
  return (
    <div
      role="region"
      aria-label={`Code example (${code.language}): ${code.label}`}
      tabIndex={0}
      className={cn("relative overflow-x-auto focus-visible:[outline-offset:-4px]", className)}
    >
      <pre className="w-max min-w-full p-5 font-mono text-[13px] leading-[1.7] text-white/85 md:p-6">
        <code>{highlight(code.snippet)}</code>
      </pre>
    </div>
  );
}

/** Caption that marks a sample as illustrative. */
export function CodeCaption({ label, className }: { label: string; className?: string }) {
  return (
    <p className={cn("flex flex-wrap items-center gap-x-3 gap-y-2 border-t border-white/10 px-5 py-3.5 text-xs leading-relaxed text-white/60", className)}>
      <PlaceholderBadge dark>Example</PlaceholderBadge>
      <span>{label}</span>
    </p>
  );
}

/** Window dots used in the header of dark code panels. */
export function WindowDots() {
  return (
    <span aria-hidden="true" className="flex gap-1.5">
      <span className="size-2.5 rounded-full bg-white/20" />
      <span className="size-2.5 rounded-full bg-white/20" />
      <span className="size-2.5 rounded-full bg-brand-500/80" />
    </span>
  );
}

/** Language tag in the header of dark code panels. */
export function LanguageTag({ language, className }: { language: string; className?: string }) {
  return (
    <span className={cn("ml-auto rounded-full bg-white/[0.06] px-2.5 py-1 font-mono text-[11px] tracking-wide text-white/60 uppercase", className)}>
      {language}
    </span>
  );
}

/** Dark code panel with a language tag and an "Example" caption. */
export function CodeBlock({ code, title, className }: { code: CodeSample; title?: string; className?: string }) {
  return (
    <figure className={cn("on-dark overflow-hidden rounded-[var(--radius-panel)] bg-ink text-white shadow-frame", className)}>
      <div className="flex items-center gap-3 border-b border-white/10 px-5 py-3.5">
        <WindowDots />
        {title && <span className="truncate text-sm font-semibold text-white/80">{title}</span>}
        <LanguageTag language={code.language} />
      </div>
      <CodeSnippet code={code} />
      <figcaption>
        <CodeCaption label={code.label} />
      </figcaption>
    </figure>
  );
}
