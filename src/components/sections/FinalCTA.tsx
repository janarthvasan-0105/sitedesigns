import { ArrowRight } from "lucide-react";
import { ButtonLink, buttonClasses } from "@/components/ui/Button";
import { cn } from "@/lib/cn";

const SIGNUP_PATH = "/signup/";

/**
 * Closing call to action used at the bottom of every template. Renders as its
 * own vivid panel below the white content panel (see .final-cta in globals.css),
 * so it must stay the last element a template returns.
 *
 * When the primary action is signup, it is an email form: a plain GET to
 * /signup/?email=…, which works without JavaScript and prefills the signup form.
 */
export function FinalCTA({
  title = "Start finding and winning your best-fit buyers.",
  description = "Create an account to explore the platform, or talk to our team about what your organisation needs.",
  primary = { label: "Get Started", href: SIGNUP_PATH },
  secondary = { label: "Book a demo", href: "/book-demo/" },
}: {
  title?: string;
  description?: string;
  primary?: { label: string; href: string };
  secondary?: { label: string; href: string };
}) {
  const signup = primary.href === SIGNUP_PATH;

  return (
    <section aria-labelledby="final-cta-heading" className="final-cta">
      <div className="bg-mesh relative overflow-hidden rounded-[0.875rem] px-6 py-14 sm:px-10 md:px-14 md:py-20">
        <div className="relative max-w-xl">
          <h2 id="final-cta-heading" className="type-display-2 text-ink">
            {title}
          </h2>
          <p className="mt-6 max-w-md type-body text-ink">{description}</p>

          {signup ? (
            <form action={SIGNUP_PATH} method="get" className="mt-9 max-w-md">
              <label htmlFor="final-cta-email" className="sr-only">
                Work email
              </label>
              <input
                id="final-cta-email"
                name="email"
                type="email"
                autoComplete="email"
                required
                maxLength={254}
                placeholder="Enter your work email"
                className="h-12 w-full rounded-lg border border-ink/45 bg-white px-4 type-body text-ink placeholder:text-muted focus:border-ink focus:ring-1 focus:ring-ink focus:outline-none lg:h-14"
              />
              <button type="submit" className={cn("group mt-3", buttonClasses("dark", "lg", "w-full"))}>
                {primary.label}
                <ArrowRight aria-hidden="true" className="size-4 transition-transform group-hover:translate-x-0.5" />
              </button>
              <div className="my-4 flex items-center gap-4 type-small text-ink/70" aria-hidden="true">
                <span className="h-px flex-1 bg-ink/20" />
                or
                <span className="h-px flex-1 bg-ink/20" />
              </div>
              <ButtonLink href={secondary.href} variant="secondary" size="lg" className="w-full">
                {secondary.label}
              </ButtonLink>
            </form>
          ) : (
            <div className="mt-9 flex flex-wrap gap-3">
              <ButtonLink href={primary.href} variant="dark" size="lg" arrow>
                {primary.label}
              </ButtonLink>
              <ButtonLink href={secondary.href} variant="secondary" size="lg">
                {secondary.label}
              </ButtonLink>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
