import fs from "fs";
import path from "path";
import type { Metadata } from "next";
import Link from "next/link";
import { SiteSearch, type SearchDoc } from "@/components/SiteSearch";
import { Prose } from "@/components/Prose";
import { AdSlot } from "@/components/ads/AdSlot";
import {
  getAllCountries,
  getAllRights,
  getHomeIntroMarkdown,
  getAllProcesses,
  getAllBlogPosts,
} from "@/lib/content/loaders";
import { buildPageMetadata } from "@/lib/seo/metadata";
import { JsonLdScript, articleJsonLd } from "@/lib/seo/json-ld";
import { HeroArt } from "@/components/home/HeroArt";
import { PremiumCountryCard } from "@/components/home/PremiumCountryCard";
import { HOME_COUNTRY_TILES, mergeCountryTiles } from "@/lib/home-country-grid";

export const metadata: Metadata = buildPageMetadata({
  title:
    "Global Rights & Legal Knowledge Hub | Country Guides, Rights & Legal Processes",
  description:
    "Learn legal systems in plain language for Pakistan, the USA, the UK, the EU, Canada, and Australia—rights explainers, process guides, and case-style stories. General information only.",
  path: "/",
});

function loadSearchDocs(): SearchDoc[] {
  try {
    const p = path.join(process.cwd(), "public", "search-index.json");
    const raw = fs.readFileSync(p, "utf8");
    return JSON.parse(raw) as SearchDoc[];
  } catch {
    return [];
  }
}

const RIGHTS_HOME_SLUGS = [
  "employee-rights",
  "tenant-rights",
  "arrest-rights",
  "consumer-rights",
] as const;

const POPULAR_GUIDES = [
  {
    title: "What to do if arrested",
    href: "/rights/arrest-rights",
    hint: "Steps, mistakes, and illustrative scenarios",
  },
  {
    title: "Tenant rights explained",
    href: "/rights/tenant-rights",
    hint: "Leases, deposits, and disputes",
  },
  {
    title: "How the court system works",
    href: "/process/how-court-cases-work",
    hint: "Big-picture civil and criminal routes",
  },
  {
    title: "Filing a police complaint",
    href: "/process/police-report-basics",
    hint: "Numbered checklist to prepare facts",
  },
] as const;

