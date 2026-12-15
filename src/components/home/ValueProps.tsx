import type { HomeValueProp } from "@/content/home";
import type { ProductMock } from "@/content/types";
import type { IconName } from "@/lib/icons";
import { FeatureSplit } from "@/components/sections/FeatureSplit";
import { ProductFrame } from "@/components/ui/ProductFrame";
import { cn } from "@/lib/cn";

export type ValuePropItem = HomeValueProp & {
  /** Live platform category links, resolved by the template. */
  links: readonly { name: string; path: string; icon: IconName; tagline: string }[];
  /** Product preview shown beside the copy. */
  mock: ProductMock;
};

/**
 * Key value propositions (Template A, section 4): one alternating split row
 * per proposition, each with a product preview and links to the relevant
 * platform categories.
 */
export function ValueProps({ items, className }: { items: readonly ValuePropItem[]; className?: string }) {
  return (
    <div className={cn("space-y-24 md:space-y-32", className)}>
      {items.map((item, index) => (
        <FeatureSplit
          key={item.id}
          id={`home-value-${item.id}`}
          eyebrow={`${String(index + 1).padStart(2, "0")} / ${item.verb}`}
          title={item.title}
          description={item.description}
          visual={<ProductFrame mock={item.mock} label={`${item.verb} interface preview`} />}
          items={item.links.map((link) => ({ icon: link.icon, label: link.name, href: link.path, text: `— ${link.tagline}` }))}
          action={item.links[0] ? { label: `Explore ${item.links[0].name}`, href: item.links[0].path } : undefined}
          reverse={index % 2 === 1}
        />
      ))}
    </div>
  );
}
