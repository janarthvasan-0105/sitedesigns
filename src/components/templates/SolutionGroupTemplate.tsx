import Link from "next/link";
import { isLive } from "@/content/registry";
import { solutionGroups } from "@/content/solutions";
import type { SolutionGroup } from "@/content/types";
import { FinalCTA } from "@/components/sections/FinalCTA";
import { PageHero } from "@/components/sections/PageHero";
import { IndexPanel } from "@/components/ui/IndexPanel";
import { ButtonLink } from "@/components/ui/Button";
import { SolutionCard } from "@/components/ui/Cards";
import { TintIcon } from "@/components/ui/Icon";
import { Section, SectionHeading } from "@/components/ui/Section";
import { Steps } from "@/components/ui/Steps";

/** Grid headings per group; unknown groups fall back to a neutral heading. */
const gridTitles: Record<string, string> = {
  "by-team": "Find your team",
  "by-use-case": "Pick a use case",
  "by-business-size": "Find your stage",
  "by-industry": "Find your industry",
};

function countLabel(count: number) {
  return `${count} ${count === 1 ? "solution" : "solutions"}`;
}

/**
 * Solution group directory (/solutions/<group>/). Hero with the group name and
 * intro, a card grid of the group's live solutions, the group workflow and the
 * final CTA.
 */
export function SolutionGroupTemplate({ group }: { group: SolutionGroup }) {
  const items = group.items.filter((s) => isLive(s.path));
  const siblings = solutionGroups.filter((g) => g.id === group.id || isLive(g.path));
  const groupLabel = group.name.toLowerCase();

  return (
    <>
      {/* Hero */}
      <PageHero
        path={group.path}
        eyebrow={
          isLive("/solutions/") ? (
            <Link href="/solutions/" className="inline-flex items-center gap-3 type-small font-semibold text-ink-2 underline-offset-4 hover:underline">
              <TintIcon name={group.icon} tint={group.tint} size="sm" />
              Solutions
            </Link>
          ) : (
            <span className="inline-flex items-center gap-3 type-small font-semibold text-ink-2">
              <TintIcon name={group.icon} tint={group.tint} size="sm" />
              Solutions
            </span>
          )
        }
        title={`Solutions ${groupLabel}`}
        lead={group.intro}
        actions={
          <>
            <ButtonLink href="/signup/" size="lg" arrow>
              Get Started
            </ButtonLink>
            <ButtonLink href="/book-demo/" variant="secondary" size="lg">
              Book a demo
            </ButtonLink>
          </>
        }
        aside={
          <IndexPanel
            id="group-index-title"
            title="Browse solution groups"
            items={siblings.map((g) => {
              const live = g.items.filter((s) => isLive(s.path)).length;
              return {
                href: g.path,
                name: g.name,
                meta: live > 0 ? countLabel(live) : undefined,
                icon: g.icon,
                tint: g.tint,
                current: g.id === group.id,
              };
            })}
          />
        }
      />

      {/* Directory of live solutions */}
      {items.length > 0 && (
        <Section tone="white" labelledBy="solutions-heading">
          <SectionHeading
            id="solutions-heading"
            eyebrow={countLabel(items.length)}
            title={gridTitles[group.id] ?? "Explore solutions"}
            description="Each page covers the challenges, platform capabilities and example workflow that matter for that audience."
          />
          <ul className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {items.map((solution) => (
              <li key={solution.path}>
                <SolutionCard
                  icon={solution.icon}
                  tint={group.tint}
                  title={solution.name}
                  description={solution.headline}
                  href={solution.path}
                />
              </li>
            ))}
          </ul>
        </Section>
      )}

      {/* Group workflow */}
      <Section tone="ink" labelledBy="workflow-heading">
        <SectionHeading
          id="workflow-heading"
          dark
          eyebrow="Workflow"
          title="How it comes together"
          description="A typical sequence of steps, whichever solution you start with."
        />
        <Steps items={group.workflow} dark className="mt-12" />
      </Section>

      {/* Final CTA */}
      <FinalCTA title="See how it fits the way you work." />
    </>
  );
}
