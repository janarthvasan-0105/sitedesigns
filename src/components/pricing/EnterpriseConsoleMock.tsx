import { KeyRound, Settings2, ShieldCheck, Users } from "lucide-react";
import { PlaceholderBadge } from "@/components/ui/Placeholder";
import { cn } from "@/lib/cn";

const Bar = ({ w, className }: { w: string; className?: string }) => (
  <span className={cn("block h-2.5 rounded-full bg-sand-2", className)} style={{ width: w }} />
);

const Toggle = ({ on }: { on?: boolean }) => (
  <span className={cn("flex h-5 w-9 shrink-0 items-center rounded-full p-0.5", on ? "justify-end bg-ink" : "justify-start bg-sand-2")}>
    <span className={cn("size-4 rounded-full", on ? "bg-brand-400" : "bg-white")} />
  </span>
);

/**
 * Illustrative enterprise admin console, in the same frame style as
 * ProductFrame. Decorative shapes only: replace with a real product
 * screenshot before launch (handoff rule 8).
 */
export function EnterpriseConsoleMock({ className }: { className?: string }) {
  const members = [
    { w: "64%", role: "Admin", tint: "bg-tint-orange" },
    { w: "52%", role: "Manager", tint: "bg-tint-violet" },
    { w: "70%", role: "Member", tint: "bg-tint-mint" },
    { w: "46%", role: "Member", tint: "bg-tint-sky" },
  ];
  const policies = [
    { label: "Single sign-on", icon: KeyRound, on: true },
    { label: "Advanced permissions", icon: ShieldCheck, on: true },
    { label: "Workspace settings", icon: Settings2, on: false },
  ];

  return (
    <figure className={cn("relative rounded-[var(--radius-panel)] bg-sand-2 p-3 sm:p-8 lg:p-10", className)}>
      <div
        role="img"
        aria-label="Enterprise admin console preview (illustrative placeholder)"
        className="overflow-hidden rounded-xl bg-white shadow-frame"
      >
        <div aria-hidden="true">
          {/* Window chrome */}
          <div className="flex items-center gap-1.5 bg-[#e4e3dc] px-4 py-3">
            <span className="size-2.5 rounded-full bg-[#c7c6be]" />
            <span className="size-2.5 rounded-full bg-[#c7c6be]" />
            <span className="size-2.5 rounded-full bg-[#c7c6be]" />
          </div>

          <div className="grid min-h-[340px] gap-4 p-4 md:grid-cols-[1.25fr_1fr] md:p-6">
            {/* Members and roles */}
            <div className="rounded-xl border border-line">
              <p className="flex items-center gap-2 border-b border-line px-4 py-2.5 text-[11px] font-semibold tracking-wide text-muted uppercase">
                <Users className="size-3.5" /> Members and roles
              </p>
              {members.map((member, i) => (
                <div key={i} className="flex items-center gap-3 border-b border-line px-4 py-3 last:border-0">
                  <span className={cn("size-7 shrink-0 rounded-full", member.tint)} />
                  <span className="flex-1 space-y-1.5">
                    <Bar w={member.w} className="bg-ink/15" />
                    <Bar w="40%" className="h-2" />
                  </span>
                  <span
                    className={cn(
                      "rounded-full px-2 py-0.5 text-[11px] font-semibold",
                      member.role === "Admin" ? "bg-ink text-white" : member.role === "Manager" ? "bg-brand-100 text-brand-700" : "bg-sand text-ink-2",
                    )}
                  >
                    {member.role}
                  </span>
                </div>
              ))}
            </div>

            <div className="space-y-4">
              {/* Access controls */}
              <div className="rounded-xl border border-line p-4">
                <p className="text-[11px] font-semibold tracking-wide text-muted uppercase">Access controls</p>
                <ul className="mt-3 space-y-3">
                  {policies.map(({ label, icon: PolicyIcon, on }) => (
                    <li key={label} className="flex items-center gap-2.5">
                      <span className="flex size-7 items-center justify-center rounded-lg bg-paper text-ink-2">
                        <PolicyIcon className="size-3.5" />
                      </span>
                      <span className="flex-1 text-xs font-semibold text-ink-2">{label}</span>
                      <Toggle on={on} />
                    </li>
                  ))}
                </ul>
              </div>

              {/* Teams and regions */}
              <div className="rounded-xl bg-ink p-4 text-white">
                <p className="text-[11px] font-semibold tracking-wide text-white/60 uppercase">Teams and regions</p>
                <div className="mt-3 flex flex-wrap gap-1.5">
                  {["Region A", "Region B", "Region C"].map((team, i) => (
                    <span key={team} className={cn("rounded-full px-2.5 py-1 text-[11px] font-semibold", i === 0 ? "bg-brand-500 text-ink" : "bg-white/10 text-white/80")}>
                      {team}
                    </span>
                  ))}
                </div>
                <Bar w="70%" className="mt-4 bg-white/20" />
                <Bar w="45%" className="mt-2 bg-white/10" />
              </div>
            </div>
          </div>
          <div className="bg-spectrum h-1.5" />
        </div>
      </div>
      <figcaption className="absolute right-4 -bottom-3">
        <span className="rounded-full bg-white px-1 py-0.5 shadow-card">
          <PlaceholderBadge>Replace with product screenshot</PlaceholderBadge>
        </span>
      </figcaption>
    </figure>
  );
}
