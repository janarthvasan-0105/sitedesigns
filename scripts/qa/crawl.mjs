// Site QA crawler: links, anchors, h1s, metadata, duplicates and banned content.
// Usage: node scripts/qa/crawl.mjs [baseUrl]   (serve a production build first)
const base = process.argv[2] ?? "http://localhost:3123";
const origin = new URL(base).origin;

const sitemapXml = await (await fetch(`${base}/sitemap.xml`)).text();
const sitemapUrls = [...sitemapXml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => new URL(m[1]).pathname);

const pages = new Map(); // path -> {status, html}
const queue = new Set(["/", ...sitemapUrls]);
const linkSources = new Map(); // target -> Set(source)
const issues = [];

async function load(path) {
  if (pages.has(path)) return pages.get(path);
  const res = await fetch(origin + path, { redirect: "manual" });
  const html = res.status === 200 ? await res.text() : "";
  const page = { status: res.status, location: res.headers.get("location"), html };
  pages.set(path, page);
  return page;
}

const decode = (s) => s.replace(/&amp;/g, "&").replace(/&#x27;/g, "'").replace(/&quot;/g, '"').replace(/&lt;/g, "<").replace(/&gt;/g, ">").replace(/&#39;/g, "'");

function extractLinks(html) {
  return [...html.matchAll(/<a\b[^>]*\bhref="([^"]*)"/g)].map((m) => decode(m[1]));
}

// Crawl breadth-first over internal links.
const seen = new Set();
let frontier = [...queue];
while (frontier.length) {
  const next = [];
  await Promise.all(
    frontier.map(async (path) => {
      if (seen.has(path)) return;
      seen.add(path);
      const page = await load(path);
      if (page.status !== 200) return;
      for (const href of extractLinks(page.html)) {
        if (href === "#" || href === "") issues.push(`EMPTY_HREF on ${path}: "${href}"`);
        if (/^(https?:)?\/\//.test(href) && !href.startsWith(origin)) continue;
        if (/^(mailto|tel):/.test(href)) continue;
        const url = new URL(href, origin + path);
        const target = url.pathname;
        if (!linkSources.has(url.pathname + url.hash)) linkSources.set(url.pathname + url.hash, new Set());
        linkSources.get(url.pathname + url.hash).add(path);
        if (!seen.has(target)) next.push(target);
      }
    }),
  );
  frontier = [...new Set(next)];
}

// Link status and anchors.
for (const [target, sources] of linkSources) {
  const [path, hash] = target.split("#");
  const page = await load(path);
  const from = [...sources].slice(0, 3).join(", ");
  if (page.status === 308 || page.status === 307) {
    issues.push(`REDIRECT ${page.status} ${path} -> ${page.location} (linked from ${from})`);
    continue;
  }
  if (page.status !== 200) {
    issues.push(`BROKEN ${page.status} ${path} (linked from ${from})`);
    continue;
  }
  if (hash && !new RegExp(`\\bid="${hash}"`).test(page.html)) issues.push(`MISSING_ANCHOR ${path}#${hash} (linked from ${from})`);
}

// Per-page checks.
const titles = new Map();
const descriptions = new Map();
for (const [path, page] of pages) {
  if (page.status !== 200 || !page.html) continue;
  const html = page.html;
  const body = html.replace(/<script[\s\S]*?<\/script>/g, "");
  const h1s = (body.match(/<h1\b/g) ?? []).length;
  if (h1s !== 1) issues.push(`H1_COUNT ${h1s} on ${path}`);
  const title = decode(html.match(/<title>([^<]*)<\/title>/)?.[1] ?? "");
  const desc = decode(html.match(/<meta name="description" content="([^"]*)"/)?.[1] ?? "");
  const canonical = html.match(/<link rel="canonical" href="([^"]*)"/)?.[1];
  const robots = html.match(/<meta name="robots" content="([^"]*)"/)?.[1] ?? "";
  if (!title) issues.push(`NO_TITLE ${path}`);
  if (!desc && !path.startsWith("/internal")) issues.push(`NO_DESCRIPTION ${path}`);
  if (!canonical && !path.startsWith("/internal")) issues.push(`NO_CANONICAL ${path}`);
  if (canonical && new URL(canonical).pathname !== path) issues.push(`CANONICAL_MISMATCH ${path} -> ${canonical}`);
  if (title.length > 70) issues.push(`LONG_TITLE (${title.length}) ${path}: ${title}`);
  if (!robots.includes("noindex")) {
    titles.set(title, [...(titles.get(title) ?? []), path]);
    descriptions.set(desc, [...(descriptions.get(desc) ?? []), path]);
  }
  const text = body.replace(/<[^>]+>/g, " ");
  for (const [label, re] of [
    // "Developer Resources" is a spec-mandated Integrations menu item; anything else is out of scope.
    ["RESOURCES_MENTION", /(?<!developer )\bresources\b/i],
    ["RAW_TODO", /TODO:/],
    ["APOLLO_MENTION", /apollo/i],
    ["LOREM", /lorem ipsum/i],
    ["UNDEFINED_TEXT", /\bundefined\b|\[object Object\]|\bNaN\b/],
  ]) {
    const m = text.match(re);
    if (m) {
      const i = text.search(re);
      issues.push(`${label} on ${path}: "…${text.slice(Math.max(0, i - 50), i + 60).replace(/\s+/g, " ")}…"`);
    }
  }
  // heading level skips
  const levels = [...body.matchAll(/<h([1-6])\b/g)].map((m) => Number(m[1]));
  for (let i = 1; i < levels.length; i++) {
    if (levels[i] > levels[i - 1] + 1) {
      issues.push(`HEADING_SKIP h${levels[i - 1]}->h${levels[i]} on ${path}`);
      break;
    }
  }
  // duplicate ids
  const ids = [...body.matchAll(/\sid="([^"]+)"/g)].map((m) => m[1]);
  const dupes = ids.filter((id, i) => ids.indexOf(id) !== i);
  if (dupes.length) issues.push(`DUP_IDS on ${path}: ${[...new Set(dupes)].slice(0, 5).join(", ")}`);
  // images without alt
  for (const img of body.match(/<img\b[^>]*>/g) ?? []) if (!/\balt=/.test(img)) issues.push(`IMG_NO_ALT on ${path}`);
}
for (const [title, paths] of titles) if (paths.length > 1) issues.push(`DUP_TITLE "${title}": ${paths.join(", ")}`);
for (const [description, paths] of descriptions) if (paths.length > 1) issues.push(`DUP_DESCRIPTION "${description.slice(0, 60)}…": ${paths.join(", ")}`);

// Pages in sitemap but not reachable via links, and vice versa.
const linkedPaths = new Set([...linkSources.keys()].map((k) => k.split("#")[0]));
const orphanInSitemap = sitemapUrls.filter((p) => !linkedPaths.has(p) && p !== "/");
const ok = [...pages.values()].filter((p) => p.status === 200).length;

console.log(`Sitemap URLs: ${sitemapUrls.length}; pages fetched: ${pages.size}; 200 OK: ${ok}; distinct internal link targets: ${linkSources.size}`);
console.log(`Sitemap pages with no inbound link: ${orphanInSitemap.length ? orphanInSitemap.join(", ") : "none"}`);
const draftPages = [...pages].filter(([, p]) => p.html.includes("Content needed")).map(([path]) => path);
console.log(`Pages showing "Content needed" draft markers: ${draftPages.length}`);
console.log(`Issues: ${issues.length}`);
const grouped = {};
for (const issue of issues) (grouped[issue.split(" ")[0]] ??= []).push(issue);
for (const [kind, list] of Object.entries(grouped)) {
  console.log(`\n## ${kind} (${list.length})`);
  for (const line of [...new Set(list)].slice(0, 25)) console.log(line);
}
