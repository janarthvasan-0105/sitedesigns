import type { Metadata, Viewport } from "next";
import { Hanken_Grotesk, Newsreader, Space_Mono } from "next/font/google";
import { AnnouncementBar } from "@/components/layout/AnnouncementBar";
import { ChatWidget } from "@/components/layout/ChatWidget";
import { CookieConsent } from "@/components/layout/CookieConsent";
import { Footer } from "@/components/layout/Footer";
import { Header } from "@/components/layout/Header";
import { site } from "@/content/site";
import "./globals.css";

/*
 * Free Google Fonts chosen to match the reference site's commercial faces in
 * proportions (x-height, cap height and text width measured side by side).
 * The type scale that goes with them lives in globals.css (type-* utilities).
 */

/** Body and interface text: a neo-grotesk with the reference body face's width and x-height. */
const hanken = Hanken_Grotesk({
  variable: "--font-hanken",
  subsets: ["latin"],
  display: "swap",
});

/** Uppercase labels and kickers: plain zeros, same cap height and character width as the reference mono. */
const spaceMono = Space_Mono({
  variable: "--font-space-mono",
  subsets: ["latin"],
  weight: ["400", "700"],
  display: "swap",
});

/** Serif display face for headlines, set at weight 400 (optical sizes follow the font size). */
const newsreader = Newsreader({
  variable: "--font-newsreader",
  subsets: ["latin"],
  axes: ["opsz"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: site.name,
    template: `%s | ${site.name}`,
  },
  description: site.description,
  applicationName: site.name,
  openGraph: {
    type: "website",
    siteName: site.name,
  },
  twitter: {
    card: "summary_large_image",
  },
};

export const viewport: Viewport = {
  themeColor: "#ccc9c6",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${hanken.variable} ${spaceMono.variable} ${newsreader.variable}`}>
      <body className="flex min-h-dvh flex-col">
        <a
          href="#main"
          className="sr-only z-[100] rounded-lg bg-ink px-4 py-2 font-semibold text-white focus:not-sr-only focus:fixed focus:top-3 focus:left-3"
        >
          Skip to content
        </a>
        <AnnouncementBar />
        <Header />
        {/* Sections render on a white rounded panel over the canvas (see .page-panel in globals.css). */}
        <main id="main" className="page-panel flex flex-1 flex-col">
          {children}
        </main>
        <Footer />
        <CookieConsent />
        {site.flags.chatWidget && <ChatWidget />}
      </body>
    </html>
  );
}
