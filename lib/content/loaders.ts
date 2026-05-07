import fs from "fs";
import path from "path";
import {
  blogSchema,
  caseSchema,
  countrySchema,
  faqPageSchema,
  processSchema,
  rightsSchema,
  type BlogContent,
  type CaseContent,
  type CountryContent,
  type FaqPageContent,
  type ProcessContent,
  type RightsContent,
} from "./schemas";
import { CONTENT_ROOT, includeDrafts } from "./paths";

function readJsonDir<T>(
  subdir: string,
  parse: (data: unknown, slug: string) => T,
): T[] {
  const dir = path.join(CONTENT_ROOT, subdir);
  if (!fs.existsSync(dir)) return [];
  const files = fs.readdirSync(dir).filter((f) => f.endsWith(".json"));
  const out: T[] = [];
  for (const file of files) {
    const slug = file.replace(/\.json$/, "");
    const raw = JSON.parse(
      fs.readFileSync(path.join(dir, file), "utf8"),
    ) as unknown;
    out.push(parse(raw, slug));
  }
  return out;
}

function filterPublished<T extends { status: string }>(items: T[]): T[] {
  if (includeDrafts()) return items;
  return items.filter((i) => i.status === "published");
}

export function getAllCountries(): CountryContent[] {
  const items = readJsonDir("countries", (data) => countrySchema.parse(data));
  return filterPublished(items);
}

export function getCountry(slug: string): CountryContent | undefined {
  const file = path.join(CONTENT_ROOT, "countries", `${slug}.json`);
  if (!fs.existsSync(file)) return undefined;
  const data = JSON.parse(fs.readFileSync(file, "utf8"));
  const parsed = countrySchema.parse(data);
  if (!includeDrafts() && parsed.status !== "published") return undefined;
  return parsed;
}

export function getAllRights(): RightsContent[] {
  const items = readJsonDir("rights", (data) => rightsSchema.parse(data));
  return filterPublished(items);
}

export function getRights(slug: string): RightsContent | undefined {
  const file = path.join(CONTENT_ROOT, "rights", `${slug}.json`);
  if (!fs.existsSync(file)) return undefined;
  const parsed = rightsSchema.parse(JSON.parse(fs.readFileSync(file, "utf8")));
  if (!includeDrafts() && parsed.status !== "published") return undefined;
  return parsed;
}

export function getAllCases(): CaseContent[] {
  const items = readJsonDir("cases", (data) => caseSchema.parse(data));
  return filterPublished(items);
}

export function getCase(slug: string): CaseContent | undefined {
  const file = path.join(CONTENT_ROOT, "cases", `${slug}.json`);
  if (!fs.existsSync(file)) return undefined;
  const parsed = caseSchema.parse(JSON.parse(fs.readFileSync(file, "utf8")));
  if (!includeDrafts() && parsed.status !== "published") return undefined;
  return parsed;
}

export function getAllProcesses(): ProcessContent[] {
  const items = readJsonDir("process", (data) => processSchema.parse(data));
  return filterPublished(items);
}

export function getProcess(slug: string): ProcessContent | undefined {
  const file = path.join(CONTENT_ROOT, "process", `${slug}.json`);
  if (!fs.existsSync(file)) return undefined;
  const parsed = processSchema.parse(JSON.parse(fs.readFileSync(file, "utf8")));
  if (!includeDrafts() && parsed.status !== "published") return undefined;
  return parsed;
}

export function getAllBlogPosts(): BlogContent[] {
  const items = readJsonDir("blog", (data) => blogSchema.parse(data));
  return filterPublished(items).sort(
    (a, b) => Date.parse(b.datePublished) - Date.parse(a.datePublished),
  );
}

export function getBlogPost(slug: string): BlogContent | undefined {
  const file = path.join(CONTENT_ROOT, "blog", `${slug}.json`);
  if (!fs.existsSync(file)) return undefined;
  const parsed = blogSchema.parse(JSON.parse(fs.readFileSync(file, "utf8")));
  if (!includeDrafts() && parsed.status !== "published") return undefined;
  return parsed;
}

export function getAllFaqPages(): FaqPageContent[] {
  const items = readJsonDir("faq", (data) => faqPageSchema.parse(data));
  return filterPublished(items);
}

export function getFaqPage(slug: string): FaqPageContent | undefined {
  const file = path.join(CONTENT_ROOT, "faq", `${slug}.json`);
  if (!fs.existsSync(file)) return undefined;
  const parsed = faqPageSchema.parse(JSON.parse(fs.readFileSync(file, "utf8")));
  if (!includeDrafts() && parsed.status !== "published") return undefined;
  return parsed;
}

export function getHomeIntroMarkdown(): string {
  const mdPath = path.join(CONTENT_ROOT, "home", "intro.md");
  if (!fs.existsSync(mdPath)) return "";
  return fs.readFileSync(mdPath, "utf8");
}
