"use client";

import {
  useEffect,
  useRef,
  useState,
  useSyncExternalStore,
  type CSSProperties,
  type ReactNode,
} from "react";
import {
  ArrowUp,
  BarChart3,
  ChevronDown,
  Eye,
  Globe,
  Layers,
  Mail,
  Pause,
  Play,
  Search,
  Send,
  Sparkles,
  Users,
} from "lucide-react";
import { cn } from "@/lib/cn";

/** A connected tool shown in the "connect" scene. The logo is rendered on the server. */
export type FilmTool = { name: string; logo: ReactNode };

/**
 * Scene order and how long each one stays on screen (ms). One loop lasts about 25 seconds.
 * Timings inside a scene are set with the --d custom property (see .film-* in globals.css).
 */
const SCENES = ["prompt", "agents", "results", "fit", "connect", "assistant"] as const;
type SceneId = (typeof SCENES)[number];
const DURATION: Record<SceneId, number> = {
  prompt: 4000,
  agents: 5200,
  results: 3800,
  fit: 4400,
  connect: 3800,
  assistant: 4800,
};

const delay = (ms: number) => ({ "--d": `${ms}ms` }) as CSSProperties;

function subscribeReducedMotion(onChange: () => void) {
  const query = window.matchMedia("(prefers-reduced-motion: reduce)");
  query.addEventListener("change", onChange);
  return () => query.removeEventListener("change", onChange);
}

function useReducedMotion() {
  return useSyncExternalStore(
    subscribeReducedMotion,
    () => window.matchMedia("(prefers-reduced-motion: reduce)").matches,
    () => false,
  );
}

type Layer = { scene: number; key: number };

/**
 * Homepage hero animation: a looping, silent "product film" built from HTML and
 * CSS rather than a video file. It walks through one request: a plain-language
 * prompt, agents filtering and verifying data, a list of matching contacts, the
 * best-fit buyer with account signals, connected tools and the AI assistant.
 *
 * Illustrative only: no real people, customers or metrics. Replace with product
 * footage when it exists.
 *
 * Accessibility: the scenes are decorative (aria-hidden) and summarised in the
 * figcaption. A visible button pauses and resumes it (WCAG 2.2.2). It starts
 * paused for visitors who prefer reduced motion, and stops while off screen.
 */