export default function HomePage() {
  const countries = getAllCountries();
  const countryTiles = mergeCountryTiles(HOME_COUNTRY_TILES, countries);
  const rights = getAllRights();
  const rightsCards = RIGHTS_HOME_SLUGS.map((slug) =>
    rights.find((r) => r.slug === slug),
  ).filter(Boolean) as typeof rights;
  const processes = getAllProcesses();
  const intro = getHomeIntroMarkdown();
  const docs = loadSearchDocs();
  const posts = getAllBlogPosts().slice(0, 3);
  const today = new Date().toISOString().split("T")[0];
  const articleLd = articleJsonLd({
    path: "/",
    title: "Global Rights & Legal Knowledge Hub",
    description:
      "Beginner-friendly legal information organized by country, rights topic, legal process, and blog articles.",
    datePublished: "2026-01-01",
    dateModified: today,
  });

  return (
    <>
      <JsonLdScript data={articleLd} />

      <section className="relative overflow-hidden border-b border-border bg-gradient-to-b from-white via-surface to-surface">
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_80%_60%_at_50%_-20%,rgba(30,58,138,0.12),transparent)]" />
        <div className="relative mx-auto grid max-w-7xl gap-12 px-4 py-14 md:py-20 lg:grid-cols-2 lg:items-center lg:gap-16">
          <div className="max-w-xl animate-fadeUp">
            <p className="inline-flex items-center rounded-full border border-primary/15 bg-primary/5 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-primary">
              Trusted orientation — not tailored legal advice
            </p>
            <h1 className="font-heading mt-6 text-balance text-4xl font-bold leading-[1.1] tracking-tight text-ink md:text-5xl lg:text-[3.25rem]">
              Understand laws &amp; rights, simplified
            </h1>
            <p className="mt-5 text-lg leading-relaxed text-ink/75 md:text-xl">
              Country-wise legal guides, rights explanations, and step-by-step
              legal processes—structured for clarity and speed.
            </p>
            <div id="home-search" className="mt-8 scroll-mt-36 space-y-4">
              <SiteSearch docs={docs} variant="hero" />
              <div className="flex flex-wrap gap-3">
                <Link
                  href="/rights/employee-rights"
                  className="inline-flex min-h-12 items-center justify-center rounded-2xl bg-primary px-6 text-sm font-semibold text-white shadow-lg shadow-primary/25 transition hover:bg-primary/95"
                >
                  Explore rights
                </Link>
                <Link
                  href="#country-grid"
                  className="inline-flex min-h-12 items-center justify-center rounded-2xl border border-border bg-white px-6 text-sm font-semibold text-ink transition hover:border-primary/30 hover:text-primary"
                >
                  Country guides
                </Link>
              </div>
            </div>
          </div>
          <HeroArt />
        </div>
      </section>

      <div className="mx-auto max-w-7xl space-y-20 px-4 py-16 md:py-20">
        <section id="country-grid" className="scroll-mt-32">
          <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <div>
              <h2 className="font-heading text-3xl font-bold text-ink md:text-4xl">
                Country legal hubs
              </h2>
              <p className="mt-2 max-w-2xl text-ink/70">
                Start with a jurisdiction overview: systems, rights themes,
                policing, courts, and emergencies—then drill into topics.
              </p>
            </div>
            <Link
              href="/country/united-states"
              className="text-sm font-semibold text-primary hover:underline"
            >
              View USA hub →
            </Link>
          </div>
          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {countryTiles.map((t) => (
              <PremiumCountryCard
                key={t.slug}
                href={t.href}
                flag={t.flag}
                title={t.cardLabel}
                subtitle={t.cardSub}
                description={t.description}
              />
            ))}
          </div>
        </section>

        <AdSlot />

        <section id="rights" className="scroll-mt-32">
          <h2 className="font-heading text-3xl font-bold text-ink md:text-4xl">
            Rights explainers
          </h2>
          <p className="mt-2 max-w-2xl text-ink/70">
            Plain-language guides with practical steps and common mistakes to
            avoid.
          </p>
          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {rightsCards.map((r) => (
              <Link
                key={r.slug}
                href={`/rights/${r.slug}`}
                className="group flex flex-col rounded-2xl border border-border bg-white p-6 shadow-card transition hover:-translate-y-0.5 hover:shadow-card-hover"
              >
                <h3 className="font-heading text-lg font-semibold text-primary group-hover:underline">
                  {r.title.replace(/\s*\|.*$/, "")}
                </h3>
                <p className="mt-3 line-clamp-3 text-sm leading-relaxed text-ink/70">
                  {r.description}
                </p>
              </Link>
            ))}
          </div>
        </section>

        <section>
          <h2 className="font-heading text-3xl font-bold text-ink md:text-4xl">
            Popular guides
          </h2>
          <p className="mt-2 text-ink/70">High-impact topics visitors read first.</p>
          <div className="mt-8 flex gap-4 overflow-x-auto pb-4 md:grid md:grid-cols-2 md:overflow-visible lg:grid-cols-4">
            {POPULAR_GUIDES.map((g) => (
              <Link
                key={g.href}
                href={g.href}
                className="min-w-[260px] shrink-0 rounded-2xl border border-border bg-white p-5 shadow-card transition hover:border-primary/20 md:min-w-0"
              >
                <p className="font-heading font-semibold text-ink">{g.title}</p>
                <p className="mt-2 text-sm text-ink/65">{g.hint}</p>
                <span className="mt-4 inline-block text-sm font-semibold text-primary">
                  Read guide →
                </span>
              </Link>
            ))}
          </div>
        </section>

        <section className="rounded-3xl border border-border bg-white px-6 py-12 shadow-card md:px-12 md:py-14">
          <h2 className="font-heading text-center text-3xl font-bold text-ink md:text-4xl">
            Why trust this platform
          </h2>
          <div className="mt-12 grid gap-8 md:grid-cols-3">
            {[
              {
                title: "Simplified explanations",
                body: "Complex systems distilled into structured sections, FAQs, and step lists—without pretending one page fits every case.",
              },
              {
                title: "Country-aware guidance",
                body: "Dedicated hubs for major jurisdictions help you orient before you dig into rights and process articles.",
              },
              {
                title: "Built for careful readers",
                body: "Progress tracking, table of contents, and clear legal warnings support deeper reading on substantive pages.",
              },
            ].map((item) => (
              <div key={item.title} className="text-center md:text-left">
                <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-2xl bg-accent/15 font-heading text-xl font-bold text-accent md:mx-0">
                  ✓
                </div>
                <h3 className="font-heading text-lg font-semibold text-primary">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-ink/70">
                  {item.body}
                </p>
              </div>
            ))}
          </div>
        </section>

        <section>
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <h2 className="font-heading text-3xl font-bold text-ink md:text-4xl">
              Latest from the blog
            </h2>
            <Link
              href="/blog"
              className="text-sm font-semibold text-primary hover:underline"
            >
              View all →
            </Link>
          </div>
          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {posts.map((p) => (
              <Link
                key={p.slug}
                href={`/blog/${p.slug}`}
                className="flex flex-col rounded-2xl border border-border bg-white p-6 shadow-card transition hover:-translate-y-0.5 hover:shadow-card-hover"
              >
                <time className="text-xs font-semibold uppercase tracking-wide text-slate-500">
                  {p.datePublished}
                </time>
                <h3 className="font-heading mt-2 text-lg font-semibold text-ink">
                  {p.title}
                </h3>
                <p className="mt-2 line-clamp-3 flex-1 text-sm text-ink/70">
                  {p.excerpt}
                </p>
                <span className="mt-4 text-sm font-semibold text-primary">
                  Read article →
                </span>
              </Link>
            ))}
          </div>
        </section>

        <section className="rounded-3xl border border-border bg-white p-6 shadow-card md:p-10">
          <h2 className="font-heading text-2xl font-bold text-primary md:text-3xl">
            Introduction — scope & limitations
          </h2>
          <div className="mt-6">
            <Prose markdown={intro} className="prose-lg" />
          </div>
        </section>

        <section>
          <h2 className="font-heading text-2xl font-bold text-ink">
            Legal processes
          </h2>
          <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {processes.slice(0, 4).map((p) => (
              <Link
                key={p.slug}
                href={`/process/${p.slug}`}
                className="rounded-2xl border border-border bg-white p-5 text-sm font-medium text-ink shadow-card transition hover:border-primary/25 hover:text-primary"
              >
                {p.title.replace(/\s*\|.*$/, "")}
              </Link>
            ))}
          </div>
        </section>

        <AdSlot />
      </div>
    </>
  );
}
