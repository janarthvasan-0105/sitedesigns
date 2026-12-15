import Link from "next/link";
import { isLive } from "@/content/registry";
import { site } from "@/content/site";
import { solutionGroups } from "@/content/solutions";
import { FinalCTA } from "@/components/sections/FinalCTA";
import { PageHero } from "@/components/sections/PageHero";
import { IndexPanel } from "@/components/ui/IndexPanel";
import { ButtonLink } from "@/components/ui/Button";
import { SolutionCard } from "@/components/ui/Cards";
import { TintIcon } from "@/components/ui/Icon";
import { Section, SectionHeading } from "@/components/ui/Section";

const PATH = "/solutions/";

/**
 * Solutions overview (/solutions/). Hero, then one section per solution group
 * (heading linked to the group page, cards for its live solutions and an
 * "All solutions <group>" link), then the final CTA.
 */
export function SolutionsOverviewTemplate() {
  const groups = solutionGroups
    .map((group) => ({ group, items: group.items.filter((s) => isLive(s.path)), groupLive: isLive(group.path) }))
    .filter(({ items, groupLive }) => groupLive || items.length > 0);

  return (
    <>
      {/* Hero */}
      <PageHero
        path={PATH}
        eyebrow="Solutions"
        title="Find the workflows that fit how you sell."
        lead={`Browse solutions by team, use case, business size and industry. Each one pairs the challenges you face with the ${site.name} capabilities and workflow that address them.`}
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
            title="Jump to a solution group"
            items={groups.map(({ group, items }) => ({
              href: `#${group.id}`,
              name: group.name,
              meta: items.length > 0 ? `${items.length} ${items.length === 1 ? "solution" : "solutions"}` : undefined,
              icon: group.icon,
              tint: group.tint,
            }))}
          />
        }
      />

      {/* One section per group. Tones alternate and never match the paper hero or FinalCTA. */}
      {groups.map(({ group, items, groupLive }, index) => {
        const headingId = `${group.id}-heading`;
        const groupLabel = group.name.toLowerCase();
        return (
          <Section key={group.id} id={group.id} tone={index % 2 === 0 ? "white" : "sand"} labelledBy={headingId}>
            <div className="grid gap-10 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,2.2fr)] lg:gap-14">
              <div className="lg:sticky lg:top-28 lg:self-start">
                <TintIcon name={group.icon} tint={group.tint} size="lg" />
                <SectionHeading
                  id={headingId}
                  className="mt-6"
                  eyebrow={items.length > 0 ? `${items.length} ${items.length === 1 ? "solution" : "solutions"}` : undefined}
                  title={
                    groupLive ? (
                      <Link href={group.path} className="underline-offset-4 hover:underline">
                        {group.name}
                      </Link>
                    ) : (
                      group.name
                    )
                  }
                  description={group.intro}
                />
              </div>

              <div>
                {items.length > 0 && (
                  <ul className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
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
                )}
                {groupLive && (
                  <ButtonLink href={group.path} variant="secondary" arrow className={items.length > 0 ? "mt-8" : undefined}>
                    All solutions {groupLabel}
                  </ButtonLink>
                )}
              </div>
            </div>
          </Section>
        );
      })}

      {/* Final CTA */}
      <FinalCTA title="Find the workflow that fits your team." />
    </>
  );
}
