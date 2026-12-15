import type { Metadata } from "next";
import { ArrowLink, ButtonLink } from "@/components/ui/Button";

export const metadata: Metadata = {
  title: "Page not found",
  robots: { index: false, follow: true },
};

export default function NotFound() {
  return (
    <section className="py-24 md:py-36">
      <div className="container-page max-w-2xl text-center">
        <p className="kicker">Error 404</p>
        <h1 className="mt-6 type-display-1">This page isn&apos;t available</h1>
        <p className="mt-5 type-intro text-ink-2">The page may have moved, or it hasn&apos;t been published yet.</p>
        <div className="mt-9 flex flex-wrap justify-center gap-3">
          <ButtonLink href="/" arrow>
            Go to the homepage
          </ButtonLink>
          <ButtonLink href="/sitemap/" variant="secondary">
            View the sitemap
          </ButtonLink>
        </div>
        <ArrowLink href="/support/" className="mt-8">
          Contact support
        </ArrowLink>
      </div>
    </section>
  );
}
