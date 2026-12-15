import Link from "next/link";
import { getEntry, liveEntries, type PageEntry } from "@/content/registry";
import { site } from "@/content/site";
import { cn } from "@/lib/cn";
import { FinalCTA } from "@/components/sections/FinalCTA";
import { PageHero } from "@/components/sections/PageHero";
import { Section } from "@/components/ui/Section";

type TreeNode = { entry: PageEntry; children: TreeNode[] };

type Group = { section: PageEntry["section"]; slug: string; count: number; roots: TreeNode[] };

function slugify(text: string) {
  return text
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
}

/** The closest ancestor of `entry` in this group, skipping planned pages and pages from other sections. */
function nearestAncestor(entry: PageEntry, nodes: ReadonlyMap<string, TreeNode>) {
  for (let path = entry.parent; path; path = getEntry(path)?.parent) {
    const node = nodes.get(path);
    if (node) return node;
  }
  return undefined;
}

/**
 * Groups live pages by registry section (in registry order) and nests each
 * page under its nearest live ancestor in the same section. Every page appears once.
 */
function buildGroups(entries: readonly PageEntry[]): Group[] {
  const sections = [...new Set(entries.map((entry) => entry.section))];
  return sections.map((section) => {
    const inSection = entries.filter((entry) => entry.section === section);
    const nodes = new Map<string, TreeNode>(inSection.map((entry) => [entry.path, { entry, children: [] }]));
    const roots: TreeNode[] = [];
    for (const entry of inSection) {
      const node = nodes.get(entry.path);
      if (!node) continue;
      (nearestAncestor(entry, nodes)?.children ?? roots).push(node);
    }
    return { section, slug: slugify(section), count: inSection.length, roots };
  });
}

/** Layout for one level of the tree, chosen from the shape of its items. */
function listLayout(nodes: readonly TreeNode[], depth: number) {
  const branches = nodes.length > 1 && nodes.every((node) => node.children.length > 0);
  if (branches) return nodes.length === 4 ? "grid gap-8 sm:grid-cols-2 xl:grid-cols-4" : "grid gap-8 sm:grid-cols-2 lg:grid-cols-3";
  const leaves = nodes.every((node) => node.children.length === 0);
  if (leaves && nodes.length > 6 && depth <= 1) return "gap-x-8 sm:columns-2 lg:columns-3";
  return "";
}

function Tree({ nodes, depth }: { nodes: readonly TreeNode[]; depth: number }) {
  return (
    <ul className={cn(depth > 0 && "mt-3 border-l border-line pl-4 sm:pl-5", listLayout(nodes, depth))}>
      {nodes.map(({ entry, children }) => (
        <li key={entry.path} className={cn("break-inside-avoid", children.length > 0 ? "py-1.5" : "py-1")}>
          <Link
            href={entry.path}
            className={cn(
              "underline-offset-4 hover:underline",
              children.length > 0 || depth === 0 ? "font-semibold text-ink" : "type-body text-ink-2 hover:text-ink",
            )}
          >
            {entry.name}
          </Link>
          {children.length > 0 && <Tree nodes={children} depth={depth + 1} />}
        </li>
      ))}
    </ul>
  );
}

/** HTML sitemap (/sitemap/): every live page, grouped by section and nested by parent. */
export function SitemapTemplate() {
  const entries = liveEntries();
  const groups = buildGroups(entries);

  return (
    <>
      <PageHero
        path="/sitemap/"
        eyebrow="Sitemap"
        title="Every page, in one place."
        lead={`All ${entries.length} published pages on the ${site.name} website, grouped by section.`}
      />

      <Section tone="white">
        <nav aria-label="Sitemap sections">
          <ul className="flex flex-wrap gap-2">
            {groups.map((group) => (
              <li key={group.slug}>
                <a
                  href={`#sitemap-${group.slug}`}
                  className="inline-flex min-h-10 items-center gap-2 rounded-full border border-line bg-paper px-4 py-2 type-small font-semibold transition-colors hover:border-ink"
                >
                  {group.section}
                  <span className="rounded-full bg-white px-2 py-0.5 type-xs font-medium text-muted ring-1 ring-line">{group.count}</span>
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="mt-12">
          {groups.map((group) => (
            <section
              key={group.slug}
              id={`sitemap-${group.slug}`}
              aria-labelledby={`sitemap-${group.slug}-heading`}
              className="grid gap-6 border-t border-line py-10 md:py-12 lg:grid-cols-[220px_1fr] lg:gap-12"
            >
              <div className="lg:sticky lg:top-28 lg:self-start">
                <h2 id={`sitemap-${group.slug}-heading`} className="type-display-6">
                  {group.section}
                </h2>
                <p className="mt-1 type-small text-muted">
                  {group.count} {group.count === 1 ? "page" : "pages"}
                </p>
              </div>
              <Tree nodes={group.roots} depth={0} />
            </section>
          ))}
        </div>
      </Section>

      <FinalCTA />
    </>
  );
}
