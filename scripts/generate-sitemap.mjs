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
    return fs.statSync(file).mtime.toISOString().split("T")[0];
  } catch {
    return new Date().toISOString().split("T")[0];
  }
}

const urls = [];

function addLoc(loc, lastmod, changefreq = "monthly", priority = "0.7") {
  urls.push({ loc: `${baseUrl}${loc}`, lastmod, changefreq, priority });
}

addLoc("/", new Date().toISOString().split("T")[0], "weekly", "1.0");
addLoc("/blog", new Date().toISOString().split("T")[0], "weekly", "0.8");
addLoc("/about", new Date().toISOString().split("T")[0], "yearly", "0.5");
addLoc("/privacy", new Date().toISOString().split("T")[0], "yearly", "0.3");
addLoc("/disclaimer", new Date().toISOString().split("T")[0], "yearly", "0.3");
addLoc("/contact", new Date().toISOString().split("T")[0], "yearly", "0.4");

for (const slug of publishedSlugs("countries")) {
  addLoc(`/country/${slug}`, lastMod("countries", slug), "monthly", "0.9");
}
for (const slug of publishedSlugs("rights")) {
  addLoc(`/rights/${slug}`, lastMod("rights", slug), "monthly", "0.85");
}
for (const slug of publishedSlugs("cases")) {
  addLoc(`/cases/${slug}`, lastMod("cases", slug), "monthly", "0.75");
}
for (const slug of publishedSlugs("process")) {
  addLoc(`/process/${slug}`, lastMod("process", slug), "monthly", "0.8");
}
for (const slug of publishedSlugs("blog")) {
  addLoc(`/blog/${slug}`, lastMod("blog", slug), "weekly", "0.75");
}
for (const slug of publishedSlugs("faq")) {
  addLoc(`/faq/${slug}`, lastMod("faq", slug), "monthly", "0.7");
}

const xml = `<?xml version="1.0" encoding="UTF-8"?>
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

if (!fs.existsSync(outDir)) {
  console.warn("generate-sitemap: out/ not found — run next build first");
  process.exit(0);
}
fs.writeFileSync(path.join(outDir, "sitemap.xml"), xml, "utf8");
console.log(`generate-sitemap: wrote ${urls.length} URLs to out/sitemap.xml`);
