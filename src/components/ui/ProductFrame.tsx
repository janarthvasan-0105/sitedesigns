import type { ReactNode } from "react";
import {
  BarChart3,
  Bot,
  Building2,
  Check,
  Database,
  Filter,
  Home,
  Inbox,
  Mail,
  MousePointerClick,
  PhoneCall,
  Search,
  Send,
  Sparkles,
  Users,
} from "lucide-react";
import type { ProductMock } from "@/content/types";
import { cn } from "@/lib/cn";
import { PlaceholderBadge } from "./Placeholder";

/**
 * Product screenshot/demo frame (handoff section 8).
 *
 * Renders an original, illustrative UI mock built from shapes and skeleton
 * text. It is decorative and hidden from assistive technology. Replace each
 * mock with a real product screenshot or short demo before launch (rule 8).
 */
export function ProductFrame({
  mock = "prospects",
  className,
  label = "Product interface preview",
  showBadge = true,
  backdrop = true,
}: {
  mock?: ProductMock;
  className?: string;
  label?: string;
  showBadge?: boolean;
  /** Set the window on a soft rounded panel (default). Turn off when the parent already provides one. */
  backdrop?: boolean;
}) {
  return (
    <figure className={cn("relative", backdrop && "rounded-[var(--radius-panel)] bg-sand-2 p-3 sm:p-8 lg:p-10", className)}>
      <div
        role="img"
        aria-label={`${label} (illustrative placeholder)`}
        className="overflow-hidden rounded-xl bg-white shadow-frame"
      >
        {/* Window bar */}
        <div className="flex items-center gap-1.5 bg-[#e4e3dc] px-4 py-2.5" aria-hidden="true">
          <span className="size-2.5 rounded-full bg-[#c7c6be]" />
          <span className="size-2.5 rounded-full bg-[#c7c6be]" />
          <span className="size-2.5 rounded-full bg-[#c7c6be]" />
        </div>
        <div className="flex min-h-[340px]" aria-hidden="true">
          <AppRail />
          <div className="flex-1 overflow-hidden p-4 md:p-6">{mocks[mock]}</div>
        </div>
        <div aria-hidden="true" className="bg-spectrum h-1.5" />
      </div>
      {showBadge && (
        <figcaption className="absolute right-4 -bottom-3">
          <span className="rounded-full bg-white px-1 py-0.5 shadow-card">
            <PlaceholderBadge>Replace with product screenshot</PlaceholderBadge>
          </span>
        </figcaption>
      )}
    </figure>
  );
}

function AppRail() {
  const items = [Home, Search, Users, Send, Inbox, BarChart3];
  return (
    <div className="hidden w-14 shrink-0 flex-col items-center gap-2 border-r border-line bg-paper py-4 sm:flex">
      <span className="mb-2 size-7 rounded-lg bg-ink" />
      {items.map((ItemIcon, i) => (
        <span key={i} className={cn("flex size-9 items-center justify-center rounded-lg", i === 1 ? "bg-brand-100 text-brand-700" : "text-muted")}>
          <ItemIcon className="size-4" />
        </span>
      ))}
    </div>
  );
}

const Bar = ({ w, className }: { w: string; className?: string }) => (
  <span className={cn("block h-2.5 rounded-full bg-sand-2", className)} style={{ width: w }} />
);

const avatarTints = ["bg-tint-orange", "bg-tint-violet", "bg-tint-mint", "bg-tint-sky", "bg-tint-rose", "bg-tint-sand"];

