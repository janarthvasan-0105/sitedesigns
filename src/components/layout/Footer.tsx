import { cacheLife } from "next/cache";
import Link from "next/link";
import { ChevronDown } from "lucide-react";
import { footerColumns, footerLegalLinks } from "@/content/navigation";
import { site } from "@/content/site";
import { CookiePreferencesButton } from "./CookieConsent";
import { LogoMark } from "./Logo";

/** Cached at build/revalidation time (Cache Components disallows uncached `new Date()` in render). */
async function currentYear() {
  "use cache";
  cacheLife("days");
  return new Date().getFullYear();
}

// Footer type: 14px everywhere (16px from 1920) on a 34px row rhythm (16px gaps).
const linkClass = "type-small text-ink underline-offset-4 hover:underline";
const legalClass = "type-small text-muted underline-offset-4 hover:text-ink hover:underline";

/**
 * Global footer (handoff section 5), set on the canvas below the content panel
 * and sized like a page section of its own: a very large mark and generous
 * columns.
 * - Brand area: large mark, description and (when configured) social links.
 * - Six link columns: four per row from lg (3 on tablets), accordion groups on mobile.
 * - Bottom-bar content (copyright, legal links, cookie preferences): under the
 *   brand area on large screens, after the link groups on smaller ones.
 *
 * Gutters follow the canvas edge, not the page container: 56px + 3.33vw
 * (104px at 1440px, 120px at 1920px) from lg up.
 */
export async function Footer() {
  const year = await currentYear();

  return (
    <footer className="bg-canvas text-ink" aria-labelledby="footer-heading">
      <h2 id="footer-heading" className="sr-only">
        Footer
      </h2>
      <div className="mx-auto grid w-full max-w-[2000px] gap-12 px-5 pt-20 pb-16 md:gap-16 md:px-10 md:pt-28 md:pb-24 lg:grid-cols-[minmax(0,1fr)_minmax(0,2fr)] lg:grid-rows-[auto_1fr] lg:gap-x-16 lg:gap-y-14 lg:px-[calc(3.5rem+3.333vw)] lg:pt-34 lg:pb-36">
        {/* Brand area */}
        <div className="lg:col-start-1 lg:row-start-1">
          <Link href="/" aria-label={`${site.name} home`} className="inline-block rounded-lg">
            <LogoMark variant="glyph" className="size-32 text-ink md:size-56 lg:size-[19rem]" />
          </Link>
          <p className="mt-10 max-w-xs type-small text-ink-2">{site.description}</p>
          {site.social.length > 0 && (
            <ul className="mt-6 flex flex-wrap gap-x-6 gap-y-2" aria-label="Social media">
              {site.social.map((s) => (
                <li key={s.href}>
                  <a href={s.href} rel="noopener noreferrer" target="_blank" className={linkClass}>
                    {s.label}
                  </a>
                </li>
              ))}
            </ul>
          )}
        </div>

        {/* Tablet and desktop: link columns */}
        <nav
          aria-label="Footer"
          className="hidden gap-x-8 gap-y-16 md:grid md:grid-cols-3 lg:col-start-2 lg:row-span-2 lg:row-start-1 lg:grid-cols-4 lg:gap-y-20 2xl:gap-x-16"
        >
          {footerColumns.map((column) => (
            <div key={column.title}>
              <h3 className="type-small font-bold tracking-normal text-ink">{column.title}</h3>
              <ul className="mt-4 space-y-4">
                {column.links.map((link) => (
                  <li key={link.href}>
                    <Link href={link.href} className={linkClass}>
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </nav>

        {/* Mobile: accordion groups */}
        <nav aria-label="Footer" className="divide-y divide-ink/15 border-y border-ink/15 md:hidden">
          {footerColumns.map((column) => (
            <details key={column.title} className="group">
              <summary className="flex items-center justify-between py-5 type-body font-bold">
                {column.title}
                <ChevronDown aria-hidden="true" className="size-5 text-ink-2 transition-transform duration-200 group-open:rotate-180" />
              </summary>
              <ul className="space-y-4 pb-6">
                {column.links.map((link) => (
                  <li key={link.href}>
                    <Link href={link.href} className={linkClass}>
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </details>
          ))}
        </nav>

        {/* Bottom bar: copyright, legal links and cookie preferences */}
        <div className="lg:col-start-1 lg:row-start-2">
          <p className="type-small font-bold text-ink">
            © {year} {site.name}. All rights reserved.
          </p>
          <ul className="mt-4 flex flex-wrap gap-x-6 gap-y-3 lg:flex-col lg:gap-y-4">
            {footerLegalLinks.map((link) => (
              <li key={link.href}>
                <Link href={link.href} className={legalClass}>
                  {link.label}
                </Link>
              </li>
            ))}
            <li>
              <CookiePreferencesButton className={legalClass} />
            </li>
          </ul>
        </div>
      </div>
    </footer>
  );
}
