import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const root = path.join(__dirname, "..");
const contentDir = path.join(root, "content");
const publicDir = path.join(root, "public");

function loadPublishedSlugs(subdir) {
  const dir = path.join(contentDir, subdir);
  if (!fs.existsSync(dir)) return [];
  const includeDrafts = process.env.INCLUDE_DRAFTS === "true";
  return fs
    .readdirSync(dir)
    .filter((f) => f.endsWith(".json"))
    .map((f) => {
      const raw = JSON.parse(fs.readFileSync(path.join(dir, f), "utf8"));
      if (!includeDrafts && raw.status !== "published") return null;
      return f.replace(/\.json$/, "");
    })
    .filter(Boolean);
}

function readJsonMeta(subdir, slug) {
  const file = path.join(contentDir, subdir, `${slug}.json`);
  if (!fs.existsSync(file)) return null;
  return JSON.parse(fs.readFileSync(file, "utf8"));
}

const baseUrl = (
  process.env.NEXT_PUBLIC_SITE_URL || "https://your-domain.com"
).replace(/\/$/, "");

const staticRoutes = [
  { path: "/", title: "Global Rights & Legal Knowledge Hub", category: "home" },
  { path: "/blog", title: "Legal Blog", category: "blog" },
  { path: "/about", title: "About", category: "legal" },
  { path: "/privacy", title: "Privacy Policy", category: "legal" },
  { path: "/disclaimer", title: "Disclaimer", category: "legal" },
  { path: "/contact", title: "Contact", category: "legal" },
];

const index = [];

for (const r of staticRoutes) {
  index.push({
    title: r.title,
    description: r.title,
    href: r.path,
    category: r.category,
    text: r.title,
  });
}

const countries = loadPublishedSlugs("countries");
for (const slug of countries) {
  const m = readJsonMeta("countries", slug);
  if (!m) continue;
  index.push({
    title: m.title,
    description: m.description,
    href: `/country/${slug}`,
    category: "country",
    text: `${m.title} ${m.displayName || ""} ${m.description}`,
  });
}

for (const slug of loadPublishedSlugs("rights")) {
  const m = readJsonMeta("rights", slug);
  if (!m) continue;
  index.push({
    title: m.title,
    description: m.description,
    href: `/rights/${slug}`,
    category: "rights",
    text: `${m.title} ${m.description} ${(m.countries || []).join(" ")}`,
  });
}

for (const slug of loadPublishedSlugs("cases")) {
  const m = readJsonMeta("cases", slug);
  if (!m) continue;
  index.push({
    title: m.title,
    description: m.description,
    href: `/cases/${slug}`,
    category: "cases",
    text: `${m.title} ${m.description}`,
  });
}

for (const slug of loadPublishedSlugs("process")) {
  const m = readJsonMeta("process", slug);
  if (!m) continue;
  index.push({
    title: m.title,
    description: m.description,
    href: `/process/${slug}`,
    category: "process",
    text: `${m.title} ${m.description}`,
  });
}

for (const slug of loadPublishedSlugs("blog")) {
  const m = readJsonMeta("blog", slug);
  if (!m) continue;
  index.push({
    title: m.title,
    description: m.description,
    href: `/blog/${slug}`,
    category: "blog",
    text: `${m.title} ${m.excerpt || ""} ${m.description}`,
  });
}

for (const slug of loadPublishedSlugs("faq")) {
  const m = readJsonMeta("faq", slug);
  if (!m) continue;
  index.push({
    title: m.title,
    description: m.description,
    href: `/faq/${slug}`,
    category: "faq",
    text: `${m.title} ${m.description} ${m.topicSummary || ""}`,
  });
}

if (!fs.existsSync(publicDir)) fs.mkdirSync(publicDir, { recursive: true });
fs.writeFileSync(
  path.join(publicDir, "search-index.json"),
  JSON.stringify(index, null, 0),
  "utf8",
);

const robots = `# Global Rights & Legal Knowledge Hub - robots.txt
User-agent: *
Allow: /
Disallow: /_next/
Disallow: /api/
Disallow: /*.json$

# Sitemaps
Sitemap: ${baseUrl}/sitemap.xml
Sitemap: ${baseUrl}/sitemap-all.xml
`;
fs.writeFileSync(path.join(publicDir, "robots.txt"), robots, "utf8");

console.log(
  "build-assets: wrote public/search-index.json and public/robots.txt",
);