function ProspectsMock() {
  const rows = [
    ["62%", "44%", "High"],
    ["54%", "38%", "Medium"],
    ["70%", "50%", "High"],
    ["48%", "36%", "Low"],
    ["58%", "42%", "Medium"],
    ["66%", "30%", "High"],
  ];
  return (
    <div>
      <div className="flex items-center gap-2">
        <span className="flex h-9 flex-1 items-center gap-2 rounded-xl border border-line px-3 text-muted">
          <Search className="size-4" />
          <Bar w="40%" />
        </span>
        <span className="flex h-9 items-center gap-1.5 rounded-xl bg-ink px-3 text-xs font-semibold text-white">
          <Filter className="size-3.5" /> Filters
        </span>
      </div>
      <div className="mt-3 flex flex-wrap gap-2">
        {["Job title", "Industry", "Headcount", "Location", "Intent"].map((chip, i) => (
          <span key={chip} className={cn("rounded-full px-3 py-1 text-[11px] font-semibold", i < 2 ? "bg-brand-100 text-brand-700" : "bg-sand text-ink-2")}>
            {chip}
          </span>
        ))}
      </div>
      <div className="mt-4 overflow-hidden rounded-xl border border-line">
        <div className="grid grid-cols-[1.6fr_1.2fr_0.8fr_auto] gap-4 bg-paper px-4 py-2.5 text-[11px] font-semibold tracking-wide text-muted uppercase">
          <span>Name</span>
          <span className="hidden md:block">Company</span>
          <span>Intent</span>
          <span className="w-14" />
        </div>
        {rows.map(([a, b, intent], i) => (
          <div key={i} className="grid grid-cols-[1.6fr_1.2fr_0.8fr_auto] items-center gap-4 border-t border-line px-4 py-3">
            <span className="flex items-center gap-3">
              <span className={cn("size-7 shrink-0 rounded-full", avatarTints[i % avatarTints.length])} />
              <span className="flex-1 space-y-1.5">
                <Bar w={a} className="bg-ink/15" />
                <Bar w="45%" className="h-2" />
              </span>
            </span>
            <span className="hidden items-center gap-2 md:flex">
              <Building2 className="size-3.5 text-muted" />
              <Bar w={b} />
            </span>
            <span>
              <span
                className={cn(
                  "rounded-full px-2 py-0.5 text-[11px] font-semibold",
                  intent === "High" ? "bg-tint-mint text-tint-mint-fg" : intent === "Medium" ? "bg-tint-sand text-tint-sand-fg" : "bg-sand text-muted",
                )}
              >
                {intent}
              </span>
            </span>
            <span className="flex h-7 w-14 items-center justify-center rounded-lg border border-line text-[11px] font-semibold">Add</span>
          </div>
        ))}
      </div>
    </div>
  );
}

function EnrichmentMock() {
  const fields = ["Job title", "Seniority", "Company", "Industry", "Headcount", "Location"];
  return (
    <div className="grid gap-4 md:grid-cols-2">
      <div className="rounded-xl border border-line p-4">
        <p className="text-[11px] font-semibold tracking-wide text-muted uppercase">Before</p>
        <div className="mt-3 space-y-3">
          {fields.map((f) => (
            <div key={f} className="flex items-center justify-between gap-3">
              <span className="text-xs text-muted">{f}</span>
              <span className="h-6 w-1/2 rounded-md border border-dashed border-line-strong" />
            </div>
          ))}
        </div>
      </div>
      <div className="rounded-xl border border-brand-200 bg-brand-50 p-4">
        <p className="flex items-center gap-1.5 text-[11px] font-semibold tracking-wide text-brand-700 uppercase">
          <Database className="size-3.5" /> After enrichment
        </p>
        <div className="mt-3 space-y-3">
          {fields.map((f, i) => (
            <div key={f} className="flex items-center justify-between gap-3">
              <span className="text-xs text-ink-2">{f}</span>
              <span className="flex h-6 w-1/2 items-center gap-2 rounded-md bg-white px-2 ring-1 ring-brand-100">
                <Check className="size-3 text-tint-mint-fg" strokeWidth={3} />
                <Bar w={`${50 + ((i * 13) % 40)}%`} className="h-2 bg-ink/15" />
              </span>
            </div>
          ))}
        </div>
      </div>
      <div className="md:col-span-2">
        <div className="flex items-center justify-between text-xs text-muted">
          <span>Enrichment job in progress</span>
          <span className="font-semibold text-ink">Processing</span>
        </div>
        <div className="mt-2 h-2.5 overflow-hidden rounded-full bg-sand">
          <div className="h-full w-[72%] rounded-full bg-brand-500" />
        </div>
      </div>
    </div>
  );
}

