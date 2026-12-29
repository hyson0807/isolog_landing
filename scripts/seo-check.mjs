// Crawls every sitemap URL of a running site and checks the SEO basics.
//   npm run build && npm run preview   then   npm run seo:check [base URL]
// Exits 1 on errors. Warnings are advice.
const SITE = "https://isolog.app";
const BASE = (process.argv[2] ?? "http://localhost:3000").replace(/\/$/, "");
const errors = [];
const warnings = [];
const err = (path, msg) => errors.push(`${path}  ${msg}`);
const warn = (path, msg) => warnings.push(`${path}  ${msg}`);

const get = async (path) => {
  const res = await fetch(BASE + path, { redirect: "manual" });
  return { status: res.status, type: res.headers.get("content-type") ?? "", text: await res.text() };
};
const decode = (s) =>
  s.replace(/&amp;/g, "&").replace(/&quot;/g, '"').replace(/&#x27;/g, "'").replace(/&lt;/g, "<").replace(/&gt;/g, ">");
const meta = (html, key) => {
  const tag = html.match(new RegExp(`<meta (?:name|property)="${key}" content="([^"]*)"`));
  return tag ? decode(tag[1]) : "";
};
const toPath = (url) => new URL(url, SITE).pathname;

const sitemap = await get("/sitemap.xml");
const paths = [...sitemap.text.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => toPath(m[1]));
if (paths.length === 0) err("/sitemap.xml", "no URLs");
if (!(await get("/robots.txt")).text.includes(`${SITE}/sitemap.xml`)) err("/robots.txt", "sitemap line missing");
if ((await get("/this-page-does-not-exist")).status !== 404) err("404", "unknown URL does not return 404");

const pages = new Map(
  await Promise.all(paths.map(async (p) => [p, await get(p)])),
);
const inlinks = new Map(paths.map((p) => [p, new Set()]));
const seen = { title: new Map(), description: new Map() };
const targets = new Map(); // path -> Set of "#id" wanted, with one page that links there

for (const [path, { status, text: html }] of pages) {
  if (status !== 200) {
    err(path, `status ${status}`);
    continue;
  }
  const title = decode(html.match(/<title>([^<]*)<\/title>/)?.[1] ?? "");
  const description = meta(html, "description");
  if (!title) err(path, "no <title>");
  if (title.length > 65) warn(path, `title is ${title.length} characters`);
  if (description.length < 70 || description.length > 160) warn(path, `description is ${description.length} characters`);
  for (const [kind, value] of Object.entries({ title, description })) {
    if (seen[kind].has(value)) err(path, `same ${kind} as ${seen[kind].get(value)}`);
    seen[kind].set(value, path);
  }

  const canonical = html.match(/<link rel="canonical" href="([^"]+)"/)?.[1];
  if (!canonical || canonical.replace(/\/$/, "") !== (SITE + path).replace(/\/$/, "")) err(path, `canonical is ${canonical}`);
  if (/noindex/.test(meta(html, "robots"))) err(path, "noindex page in sitemap");
  const h1 = html.match(/<h1[\s>]/g)?.length ?? 0;
  if (h1 !== 1) err(path, `${h1} h1 elements`);

  for (const key of ["og:title", "og:description", "og:image", "og:url", "og:site_name", "twitter:card", "twitter:title", "twitter:image"])
    if (!meta(html, key)) err(path, `${key} missing`);
  if (meta(html, "og:title") !== meta(html, "twitter:title")) err(path, "twitter:title differs from og:title");
  const image = await fetch(BASE + new URL(meta(html, "og:image"), SITE).pathname);
  if (!image.ok || !image.headers.get("content-type")?.startsWith("image/")) err(path, "og:image does not load");

  for (const [, json] of html.matchAll(/<script type="application\/ld\+json">(.*?)<\/script>/gs)) {
    try {
      for (const node of JSON.parse(json)["@graph"] ?? []) {
        if (!node["@type"]) err(path, "JSON-LD node without @type");
        const img = node["@type"] === "Article" && node.image;
        if (img && !(await fetch(BASE + toPath(img))).ok) err(path, `Article image does not load: ${img}`);
      }
    } catch {
      err(path, "JSON-LD does not parse");
    }
  }
  if (/\]\((\/|src:)|\*\*/.test(html.replace(/<script.*?<\/script>/gs, ""))) err(path, "raw link or bold markup in text");
  for (const [tag] of html.matchAll(/<img [^>]*>/g)) if (!/ alt=/.test(tag)) err(path, "img without alt");

  // Only links in <main> count as inlinks; header and footer link everywhere.
  const main = html.match(/<main[\s\S]*<\/main>/)?.[0] ?? "";
  for (const [scope, isMain] of [[html, false], [main, true]])
    for (const [, href] of scope.matchAll(/<a [^>]*href="(\/[^"]*)"/g)) {
      const [to, id] = decode(href).split("#");
      if (!targets.has(to)) targets.set(to, new Map());
      if (id) targets.get(to).set(id, path);
      if (isMain && to !== path) inlinks.get(to)?.add(path);
    }
}

for (const [to, ids] of targets) {
  const page = pages.get(to) ?? (await get(to));
  if (page.status !== 200) err(to, `linked but returns ${page.status}`);
  for (const [id, from] of ids) if (!page.text.includes(`id="${id}"`)) err(from, `link to missing anchor ${to}#${id}`);
}
for (const [path, from] of inlinks)
  if (path.startsWith("/guides/") && from.size < 4) warn(path, `only ${from.size} pages link here`);

console.log(`Checked ${pages.size} pages at ${BASE}`);
console.log("\nPages linking in from body content:");
for (const [path, from] of [...inlinks].sort((a, b) => b[1].size - a[1].size)) console.log(`  ${String(from.size).padStart(2)}  ${path}`);
if (warnings.length) console.log(`\nWarnings (${warnings.length}):\n  ${warnings.join("\n  ")}`);
if (errors.length) console.log(`\nErrors (${errors.length}):\n  ${errors.join("\n  ")}`);
else console.log("\nNo errors.");
process.exitCode = errors.length ? 1 : 0;
