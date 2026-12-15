import { homeAi } from "@/content/home";
import type { IconName } from "@/lib/icons";
import { FeatureSplit } from "@/components/sections/FeatureSplit";
import { ProductFrame } from "@/components/ui/ProductFrame";
import { Section } from "@/components/ui/Section";

type AiFeatureLink = { name: string; path: string; description: string; icon: IconName };

/**
 * AI and automation overview (Template A, section 7): an assistant interface
 * preview beside the copy and a list of live AI feature pages.
 */
export function AiOverview({
  features,
  categoryPath,
  tone = "paper",
}: {
  features: readonly AiFeatureLink[];
  /** AI & Automation overview path, or null when that page is not live. */
  categoryPath: string | null;
  tone?: "paper" | "white" | "sand";
}) {
  return (
    <Section tone={tone} labelledBy="home-ai-heading">
      <FeatureSplit
        id="home-ai-heading"
        as="h2"
        eyebrow={homeAi.eyebrow}
        title={homeAi.title}
        description={homeAi.description}
        visual={<ProductFrame mock="assistant" label="AI assistant interface preview" />}
        items={features.map((feature) => ({ icon: feature.icon, label: feature.name, href: feature.path, text: `— ${feature.description}` }))}
        action={categoryPath ? { label: homeAi.exploreLabel, href: categoryPath } : undefined}
      />
    </Section>
  );
}