function SequenceMock() {
  const steps = [
    { day: "Day 1", label: "Automatic email", icon: Mail, tint: "bg-tint-orange text-tint-orange-fg" },
    { day: "Day 3", label: "Phone call", icon: PhoneCall, tint: "bg-tint-mint text-tint-mint-fg" },
    { day: "Day 5", label: "Social touch", icon: Users, tint: "bg-tint-sky text-tint-sky-fg" },
    { day: "Day 8", label: "Follow-up email", icon: Mail, tint: "bg-tint-orange text-tint-orange-fg" },
  ];
  return (
    <div className="grid gap-4 md:grid-cols-[1.3fr_1fr]">
      <ol className="relative space-y-3">
        <span className="absolute top-4 bottom-4 left-[19px] w-px bg-line" />
        {steps.map(({ day, label, icon: StepIcon, tint }) => (
          <li key={day} className="relative flex items-center gap-3 rounded-xl border border-line bg-white p-3">
            <span className={cn("relative flex size-10 items-center justify-center rounded-xl", tint)}>
              <StepIcon className="size-4" />
            </span>
            <span className="flex-1">
              <span className="block text-[11px] font-semibold tracking-wide text-muted uppercase">{day}</span>
              <span className="block text-sm font-semibold">{label}</span>
            </span>
            <Bar w="18%" />
          </li>
        ))}
      </ol>
      <div className="space-y-3">
        <div className="rounded-xl bg-ink p-4 text-white">
          <p className="text-[11px] font-semibold tracking-wide text-white/60 uppercase">Personalised preview</p>
          <div className="mt-3 space-y-2">
            <Bar w="90%" className="bg-white/25" />
            <Bar w="76%" className="bg-white/15" />
            <Bar w="84%" className="bg-white/15" />
            <Bar w="40%" className="bg-brand-400" />
          </div>
        </div>
        <div className="grid grid-cols-2 gap-3">
          {["Replies", "Meetings"].map((k) => (
            <div key={k} className="rounded-xl border border-line p-3">
              <p className="text-[11px] text-muted">{k}</p>
              <Bar w="60%" className="mt-2 h-4 bg-ink/15" />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function AssistantMock() {
  return (
    <div className="mx-auto flex max-w-xl flex-col gap-3">
      <div className="ml-auto max-w-[80%] rounded-2xl rounded-br-md bg-ink px-4 py-3 text-sm text-white">
        Find heads of sales at mid-size software companies that are hiring SDRs.
      </div>
      <div className="flex items-start gap-3">
        <span className="flex size-8 shrink-0 items-center justify-center rounded-full bg-tint-sky text-tint-sky-fg">
          <Sparkles className="size-4" />
        </span>
        <div className="flex-1 rounded-2xl rounded-tl-md border border-line bg-white p-4">
          <Bar w="70%" className="bg-ink/15" />
          <div className="mt-4 space-y-2.5">
            {[0, 1, 2].map((i) => (
              <div key={i} className="flex items-center gap-3 rounded-xl bg-paper p-2.5">
                <span className={cn("size-7 rounded-full", avatarTints[i + 1])} />
                <span className="flex-1 space-y-1.5">
                  <Bar w={`${55 + i * 10}%`} className="bg-ink/15" />
                  <Bar w="40%" className="h-2" />
                </span>
                <span className="rounded-full bg-tint-mint px-2 py-0.5 text-[11px] font-semibold text-tint-mint-fg">Hiring</span>
              </div>
            ))}
          </div>
          <div className="mt-4 flex gap-2">
            <span className="rounded-full bg-ink px-3 py-1.5 text-[11px] font-semibold text-white">Save as list</span>
            <span className="rounded-full border border-line px-3 py-1.5 text-[11px] font-semibold">Draft outreach</span>
          </div>
        </div>
      </div>
      <div className="flex items-center gap-2 rounded-2xl border border-line bg-white px-4 py-3">
        <Bot className="size-4 text-muted" />
        <Bar w="50%" />
      </div>
    </div>
  );
}

function InboundMock() {
  const visits = [
    { page: "Pricing", score: "Hot", tint: "bg-tint-rose text-tint-rose-fg" },
    { page: "Integrations", score: "Warm", tint: "bg-tint-sand text-tint-sand-fg" },
    { page: "Platform", score: "Hot", tint: "bg-tint-rose text-tint-rose-fg" },
    { page: "Book a demo", score: "Hot", tint: "bg-tint-rose text-tint-rose-fg" },
  ];
  return (
    <div className="grid gap-4 md:grid-cols-[1.4fr_1fr]">
      <div className="rounded-xl border border-line">
        <p className="flex items-center gap-2 border-b border-line px-4 py-2.5 text-[11px] font-semibold tracking-wide text-muted uppercase">
          <MousePointerClick className="size-3.5" /> Live website visitors
        </p>
        {visits.map((v, i) => (
          <div key={i} className="flex items-center gap-3 border-b border-line px-4 py-3 last:border-0">
            <span className={cn("flex size-8 items-center justify-center rounded-lg", avatarTints[i + 2])}>
              <Building2 className="size-4 text-ink-2" />
            </span>
            <span className="flex-1 space-y-1.5">
              <Bar w={`${50 + i * 8}%`} className="bg-ink/15" />
              <span className="block text-[11px] text-muted">Viewed {v.page}</span>
            </span>
            <span className={cn("rounded-full px-2 py-0.5 text-[11px] font-semibold", v.tint)}>{v.score}</span>
          </div>
        ))}
      </div>
      <div className="space-y-3">
        <div className="rounded-xl border border-line p-4">
          <p className="text-[11px] font-semibold tracking-wide text-muted uppercase">Routing</p>
          <div className="mt-3 flex items-center gap-2">
            <span className="rounded-lg bg-sand px-2 py-1 text-[11px] font-semibold">Qualified</span>
            <span className="h-px flex-1 bg-line-strong" />
            <span className="flex items-center gap-1.5 rounded-lg bg-ink px-2 py-1 text-[11px] font-semibold text-white">
              <span className="size-3 rounded-full bg-brand-400" /> Owner
            </span>
          </div>
        </div>
        <div className="rounded-xl bg-brand-500 p-4 text-ink">
          <p className="text-[11px] font-semibold tracking-wide uppercase">Meeting booked</p>
          <Bar w="70%" className="mt-3 bg-ink/25" />
          <Bar w="45%" className="mt-2 bg-ink/15" />
        </div>
      </div>
    </div>
  );
}

function AnalyticsMock() {
  const bars = [38, 52, 46, 64, 58, 72, 66, 84, 76, 90, 82, 96];
  return (
    <div>
      <div className="grid grid-cols-3 gap-3">
        {["Pipeline created", "Meetings", "Reply rate"].map((k) => (
          <div key={k} className="rounded-xl border border-line p-3">
            <p className="text-[11px] text-muted">{k}</p>
            <Bar w="55%" className="mt-2 h-5 bg-ink/15" />
          </div>
        ))}
      </div>
      <div className="mt-4 rounded-xl border border-line p-4">
        <div className="flex items-center justify-between">
          <Bar w="30%" className="bg-ink/15" />
          <span className="flex gap-1.5">
            <span className="rounded-full bg-ink px-2 py-0.5 text-[11px] font-semibold text-white">Quarter</span>
            <span className="rounded-full bg-sand px-2 py-0.5 text-[11px] font-semibold">Year</span>
          </span>
        </div>
        <div className="mt-5 flex h-40 items-end gap-2">
          {bars.map((h, i) => (
            <span
              key={i}
              className={cn("flex-1 rounded-t-md", i === bars.length - 1 ? "bg-brand-500" : i % 3 === 0 ? "bg-[#c9b3ff]" : "bg-[#e8deff]")}
              style={{ height: `${h}%` }}
            />
          ))}
        </div>
      </div>
    </div>
  );
}

const mocks: Record<ProductMock, ReactNode> = {
  prospects: <ProspectsMock />,
  enrichment: <EnrichmentMock />,
  sequence: <SequenceMock />,
  assistant: <AssistantMock />,
  inbound: <InboundMock />,
  analytics: <AnalyticsMock />,
};
