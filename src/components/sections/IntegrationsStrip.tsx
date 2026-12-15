import Link from "next/link";
import { popularIntegrations } from "@/content/integrations";
import { ArrowLink } from "@/components/ui/Button";
import { IntegrationLogo } from "@/components/ui/IntegrationTile";
import { Section, SectionHeading } from "@/components/ui/Section";
import { cn } from "@/lib/cn";

/** "Works with your stack" section linking to popular integrations. */
export function IntegrationsStrip({
  title = "Works with the tools your team already uses",
  description = "Connect your CRM, mailboxes and workflow tools, or build your own integration with the API, webhooks and MCP.",
  tone = "sand",
}: {
  title?: string;
  description?: string;
  tone?: "paper" | "sand" | "white";
}) {
  return (
    <Section tone={tone} labelledBy="integrations-strip-heading">
      <div className="grid items-center gap-12 lg:grid-cols-[1fr_1.15fr] lg:gap-20">
        <div>
          <SectionHeading id="integrations-strip-heading" eyebrow="Integrations" title={title} description={description} />
          <div className="mt-8 flex flex-wrap gap-x-8 gap-y-3">
            <ArrowLink href="/integrations/" className="min-h-10">
              Explore integrations
            </ArrowLink>
            <ArrowLink href="/developers/" className="min-h-10">
              For developers
            </ArrowLink>
          </div>
        </div>
        <div className={cn("rounded-2xl p-3 sm:p-6", tone === "sand" ? "bg-white" : "bg-sand-2")}>
          <ul className="grid grid-cols-2 gap-2 sm:grid-cols-4 sm:gap-3">
            {popularIntegrations.map((integration) => (
              <li key={integration.slug}>
                <Link
                  href={integration.path}
                  className={cn(
                    "flex h-full flex-col items-center justify-center gap-3 rounded-xl p-5 text-center type-small text-ink transition-colors",
                    tone === "sand" ? "bg-sand hover:bg-sand-2" : "bg-white hover:bg-paper",
                  )}
                >
                  <IntegrationLogo monogram={integration.monogram} tint={integration.tint} size="lg" />
                  {integration.name}
                </Link>
              </li>
            ))}
          </ul>
          <div aria-hidden="true" className="bg-spectrum mt-3 h-1.5 rounded-full sm:mt-6" />
        </div>
      </div>
    </Section>
  );
}