export function HeroFilm({
  tools,
  mark,
  label,
  className,
}: {
  tools: readonly FilmTool[];
  /** Brand mark shown by the assistant scene. */
  mark: ReactNode;
  /** Text alternative describing the whole film. */
  label: string;
  className?: string;
}) {
  const root = useRef<HTMLElement>(null);
  const reduced = useReducedMotion();
  const [choice, setChoice] = useState<"play" | "pause" | null>(null);
  const [visible, setVisible] = useState(true);
  const [layers, setLayers] = useState<{ current: Layer; previous: Layer | null }>({
    current: { scene: 0, key: 0 },
    previous: null,
  });

  const running = (choice ?? (reduced ? "pause" : "play")) === "play";
  const playing = running && visible;
  const { current, previous } = layers;

  // Advance to the next scene when the current one has had its time.
  useEffect(() => {
    if (!playing) return;
    const timer = window.setTimeout(() => {
      setLayers((state) => ({
        current: { scene: (state.current.scene + 1) % SCENES.length, key: state.current.key + 1 },
        previous: state.current,
      }));
    }, DURATION[SCENES[current.scene]]);
    return () => window.clearTimeout(timer);
  }, [playing, current.scene, current.key]);

  // Stop the clock while the film is scrolled out of view.
  useEffect(() => {
    const element = root.current;
    if (!element) return;
    const observer = new IntersectionObserver(([entry]) => setVisible(entry.isIntersecting), { threshold: 0.1 });
    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  return (
    <figure ref={root} data-paused={playing ? undefined : ""} className={cn("film relative flex flex-col", className)}>
      <figcaption className="sr-only">{label}</figcaption>
      <div
        aria-hidden="true"
        className="relative aspect-[4/5] overflow-hidden rounded-xl bg-sand-2 select-none sm:aspect-[4/3] lg:aspect-[16/9] xl:aspect-[2/1]"
      >
        {[previous, current].map(
          (layer) =>
            layer && (
              <div key={layer.key} className={cn("absolute inset-0", layer === current ? "film-in" : "film-out")}>
                <Scene id={SCENES[layer.scene]} tools={tools} mark={mark} playing={playing} reduced={reduced} />
              </div>
            ),
        )}
      </div>
      {/* Phones: below the film, so it never covers a scene. Larger screens: over its corner. */}
      <button
        type="button"
        onClick={() => setChoice(running ? "pause" : "play")}
        aria-label={running ? "Pause animation" : "Play animation"}
        className="z-10 mt-3 flex size-10 items-center justify-center self-end rounded-full bg-white/85 text-ink shadow-card ring-1 ring-ink/10 backdrop-blur transition-colors hover:bg-white sm:absolute sm:right-3 sm:bottom-3 sm:mt-0 md:right-4 md:bottom-4"
      >
        {running ? <Pause aria-hidden="true" className="size-4" /> : <Play aria-hidden="true" className="size-4 translate-x-px" />}
      </button>
    </figure>
  );
}

function Scene({
  id,
  tools,
  mark,
  playing,
  reduced,
}: {
  id: SceneId;
  tools: readonly FilmTool[];
  mark: ReactNode;
  playing: boolean;
  reduced: boolean;
}) {
  switch (id) {
    case "prompt":
      return <PromptScene playing={playing} reduced={reduced} />;
    case "agents":
      return <AgentsScene />;
    case "results":
      return <ResultsScene />;
    case "fit":
      return <FitScene />;
    case "connect":
      return <ConnectScene tools={tools} />;
    case "assistant":
      return <AssistantScene mark={mark} playing={playing} reduced={reduced} />;
  }
}

/* ------------------------------------------------------------------ */
/* Shared pieces                                                       */
/* ------------------------------------------------------------------ */

/** Slowly moving colour field: vivid (yellow, cyan, pink, lime) or a softer pastel version. */
function Fluid({ soft }: { soft?: boolean }) {
  const blobs = soft
    ? ["#c9f2ff", "#ffd3ec", "#f3f79a", "#d6f7c9", "#ffffff"]
    : ["#86e6ff", "#ffaedd", "#f2f80f", "#c4ff86", "#bff3ff"];
  return (
    <div className={cn("absolute inset-0 overflow-hidden", soft ? "bg-[#eef1dc]" : "bg-[#f4f714]")}>
      <span
        className="film-blob absolute -top-[25%] -left-[12%] h-[85%] w-[60%] rounded-full"
        style={{ background: blobs[0], animation: "film-drift-1 9s ease-in-out infinite alternate" }}
      />
      <span
        className="film-blob absolute top-[45%] left-[30%] h-[80%] w-[55%] rounded-full"
        style={{ background: blobs[1], animation: "film-drift-2 11s ease-in-out infinite alternate" }}
      />
      <span
        className="film-blob absolute -top-[15%] -right-[10%] h-[75%] w-[50%] rounded-full"
        style={{ background: blobs[2], animation: "film-drift-3 10s ease-in-out infinite alternate" }}
      />
      <span
        className="film-blob absolute -bottom-[35%] -left-[5%] h-[70%] w-[45%] rounded-full"
        style={{ background: blobs[3], animation: "film-drift-2 12s ease-in-out infinite alternate-reverse" }}
      />
      <span
        className="film-blob absolute top-[20%] right-[15%] h-[45%] w-[30%] rounded-full opacity-80"
        style={{ background: blobs[4], animation: "film-drift-1 8s ease-in-out infinite alternate-reverse" }}
      />
    </div>
  );
}

/** Reveals `text` one character at a time while `playing`; shows it whole for reduced motion. */
function Typewriter({
  text,
  start = 0,
  speed = 34,
  playing,
  reduced,
}: {
  text: string;
  start?: number;
  speed?: number;
  playing: boolean;
  reduced: boolean;
}) {
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!playing || reduced || count >= text.length) return;
    const timer = window.setTimeout(() => setCount((c) => c + 1), count === 0 ? start : speed);
    return () => window.clearTimeout(timer);
  }, [count, playing, reduced, text.length, start, speed]);

  const shown = reduced ? text.length : count;
  return (
    <>
      {text.slice(0, shown)}
      <span className="film-caret ml-0.5 inline-block h-[1.05em] w-[2px] translate-y-[0.18em] bg-ink" />
    </>
  );
}

const AVATAR_TINTS = [
  "bg-tint-orange text-tint-orange-fg",
  "bg-tint-violet text-tint-violet-fg",
  "bg-tint-mint text-tint-mint-fg",
  "bg-tint-sky text-tint-sky-fg",
  "bg-tint-rose text-tint-rose-fg",
  "bg-tint-sand text-tint-sand-fg",
];

/** Initials avatar: the film never shows real faces or names. */
function Avatar({ initials, index, className }: { initials: string; index: number; className?: string }) {
  return (
    <span
      className={cn(
        "flex shrink-0 items-center justify-center rounded-full font-display font-medium",
        AVATAR_TINTS[index % AVATAR_TINTS.length],
        className,
      )}
    >
      {initials}
    </span>
  );
}

