import { homeCaseStudy } from "@/content/home";
import { Placeholder, PlaceholderBadge } from "@/components/ui/Placeholder";
import { Section, SectionHeading } from "@/components/ui/Section";

/**
 * Case study preview (Template A, section 11). Shows a clearly marked
 * placeholder until an approved customer story is available.
 */
export function CaseStudyPreview({ tone = "paper" }: { tone?: "paper" | "white" | "sand" }) {
  return (
    <Section tone={tone} labelledBy="home-case-study-heading">
      <div className="grid items-center gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
        <SectionHeading
          id="home-case-study-heading"
          eyebrow={homeCaseStudy.eyebrow}
          title={homeCaseStudy.title}
          description={homeCaseStudy.description}
        />

        <Placeholder label={homeCaseStudy.placeholderLabel} note={homeCaseStudy.placeholderNote} className="md:p-8">
          <div aria-hidden="true" className="mt-6 flex items-start gap-5 border-t border-dashed border-line-strong pt-6">
            <span className="flex size-16 shrink-0 items-center justify-center rounded-2xl border-2 border-dashed border-line-strong text-[11px] font-semibold tracking-wide text-line-strong uppercase">
              Logo
            </span>
            <span className="flex-1 space-y-2.5 pt-1">
              <span className="block h-3.5 w-3/4 rounded-full bg-ink/10" />
              <span className="block h-2.5 w-full rounded-full bg-sand-2" />
              <span className="block h-2.5 w-5/6 rounded-full bg-sand-2" />
              <span className="block h-2.5 w-2/3 rounded-full bg-sand-2" />
            </span>
          </div>
          <dl className="mt-6 grid gap-4 sm:grid-cols-2">
            {homeCaseStudy.resultLabels.map((label) => (
              <div key={label} className="rounded-2xl border border-dashed border-line-strong bg-white/70 p-4">
                <dt className="type-small text-muted">{label}</dt>
                <dd className="mt-2">
                  <PlaceholderBadge>Verified metric required</PlaceholderBadge>
                </dd>
              </div>
            ))}
          </dl>
        </Placeholder>
      </div>
    </Section>
  );
}
