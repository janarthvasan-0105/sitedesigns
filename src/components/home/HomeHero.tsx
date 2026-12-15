import { ArrowRight } from "lucide-react";
import { homeHero } from "@/content/home";
import { findIntegration } from "@/content/integrations";
import { site } from "@/content/site";
import { LogoMark } from "@/components/layout/Logo";
import { ArrowLink, ButtonLink, buttonClasses } from "@/components/ui/Button";
import { Copy } from "@/components/ui/Copy";
import { IntegrationLogo } from "@/components/ui/IntegrationTile";
import { cn } from "@/lib/cn";
import { HeroFilm, type FilmTool } from "./HeroFilm";
import { SegmentedTabs } from "./SegmentedTabs";

/** Integrations shown connecting in the hero film (monogram placeholders, never partner logos). */
const FILM_TOOLS = ["salesforce", "gmail", "slack", "hubspot"];

/**
 * Homepage hero (Template A, sections 2-3): the page's only H1, supporting
 * copy, a segmented control for the two primary actions (sign up or book a
 * demo) and a full-width animated product film.
 *
 * The signup CTA is a plain GET form, so it works without JavaScript and
 * hands the email address to /signup/?email=… for prefilling.
 */
export function HomeHero() {
  const tools: FilmTool[] = FILM_TOOLS.flatMap((slug) => {
    const integration = findIntegration(slug);
    return integration
      ? [{ name: integration.name, logo: <IntegrationLogo monogram={integration.monogram} tint={integration.tint} className="sm:size-14 sm:rounded-2xl sm:text-base lg:size-16 lg:text-lg" /> }]
      : [];
  });

  return (
    <section aria-labelledby="home-hero-heading" className="pt-14 pb-8 md:pt-24 md:pb-12">
      <div className="container-page">
        <div className="mx-auto flex max-w-5xl flex-col items-center text-center">
          <p className="kicker">{homeHero.eyebrow}</p>

          <h1
            id="home-hero-heading"
            className="mt-6 type-display-1"
          >
            {homeHero.titleLines.map((line) => (
              <span key={line} className="block">
                {keepHyphenatedWordsTogether(line)}{" "}
              </span>
            ))}
          </h1>

          <p className="mt-7 max-w-xl type-intro text-pretty text-ink-2">
            <Copy>{homeHero.lead}</Copy>
          </p>

          <SegmentedTabs
            label="Ways to get started"
            className="mt-9 w-full max-w-lg"
            segments={[
              { id: "signup", label: homeHero.submitLabel, panel: <HeroSignupForm /> },
              { id: "demo", label: homeHero.demoLabel, panel: <HeroDemoPanel /> },
            ]}
          />
        </div>

        {/* Full-width product film */}
        <HeroFilm
          className="mt-14 md:mt-20"
          tools={tools}
          mark={<LogoMark className="size-11 sm:size-14" />}
          label={`Animated illustration: ${site.name} turns a plain-language request into a filtered, verified list of prospects, highlights the best-fit buyer and the signals on their account, connects your tools, and takes the next request in the AI assistant.`}
        />
      </div>
    </section>
  );
}

/** Stops narrow screens from breaking a word such as "best-fit" at its hyphen. */
function keepHyphenatedWordsTogether(line: string) {
  return line.split(/(\S+-\S+)/).map((part, index) =>
    index % 2 === 1 ? (
      <span key={index} className="whitespace-nowrap">
        {part}
      </span>
    ) : (
      part
    ),
  );
}

function HeroSignupForm() {
  return (
    <form action="/signup/" method="get" className="mt-5 flex flex-col gap-3 sm:flex-row">
      <label htmlFor="home-hero-email" className="sr-only">
        {homeHero.emailLabel}
      </label>
      <input
        id="home-hero-email"
        name="email"
        type="email"
        autoComplete="email"
        required
        // Same limit as the /signup/ field that receives ?email= (RFC 5321).
        maxLength={254}
        placeholder={homeHero.emailPlaceholder}
        className="h-12 w-full min-w-0 rounded-lg border border-line-strong bg-white px-4 type-body text-ink placeholder:text-muted focus:border-ink focus:ring-1 focus:ring-ink focus:outline-none sm:flex-1 lg:h-14"
      />
      <button type="submit" className={cn("group", buttonClasses("primary", "lg", "w-full shrink-0 sm:w-auto"))}>
        {homeHero.submitLabel}
        <ArrowRight aria-hidden="true" className="size-4 transition-transform group-hover:translate-x-0.5" />
      </button>
    </form>
  );
}

function HeroDemoPanel() {
  return (
    <div className="mt-5 flex flex-col items-center gap-4 rounded-xl bg-paper px-5 py-5 ring-1 ring-line ring-inset sm:flex-row sm:justify-between sm:text-left">
      <p className="type-body text-ink-2">{homeHero.demoPrompt}</p>
      <div className="flex shrink-0 items-center gap-4">
        <ButtonLink href="/book-demo/" size="lg">
          {homeHero.demoLabel}
        </ButtonLink>
        <ArrowLink href="/contact-sales/">Contact sales</ArrowLink>
      </div>
    </div>
  );
}
