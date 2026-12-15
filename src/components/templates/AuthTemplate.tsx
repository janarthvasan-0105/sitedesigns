import Link from "next/link";
import type { ReactNode } from "react";
import { isLive } from "@/content/registry";
import { site } from "@/content/site";
import { authPanels } from "@/content/support";
import { cn } from "@/lib/cn";
import { AuthForm, type AuthMode } from "@/components/auth/AuthForm";
import { LogoMark } from "@/components/layout/Logo";
import { FinalCTA } from "@/components/sections/FinalCTA";
import { ButtonLink } from "@/components/ui/Button";
import { Eyebrow } from "@/components/ui/Section";
import { CheckList } from "@/components/ui/Steps";

type CtaLink = { label: string; href: string };

const copy: Record<
  AuthMode,
  {
    eyebrow: string;
    title: string;
    lead: string;
    consentAction: string;
    /** Closing band, tailored so it doesn't repeat the form's own action. */
    cta: { title: string; description: string; primary: CtaLink; secondary: CtaLink };
  }
> = {
  login: {
    eyebrow: "Welcome back",
    title: `Log in to ${site.name}`,
    lead: "Use the email address and password for your account.",
    consentAction: "logging in",
    cta: {
      title: "Need help with your account?",
      description: "Browse guides and answers in the Help Centre, or send a request to the support team.",
      primary: { label: "Contact support", href: "/support/#contact" },
      secondary: { label: "Visit the Help Centre", href: "/help/" },
    },
  },
  signup: {
    eyebrow: "Get started",
    title: `Create your ${site.name} account`,
    lead: "Tell us a little about yourself to set up your workspace.",
    consentAction: "creating an account",
    cta: {
      title: "Prefer a guided tour first?",
      description: "Book a demo to see the platform with a product specialist, or talk to sales about what your team needs.",
      primary: { label: "Book a demo", href: "/book-demo/" },
      secondary: { label: "Contact sales", href: "/contact-sales/" },
    },
  },
};

/** The closing band, with each link kept only while its page is live (handoff rule 10). */
function closingCta(cta: (typeof copy)[AuthMode]["cta"]) {
  return isLive(cta.primary.href) && isLive(cta.secondary.href) ? cta : null;
}

const textLink = "font-semibold text-ink underline underline-offset-2 hover:text-brand-700";

/** Link to a legal page, or plain text if that page isn't live yet (handoff rule 10). */
function LegalLink({ href, children }: { href: string; children: ReactNode }) {
  return isLive(href) ? (
    <Link href={href} className={textLink}>
      {children}
    </Link>
  ) : (
    <span className="font-semibold text-ink">{children}</span>
  );
}

/** Decorative product hint for the brand panel. Hidden from assistive technology. */
function PanelVisual() {
  const rows = [
    { tint: "bg-tint-orange", name: "w-2/5", role: "w-1/3", pill: "bg-brand-500/90" },
    { tint: "bg-tint-violet", name: "w-1/2", role: "w-1/4", pill: "bg-white/25" },
    { tint: "bg-tint-mint", name: "w-1/3", role: "w-2/5", pill: "bg-white/25" },
  ];
  return (
    <div aria-hidden="true" className="hidden rounded-[var(--radius-card)] bg-ink-soft p-4 ring-1 ring-white/10 sm:block">
      <div className="flex items-center gap-2 border-b border-white/10 pb-3">
        <span className="h-2.5 w-24 rounded-full bg-white/30" />
        <span className="ml-auto h-6 w-16 rounded-full bg-white/10" />
      </div>
      <ul className="mt-3 space-y-3">
        {rows.map((row, i) => (
          <li key={i} className="flex items-center gap-3">
            <span className={cn("size-8 shrink-0 rounded-full", row.tint)} />
            <span className="flex-1 space-y-1.5">
              <span className={cn("block h-2.5 rounded-full bg-white/40", row.name)} />
              <span className={cn("block h-2 rounded-full bg-white/15", row.role)} />
            </span>
            <span className={cn("h-5 w-12 rounded-full", row.pill)} />
          </li>
        ))}
      </ul>
    </div>
  );
}

