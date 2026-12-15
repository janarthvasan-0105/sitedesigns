import { site } from "@/content/site";
import type { Block } from "@/content/types";
import { FeatureCard, LinkRow } from "@/components/ui/Cards";
import { Copy } from "@/components/ui/Copy";
import { tintAt } from "@/components/ui/Icon";
import { FAQList } from "@/components/ui/FAQ";
import { Placeholder, StatPlaceholders } from "@/components/ui/Placeholder";
import { Section, SectionHeading } from "@/components/ui/Section";
import { CheckList, Steps } from "@/components/ui/Steps";
import { LeadForm } from "@/components/forms/LeadForm";
import { isLive } from "@/content/registry";
import { cn } from "@/lib/cn";

type BlockTone = "white" | "sand";

/** Id of the h2 rendered for the block at `index`. Use it for in-page jump links. */
export function blockHeadingId(index: number) {
  return `block-${index}-heading`;
}

/** Whether a block renders anything. A links block whose destinations are all planned renders nothing (rule 10). */
export function blockRenders(block: Block) {
  return block.type !== "links" || block.items.some((item) => /^https?:/.test(item.href) || isLive(item.href));
}

/**
 * Background tone for each block (null when the block renders nothing).
 * Tones alternate over rendered blocks only, so neighbours never share a background.
 */
export function blockTones(blocks: readonly Block[], startTone: BlockTone = "white"): (BlockTone | null)[] {
  let rendered = 0;
  return blocks.map((block) => {
    if (!blockRenders(block)) return null;
    const tone: BlockTone = (rendered % 2 === 0) === (startTone === "white") ? "white" : "sand";
    rendered += 1;
    return tone;
  });
}

/**
 * Renders the content blocks of company, trust, developer and support pages
 * (Templates G and H) with the shared design system. Sections alternate
 * backgrounds for rhythm.
 */
export function BlockRenderer({ blocks, startTone = "white" }: { blocks: readonly Block[]; startTone?: BlockTone }) {
  const tones = blockTones(blocks, startTone);
  return (
    <>
      {blocks.map((block, index) => {
        const tone = tones[index];
        return tone ? <BlockSection key={`${block.type}-${index}`} block={block} tone={tone} index={index} /> : null;
      })}
    </>
  );
}

function BlockSection({ block, tone, index }: { block: Block; tone: BlockTone; index: number }) {
  const headingId = blockHeadingId(index);
  const compact = "py-16 md:py-20";

  switch (block.type) {
    case "prose":
      return (
        <Section tone={tone} className={compact} labelledBy={block.title ? headingId : undefined}>
          <div className="mx-auto max-w-3xl">
            {block.title && <SectionHeading id={headingId} title={block.title} />}
            <div className="prose-page mt-2">
              {block.paragraphs.map((p) => (
                <p key={p}>
                  <Copy>{p}</Copy>
                </p>
              ))}
            </div>
          </div>
        </Section>
      );

    case "cards":
      return (
        <Section tone={tone} className={compact} labelledBy={headingId}>
          <SectionHeading id={headingId} title={block.title} description={block.intro} />
          <div className={cn("mt-10 grid gap-4 sm:grid-cols-2", block.items.length % 3 === 0 ? "lg:grid-cols-3" : "lg:grid-cols-4")}>
            {block.items.map((item, i) => (
              <FeatureCard
                key={item.title}
                icon={item.icon}
                tint={tintAt(i)}
                title={item.title}
                description={item.body}
              />
            ))}
          </div>
        </Section>
      );

    case "checklist":
      return (
        <Section tone={tone} className={compact} labelledBy={headingId}>
          <div className="grid gap-10 lg:grid-cols-[1fr_1.2fr]">
            <SectionHeading id={headingId} title={block.title} description={block.intro} />
            <CheckList items={block.items} className="rounded-[var(--radius-panel)] border border-line bg-white p-8" />
          </div>
        </Section>
      );

    case "steps":
      return (
        <Section tone={tone} className={compact} labelledBy={headingId}>
          <SectionHeading id={headingId} title={block.title} description={block.intro} />
          <Steps items={block.items} className={cn("mt-10", block.items.length === 3 && "lg:grid-cols-3")} />
        </Section>
      );

    case "links": {
      // Never render links to planned pages (handoff rule 10).
      const items = block.items.filter((item) => /^https?:/.test(item.href) || isLive(item.href));
      if (items.length === 0) return null;
      return (
        <Section tone={tone} className={compact} labelledBy={headingId}>
          <SectionHeading id={headingId} title={block.title} description={block.intro} />
          <div className="mt-8 grid gap-3 md:grid-cols-2">
            {items.map((item) => (
              <LinkRow key={item.href} href={item.href} title={item.label} description={item.description} />
            ))}
          </div>
        </Section>
      );
    }

    case "placeholder":
      return (
        <Section tone={tone} className={compact} labelledBy={headingId}>
          <SectionHeading id={headingId} title={block.title} />
          <Placeholder className="mt-8" label={block.label} note={block.note} />
        </Section>
      );

    case "people":
      return (
        <Section tone={tone} className={compact} labelledBy={headingId}>
          <SectionHeading id={headingId} title={block.title} description={block.intro} />
          <ul className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {Array.from({ length: block.count }, (_, i) => (
              <li key={i} className="rounded-[var(--radius-card)] border-2 border-dashed border-line-strong bg-white/60 p-6">
                <span aria-hidden="true" className="block aspect-[4/3] rounded-2xl bg-sand-2" />
                <p className="mt-5 font-semibold text-ink-2">Name</p>
                <p className="type-small text-muted">Title</p>
                <p className="mt-3 type-small text-muted">Approved short bio.</p>
              </li>
            ))}
          </ul>
        </Section>
      );

    case "stats":
      return (
        <Section tone={tone} className={compact} labelledBy={headingId}>
          <SectionHeading id={headingId} title={block.title} />
          <div className="mt-10">
            <StatPlaceholders labels={block.labels} />
          </div>
        </Section>
      );

    case "faq":
      return (
        <Section tone={tone} className={compact} labelledBy={headingId}>
          <div className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr]">
            <SectionHeading id={headingId} title={block.title} size="large" />
            <FAQList items={block.items} />
          </div>
        </Section>
      );

    case "form":
      return (
        <Section tone={tone} className={compact} labelledBy={headingId}>
          <div className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr]">
            <SectionHeading id={headingId} title={block.title} description={block.intro} />
            <LeadForm variant={block.variant} endpoint={site.forms.endpoint} />
          </div>
        </Section>
      );
  }
}