/* ------------------------------------------------------------------ */
/* 1. Prompt: a plain-language request typed into a frosted bar        */
/* ------------------------------------------------------------------ */

const PROMPT = "Find sales leaders at growing software companies and start a sequence";

function PromptScene({ playing, reduced }: { playing: boolean; reduced: boolean }) {
  return (
    <div className="absolute inset-0">
      <div className="absolute inset-0" style={{ animation: "film-zoom 4.5s ease-out both" }}>
        <Fluid soft />
      </div>
      <div className="absolute inset-0 flex items-center justify-center px-5 sm:px-10">
        <div
          className="flex w-full items-center gap-4 rounded-2xl bg-white/50 px-5 py-5 text-left shadow-[0_30px_70px_-35px_rgb(18_18_18/0.45)] ring-1 ring-white/80 backdrop-blur-xl sm:px-8 sm:py-7 lg:px-10 lg:py-10"
          style={{ animation: "film-widen 900ms var(--ease-out-soft) both, film-in 500ms ease both" }}
        >
          <p className="min-w-0 flex-1 text-lg leading-snug text-ink sm:text-2xl lg:text-[2.125rem]">
            <Typewriter text={PROMPT} start={600} speed={32} playing={playing} reduced={reduced} />
          </p>
          <span
            className="flex size-11 shrink-0 items-center justify-center rounded-full bg-brand-500 text-ink sm:size-14 lg:size-16"
            style={{ animation: "film-press 420ms ease 3150ms both" }}
          >
            <ArrowUp className="size-5 sm:size-6" strokeWidth={2} />
          </span>
        </div>
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* 2. Agents: status points appear across a moving colour field        */
/* ------------------------------------------------------------------ */

const AGENT_STEPS = [
  { verb: "Filtering", object: "location", x: 82, y: 50 },
  { verb: "Filtering", object: "job title", x: 64, y: 80 },
  { verb: "Checking", object: "buying intent", x: 27, y: 47 },
  { verb: "Verifying", object: "email addresses", x: 54, y: 14 },
  { verb: "Enriching", object: "company data", x: 8, y: 80 },
  { verb: "Matching", object: "your ICP", x: 8, y: 15 },
] as const;
const AGENT_STEP_MS = 700;

function AgentsScene() {
  return (
    <div className="absolute inset-0">
      <Fluid />
      {/* Centre: the agent at work */}
      <span className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2">
        <span className="film-ping absolute inset-0 rounded-full bg-brand-300" />
        <span className="film-pop relative flex size-11 items-center justify-center rounded-full bg-ink shadow-pop ring-4 ring-white/60 lg:size-14">
          <Sparkles className="size-5 text-brand-300 lg:size-6" />
        </span>
      </span>
      {AGENT_STEPS.map((step, index) => {
        const appear = 250 + index * AGENT_STEP_MS;
        const last = index === AGENT_STEPS.length - 1;
        const flip = step.x > 60;
        return (
          <span
            key={step.object}
            className={cn(
              "absolute flex items-center gap-3",
              flip && "flex-row-reverse text-right",
              // Two of the six points are hidden on the smallest screens to avoid crowding.
              index % 3 === 1 && "max-sm:hidden",
            )}
            style={{
              left: flip ? undefined : `${step.x}%`,
              right: flip ? `${100 - step.x}%` : undefined,
              top: `${step.y}%`,
              animation: `film-in 500ms ease ${appear}ms both${last ? "" : `, film-dim 500ms ease ${appear + AGENT_STEP_MS + 200}ms forwards`}`,
            }}
          >
            <span className="relative flex size-4 shrink-0 items-center justify-center">
              <span className="film-ping absolute -inset-3 rounded-full border border-ink/35" style={delay(appear)} />
              <span className="film-ping absolute -inset-3 rounded-full border border-ink/25" style={delay(appear + 600)} />
              <span className="size-3 rounded-full bg-ink" />
            </span>
            <span className="font-mono text-[11px] leading-tight tracking-[0.04em] text-ink uppercase sm:text-[13px] lg:text-sm">
              {step.verb}
              <br />
              {step.object}
            </span>
          </span>
        );
      })}
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* 3. Results: rows of matching contacts slide past                    */
/* ------------------------------------------------------------------ */

const RESULT_ROWS = [
  ["AK", "JM", "RS", "LT", "MB", "EH", "NP", "CW", "OD"],
  ["SF", "KG", "TV", "IR", "PL", "DY", "BH", "FN", "GA"],
  ["HV", "ZE", "WM", "YC", "QJ", "VB", "EK", "MO", "RL"],
] as const;
/** Tiles that get a "best fit" check: [row, column]. */
const PICKED = new Set(["0-3", "1-5", "2-2", "1-2"]);

function ResultsScene() {
  return (
    <div className="absolute inset-0 flex flex-col justify-center gap-3 overflow-hidden bg-[#e6e5df] sm:gap-5 lg:gap-6">
      {RESULT_ROWS.map((row, r) => (
        <div
          key={r}
          className={cn("flex shrink-0 gap-3 sm:gap-5 lg:gap-6", r === 1 ? "-ml-16 sm:-ml-24" : "-ml-4")}
          style={{ animation: `${r === 1 ? "film-pan-right" : "film-pan-left"} 4.5s linear both` }}
        >
          {row.map((initials, c) => {
            const picked = PICKED.has(`${r}-${c}`);
            return (
              <span
                key={initials}
                className="film-pop relative flex size-20 shrink-0 items-center justify-center rounded-2xl bg-white sm:size-28 lg:size-40 xl:size-44"
                style={delay(80 + (r * 3 + c) * 45)}
              >
                <Avatar initials={initials} index={r * 9 + c} className="size-11 text-base sm:size-16 sm:text-xl lg:size-24 lg:text-3xl" />
                {picked && (
                  <span
                    className="film-pop absolute top-2 right-2 rounded-full bg-brand-500 px-2 py-0.5 text-[10px] font-medium text-ink sm:text-xs"
                    style={delay(1500 + r * 250)}
                  >
                    Fit
                  </span>
                )}
              </span>
            );
          })}
        </div>
      ))}
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* 4. Fit: the best-fit buyer and the signals on their account         */
/* ------------------------------------------------------------------ */

const SIGNALS = [
  { text: "Hiring sales development reps", icon: Users, tint: "bg-tint-orange text-tint-orange-fg" },
  { text: "Visited the pricing page", icon: Eye, tint: "bg-tint-sky text-tint-sky-fg" },
  { text: "Opened the last two emails", icon: Mail, tint: "bg-tint-mint text-tint-mint-fg" },
  { text: "Expanding into new regions", icon: Globe, tint: "bg-tint-violet text-tint-violet-fg" },
] as const;

function FitScene() {
  return (
    <div className="absolute inset-0">
      <Fluid soft />
      <div className="absolute inset-x-0 top-1/2 mx-auto w-[88%] max-w-[34rem] -translate-y-1/2 space-y-3 sm:space-y-4 lg:max-w-[42rem]">
        {/* Person */}
        <div className="film-rise flex items-center gap-4 rounded-2xl bg-white p-4 shadow-pop sm:p-5 lg:p-6" style={delay(100)}>
          <Avatar initials="JR" index={1} className="size-12 text-lg sm:size-14 sm:text-xl lg:size-16 lg:text-2xl" />
          <span className="min-w-0 flex-1">
            <span className="block text-lg leading-snug text-ink sm:text-xl lg:text-2xl">Head of Sales</span>
            <span className="block text-sm leading-snug text-muted sm:text-base lg:text-lg">Software company · 200–500 people</span>
          </span>
          <span
            className="film-pop flex shrink-0 items-center gap-1.5 rounded-lg bg-brand-500 px-2.5 py-1.5 text-sm font-medium text-ink sm:px-3 sm:text-base lg:px-4 lg:py-2 lg:text-lg"
            style={delay(900)}
          >
            <Sparkles className="size-4 lg:size-5" />
            Best fit
          </span>
        </div>

        {/* Account and signals */}
        <div className="film-rise rounded-2xl bg-white p-4 shadow-pop sm:p-6 lg:p-8" style={delay(450)}>
          <div className="flex items-center gap-3">
            <span className="flex size-10 items-center justify-center rounded-xl bg-ink font-display text-lg text-white sm:size-12 sm:text-xl lg:size-14 lg:text-2xl">
              N
            </span>
            <span className="text-lg text-ink sm:text-xl lg:text-2xl">Target account</span>
            <span className="rounded-md bg-brand-100 px-2 py-0.5 font-mono text-[11px] tracking-[0.04em] text-ink uppercase lg:text-xs">Live</span>
          </div>
          <ul className="mt-3 divide-y divide-line sm:mt-4">
            {SIGNALS.map(({ text, icon: Icon, tint }, index) => (
              <li
                key={text}
                className={cn("film-fade flex items-center gap-3 py-2.5 sm:py-3", index === 3 && "max-xl:hidden")}
                style={delay(1100 + index * 380)}
              >
                <span className="min-w-0 flex-1 truncate text-[15px] text-ink sm:text-lg lg:text-xl">{text}</span>
                <span className={cn("flex size-7 shrink-0 items-center justify-center rounded-md lg:size-8", tint)}>
                  <Icon className="size-3.5 lg:size-4" />
                </span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* 5. Connect: tools stack up as they connect                          */
/* ------------------------------------------------------------------ */

const STACK_MS = 650;

function ConnectScene({ tools }: { tools: readonly FilmTool[] }) {
  return (
    <div className="absolute inset-0 bg-[#e6e5df]">
      <div className="absolute inset-x-0 top-1/2 mx-auto h-24 w-[84%] max-w-[30rem] -translate-y-1/3 sm:h-28 lg:h-32 lg:max-w-[38rem]">
        {tools.map((tool, index) => {
          const land = 150 + index * STACK_MS;
          // Each card slides up into place, then steps back as the next one lands on top.
          const animation = [
            `film-stack-in 700ms var(--ease-out-soft) ${land}ms both`,
            `film-recede-1 500ms var(--ease-out-soft) ${land + STACK_MS}ms forwards`,
            `film-recede-2 500ms var(--ease-out-soft) ${land + STACK_MS * 2}ms forwards`,
            `film-recede-3 500ms var(--ease-out-soft) ${land + STACK_MS * 3}ms forwards`,
          ].join(", ");
          return (
            <div
              key={tool.name}
              className="absolute inset-0 flex items-center gap-4 rounded-2xl bg-white px-4 shadow-pop ring-1 ring-ink/5 sm:px-6"
              style={{ zIndex: index + 1, animation }}
            >
              {tool.logo}
              <span className="min-w-0 flex-1 truncate text-xl text-ink sm:text-2xl lg:text-3xl">{tool.name}</span>
              <span
                className="film-pop shrink-0 rounded-lg bg-tint-mint px-3 py-1.5 text-sm font-medium text-tint-mint-fg sm:text-base lg:px-4 lg:py-2 lg:text-lg"
                style={delay(land + 450)}
              >
                Connected
              </span>
            </div>
          );
        })}
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* 6. Assistant: the next request, typed into the AI assistant         */
/* ------------------------------------------------------------------ */

const ASSISTANT_PROMPT = "Send a follow-up to everyone who opened yesterday's email";
const SKILLS = [
  { label: "Prospecting", icon: Search },
  { label: "Research", icon: Layers },
  { label: "Sequencing", icon: Send },
  { label: "Analytics", icon: BarChart3 },
] as const;

function AssistantScene({ mark, playing, reduced }: { mark: ReactNode; playing: boolean; reduced: boolean }) {
  return (
    <div className="absolute inset-0 flex flex-col items-center justify-center bg-[#e6e5df] px-5 text-center">
      <span className="film-pop" style={delay(100)}>
        {mark}
      </span>
      <p className="film-rise mt-4 font-display text-2xl text-ink sm:mt-5 sm:text-3xl lg:text-5xl" style={delay(300)}>
        What can I help you with?
      </p>
      <div className="film-rise mt-5 w-full max-w-xl overflow-hidden rounded-2xl bg-white text-left shadow-pop sm:mt-7 lg:max-w-2xl" style={delay(550)}>
        <div className="flex items-end gap-4 p-4 sm:p-5 lg:p-6">
          <p className="min-h-[3.2em] flex-1 text-base leading-snug text-ink sm:text-lg lg:text-xl">
            <Typewriter text={ASSISTANT_PROMPT} start={1200} speed={34} playing={playing} reduced={reduced} />
          </p>
          <span className="flex size-10 shrink-0 items-center justify-center rounded-lg bg-ink text-white">
            <ArrowUp className="size-5" />
          </span>
        </div>
        <div className="flex items-center gap-2 bg-sand px-3 py-2.5 sm:px-4">
          <span className="flex items-center gap-1.5 rounded-lg bg-white px-2.5 py-1.5 text-sm text-ink-2 ring-1 ring-line">
            <Layers className="size-3.5" />
            Context
            <ChevronDown className="size-3.5" />
          </span>
        </div>
      </div>
      <ul className="mt-4 flex flex-wrap justify-center gap-2 sm:mt-5">
        {SKILLS.map(({ label, icon: Icon }, index) => (
          <li
            key={label}
            className="film-fade flex items-center gap-1.5 rounded-lg bg-white px-3 py-1.5 text-sm text-ink-2 ring-1 ring-line"
            style={delay(900 + index * 120)}
          >
            <Icon className="size-3.5" />
            {label}
          </li>
        ))}
      </ul>
    </div>
  );
}