/**
 * Login and signup pages (/login/, /signup/): a split layout with the form
 * card on the left and an ink brand panel on the right, then a closing band
 * tailored to the page (support for login, a demo or sales for signup).
 *
 * When site.links.appLogin / appSignup is set, the card links to the real
 * application. Until then it shows a clearly marked placeholder form that sends nothing.
 */
export function AuthTemplate({ mode }: { mode: AuthMode }) {
  const text = copy[mode];
  const panel = authPanels[mode];
  const appUrl = mode === "login" ? site.links.appLogin : site.links.appSignup;
  const consentId = `${mode}-consent`;
  const cta = closingCta(text.cta);

  return (
    <>
      {/* FinalCTA, when shown, is its own panel below this one (see .final-cta in globals.css). */}
      <section aria-labelledby="auth-heading" className="relative py-10 md:py-16">
        <div className="container-page relative grid gap-6 lg:grid-cols-2 lg:gap-8">
          {/* Form card */}
          <div className="rounded-[var(--radius-panel)] border border-line bg-white px-5 py-8 sm:px-10 sm:py-12 lg:px-12 lg:py-14">
            <div className="mx-auto max-w-md">
              <Eyebrow>{text.eyebrow}</Eyebrow>
              <h1 id="auth-heading" className="mt-4 type-display-4">
                {text.title}
              </h1>
              <p className="mt-3 leading-relaxed text-muted">{text.lead}</p>

              {appUrl ? (
                <ButtonLink href={appUrl} size="lg" arrow newTab={false} className="mt-8 w-full">
                  Continue to the app
                </ButtonLink>
              ) : (
                <AuthForm mode={mode} describedBy={consentId} className="mt-8" />
              )}

              <p id={consentId} className="mt-6 type-small text-muted">
                By {text.consentAction}, you agree to the <LegalLink href="/terms/">Terms of Service</LegalLink> and acknowledge
                the <LegalLink href="/privacy-policy/">Privacy Policy</LegalLink>.
              </p>

              <div className="mt-8 space-y-2 border-t border-line pt-6 type-small text-muted">
                {mode === "login" ? (
                  <>
                    <p>
                      New to {site.name}?{" "}
                      <Link href="/signup/" className={textLink}>
                        Create an account
                      </Link>
                    </p>
                    {isLive("/support/") && (
                      <p>
                        Trouble signing in?{" "}
                        <Link href="/support/#contact" className={textLink}>
                          Contact support
                        </Link>
                      </p>
                    )}
                  </>
                ) : (
                  <>
                    <p>
                      Already have an account?{" "}
                      <Link href="/login/" className={textLink}>
                        Log in
                      </Link>
                    </p>
                    {/* The closing band offers the demo; only repeat it here when that band is not shown. */}
                    {!cta && isLive("/book-demo/") && (
                      <p>
                        Want a guided tour first?{" "}
                        <Link href="/book-demo/" className={textLink}>
                          Book a demo
                        </Link>
                      </p>
                    )}
                  </>
                )}
              </div>
            </div>
          </div>

          {/* Brand panel */}
          <div className="on-dark relative flex overflow-hidden rounded-[var(--radius-panel)] bg-ink px-6 py-10 text-white sm:px-10 sm:py-12 lg:px-12 lg:py-14">
            <div className="relative flex w-full flex-col">
              <p className="flex items-center gap-2.5">
                <LogoMark />
                <span className="text-[21px] leading-none font-medium tracking-[-0.03em]">{site.name}</span>
              </p>
              <h2 className="mt-10 max-w-md type-display-4">{panel.title}</h2>
              <CheckList dark items={panel.points} className="mt-8 max-w-md" />
              <div className="mt-10 lg:mt-auto lg:pt-12">
                <PanelVisual />
              </div>
            </div>
          </div>
        </div>
      </section>

      {cta && <FinalCTA title={cta.title} description={cta.description} primary={cta.primary} secondary={cta.secondary} />}
    </>
  );
}
