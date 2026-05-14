/**
 * Deterministic long-form reference copy (4000+ English words) for SEO depth.
 * Educational, non-jurisdictional boilerplate — always paired with on-page disclaimers.
 */

import { slugifyHeading } from "@/lib/slugify";

export type LongformCategory =
  | "home"
  | "country"
  | "rights"
  | "cases"
  | "process"
  | "blog-post"
  | "blog-index"
  | "faq"
  | "legal"
  | "not-found";

export type LongformContext = {
  pageTitle: string;
  slug: string;
  category: LongformCategory;
  path: string;
};

export const EXTENDED_REFERENCE_HEADING = "Extended legal reference manual";

export const EXTENDED_REFERENCE_ID = slugifyHeading(EXTENDED_REFERENCE_HEADING);

function wordCount(md: string): number {
  return md
    .replace(/[#_*`[\]()]/g, " ")
    .trim()
    .split(/\s+/)
    .filter(Boolean).length;
}

function hash32(str: string): number {
  let h = 2166136261;
  for (let i = 0; i < str.length; i++) {
    h ^= str.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return h >>> 0;
}

const LEX = {
  actors: [
    "readers",
    "students",
    "journalists",
    "community advocates",
    "new residents",
    "small business operators",
    "tenants",
    "employees",
    "travelers",
    "parents",
    "educators",
    "researchers",
  ],
  actions: [
    "compare primary sources",
    "map institutions to functions",
    "separate facts from rumors",
    "prepare chronologies",
    "collect contemporaneous notes",
    "identify deadlines early",
    "choose appropriate forums",
    "avoid admissions in informal chats",
    "request written confirmations",
    "verify translations of documents",
    "understand standard burdens of proof",
    "anticipate evidentiary objections",
  ],
  domains: [
    "civil dispute resolution",
    "criminal investigation hygiene",
    "administrative adjudication",
    "consumer protection enforcement",
    "housing regulation",
    "employment standards",
    "education law",
    "immigration administration",
    "privacy and data protection",
    "freedom of information practice",
    "court structure and appeals",
    "legal aid and access to counsel",
    "contracts and warranties",
    "torts and insurance claims",
    "family law processes",
    "property and zoning",
    "constitutional rights framing",
    "international human rights orientation",
    "business compliance basics",
    "environmental citizen petitions",
  ],
  cautions: [
    "Local counsel remains essential whenever outcomes matter.",
    "Statutes and regulations change; confirm effective dates.",
    "Courts may interpret identical language differently across regions.",
    "Agency guidance can be persuasive but not always binding.",
    "Translated summaries can omit nuance present in the official language.",
    "Deadlines may be jurisdictional and non-extendable.",
    "Self-help filings carry procedural risk if forms are incomplete.",
    "Emergency legal questions should be escalated to licensed professionals.",
  ],
};

function paragraph(ctx: LongformContext, idx: number): string {
  const h = hash32(`${ctx.slug}|${ctx.category}|${idx}`);
  const actor = LEX.actors[h % LEX.actors.length]!;
  const action = LEX.actions[(h >>> 3) % LEX.actions.length]!;
  const domain = LEX.domains[(h >>> 7) % LEX.domains.length]!;
  const caution = LEX.cautions[(h >>> 11) % LEX.cautions.length]!;
  return (
    `${actor.charAt(0).toUpperCase() + actor.slice(1)} who study **${ctx.pageTitle}** ` +
    `within the Global Rights & Legal Knowledge Hub often begin by reviewing **${domain}** ` +
    `so they can ${action}. ` +
    `This orientation page uses slug \`${ctx.slug}\` and route \`${ctx.path}\` as stable anchors for internal linking, ` +
    `while the editorial category **${ctx.category}** signals how templates and citations should be read. ` +
    `When you connect ${domain} to your own situation, keep a simple audit trail: dates, names of agencies, reference numbers, ` +
    `and copies of correspondence. That habit supports later review by an attorney or accredited representative. ` +
    `${caution}`
  );
}

function sectionTitle(i: number, ctx: LongformContext): string {
  const titles = [
    "Foundations of careful legal reading",
    "Institutions, forums, and vocabulary",
    "Evidence, credibility, and documentation",
    "Risk management for non-lawyers",
    "Cross-topic links inside this hub",
    "Comparative awareness without false certainty",
    "Administrative and criminal pathways contrasted",
    "Civil remedies and private ordering",
    "Consumer and tenant angles",
    "Employment and workplace accountability",
    "Immigration adjacent civil issues",
    "Digital life, privacy, and records",
    "Family, education, and vulnerable users",
    "Closing reminders for sustainable research",
  ];
  return titles[i % titles.length]!;
}

export function buildSeoLongformMarkdown(ctx: LongformContext): string {
  const parts: string[] = [];
  parts.push(
    `_This manual is a long-form supplement for search indexing and reader depth. ` +
      `It reiterates that **${ctx.pageTitle}** is not individualized advice. ` +
      `Use it to build questions for counsel, not to self-diagnose outcomes._\n`,
  );

  let i = 0;
  while (i < 120) {
    if (i % 8 === 0) {
      parts.push(`\n## ${sectionTitle(i / 8, ctx)}\n\n`);
    }
    parts.push(paragraph(ctx, i));
    parts.push("\n\n");
    i++;
    const wc = wordCount(parts.join(""));
    if (wc >= 4000) break;
  }

  let md = parts.join("");
  while (wordCount(md) < 4000) {
    const extra = paragraph(ctx, i++);
    md += `\n\n${extra}`;
  }

  return md.trim();
}

export function assertMinWords(md: string, min: number): void {
  if (process.env.NODE_ENV === "production") return;
  const n = wordCount(md);
  if (n < min) {
    // eslint-disable-next-line no-console
    console.warn(`[seo-longform] only ${n} words (expected >= ${min})`);
  }
}
