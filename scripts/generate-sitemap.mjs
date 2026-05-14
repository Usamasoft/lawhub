import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const root = path.join(__dirname, "..");
const outDir = path.join(root, "out");
const contentDir = path.join(root, "content");

const baseUrl = (
  process.env.NEXT_PUBLIC_SITE_URL || "https://your-domain.com"
).replace(/\/$/, "");

function includeDrafts() {
  return process.env.INCLUDE_DRAFTS === "true";
}

function publishedSlugs(subdir) {
  const dir = path.join(contentDir, subdir);
  if (!fs.existsSync(dir)) return [];
  return fs
    .readdirSync(dir)
    .filter((f) => f.endsWith(".json"))
    .map((f) => {
      const raw = JSON.parse(fs.readFileSync(path.join(dir, f), "utf8"));
      if (!includeDrafts() && raw.status !== "published") return null;
      return f.replace(/\.json$/, "");
    })
    .filter(Boolean);
}

function lastMod(subdir, slug) {
  const file = path.join(contentDir, subdir, `${slug}.json`);
  try {
    const raw = JSON.parse(fs.readFileSync(file, "utf8"));
    // Use dateModified from content if available, otherwise fall back to file mtime
    if (raw.dateModified) return raw.dateModified.split("T")[0];
    return fs.statSync(file).mtime.toISOString().split("T")[0];
  } catch {
    return new Date().toISOString().split("T")[0];
  }
}

const today = new Date().toISOString().split("T")[0];

/* ------------------------------------------------------------------ */
/*  Build category-based URL lists                                     */
/* ------------------------------------------------------------------ */
const categories = {
  pages: [],
  countries: [],
  rights: [],
  cases: [],
  process: [],
  blog: [],
  faq: [],
};

function addLoc(category, loc, lastmod, changefreq = "monthly", priority = "0.7") {
  categories[category].push({ loc: `${baseUrl}${loc}`, lastmod, changefreq, priority });
}

// Static pages
addLoc("pages", "/", today, "weekly", "1.0");
addLoc("pages", "/blog", today, "daily", "0.9");
addLoc("pages", "/about", today, "yearly", "0.4");
addLoc("pages", "/privacy", today, "yearly", "0.2");
addLoc("pages", "/disclaimer", today, "yearly", "0.2");
addLoc("pages", "/contact", today, "yearly", "0.3");

// Dynamic content pages
for (const slug of publishedSlugs("countries")) {
  addLoc("countries", `/country/${slug}`, lastMod("countries", slug), "monthly", "0.8");
}
for (const slug of publishedSlugs("rights")) {
  addLoc("rights", `/rights/${slug}`, lastMod("rights", slug), "monthly", "0.85");
}
for (const slug of publishedSlugs("cases")) {
  addLoc("cases", `/cases/${slug}`, lastMod("cases", slug), "monthly", "0.75");
}
for (const slug of publishedSlugs("process")) {
  addLoc("process", `/process/${slug}`, lastMod("process", slug), "monthly", "0.8");
}
for (const slug of publishedSlugs("blog")) {
  addLoc("blog", `/blog/${slug}`, lastMod("blog", slug), "weekly", "0.75");
}
for (const slug of publishedSlugs("faq")) {
  addLoc("faq", `/faq/${slug}`, lastMod("faq", slug), "monthly", "0.7");
}

/* ------------------------------------------------------------------ */
/*  Generate XML for a single sitemap                                  */
/* ------------------------------------------------------------------ */
function buildSitemapXml(urls) {
  return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls
  .map(
    (u) => `  <url>
    <loc>${u.loc}</loc>
    <lastmod>${u.lastmod}</lastmod>
    <changefreq>${u.changefreq}</changefreq>
    <priority>${u.priority}</priority>
  </url>`,
  )
  .join("\n")}
</urlset>
`;
}

/* ------------------------------------------------------------------ */
/*  Generate sitemap index                                             */
/* ------------------------------------------------------------------ */
function buildSitemapIndex(sitemapFiles) {
  return `<?xml version="1.0" encoding="UTF-8"?>
<sitemapindex xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${sitemapFiles
  .map(
    (f) => `  <sitemap>
    <loc>${baseUrl}/${f.name}</loc>
    <lastmod>${f.lastmod}</lastmod>
  </sitemap>`,
  )
  .join("\n")}
</sitemapindex>
`;
}

/* ------------------------------------------------------------------ */
/*  Write files                                                        */
/* ------------------------------------------------------------------ */
if (!fs.existsSync(outDir)) {
  console.warn("generate-sitemap: out/ not found — run next build first");
  process.exit(0);
}

const sitemapFiles = [];
let totalUrls = 0;

for (const [category, urls] of Object.entries(categories)) {
  if (urls.length === 0) continue;
  const filename = `sitemap-${category}.xml`;
  const xml = buildSitemapXml(urls);
  fs.writeFileSync(path.join(outDir, filename), xml, "utf8");
  sitemapFiles.push({ name: filename, lastmod: today });
  totalUrls += urls.length;
  console.log(`  → ${filename}: ${urls.length} URLs`);
}

// Also write a flat sitemap.xml as the sitemap index
const indexXml = buildSitemapIndex(sitemapFiles);
fs.writeFileSync(path.join(outDir, "sitemap.xml"), indexXml, "utf8");

// Additionally write a flat combined sitemap for compatibility
const allUrls = Object.values(categories).flat();
const flatXml = buildSitemapXml(allUrls);
fs.writeFileSync(path.join(outDir, "sitemap-all.xml"), flatXml, "utf8");

console.log(`generate-sitemap: wrote ${totalUrls} URLs across ${sitemapFiles.length} sitemaps + index`);
