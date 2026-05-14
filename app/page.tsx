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
import {
  JsonLdScript,
  articleJsonLd,
  breadcrumbJsonLd,
  webPageJsonLd,
} from "@/lib/seo/json-ld";
import { buildOneHundredKeywords } from "@/lib/seo/hundred-keywords";
import {
  buildSeoLongformMarkdown,
} from "@/lib/seo/seo-longform-markdown";
import { SeoLongFormSection } from "@/components/seo/SeoLongFormSection";
import { HeroArt } from "@/components/home/HeroArt";
import { PremiumCountryCard } from "@/components/home/PremiumCountryCard";
import { HOME_COUNTRY_TILES, mergeCountryTiles } from "@/lib/home-country-grid";
import { Container } from "@/components/layout/Container";

const HOME_TITLE =
  "Global Rights & Legal Knowledge Hub | Country Guides, Rights & Legal Processes";

const HOME_KEYWORDS = buildOneHundredKeywords({
  kind: "home",
  title: "Global Rights & Legal Knowledge Hub",
  slug: "home",
});

export const metadata: Metadata = buildPageMetadata({
  title: HOME_TITLE,
  description:
    "Learn legal systems in plain language for Pakistan, the USA, the UK, the EU, Canada, and Australia—rights explainers, process guides, and case-style stories. General information only.",
  path: "/",
  keywords: HOME_KEYWORDS,
  ogType: "website",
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
    keywords: HOME_KEYWORDS,
  });

  const webLd = webPageJsonLd({
    path: "/",
    name: HOME_TITLE,
    description:
      "Country hubs, rights explainers, legal processes, FAQs, and blog articles for structured legal orientation.",
    keywords: HOME_KEYWORDS,
  });

  const crumbs = breadcrumbJsonLd([{ name: "Home", path: "/" }]);

  const homeLongform = buildSeoLongformMarkdown({
    pageTitle: "Global Rights & Legal Knowledge Hub",
    slug: "home",
    category: "home",
    path: "/",
  });

  return (
    <>
      <JsonLdScript data={articleLd} />
      <JsonLdScript data={webLd} />
      <JsonLdScript data={crumbs} />

      <section className="relative overflow-hidden border-b border-border bg-gradient-to-b from-white via-surface to-surface">
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_80%_60%_at_50%_-20%,rgba(12,39,68,0.14),transparent)]" />
        <Container className="relative grid gap-10 py-14 md:gap-12 md:py-16 lg:grid-cols-2 lg:items-center lg:gap-14 xl:gap-16 xl:py-20">
          <div className="max-w-xl animate-fadeUp lg:max-w-none">
            <p className="inline-flex items-center rounded-full border border-primary/15 bg-primary/5 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-primary">
              Trusted orientation — not tailored legal advice
            </p>
            <h1 className="font-heading mt-6 text-balance text-3xl font-bold leading-tight tracking-tight text-ink sm:text-4xl md:text-5xl lg:text-5xl xl:max-w-xl xl:text-[2.75rem] xl:leading-[1.08]">
              Understand laws &amp; rights, simplified
            </h1>
            <p className="mt-5 max-w-2xl text-base leading-relaxed text-ink/75 md:text-lg">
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
          <div className="flex min-w-0 justify-center lg:justify-end">
            <HeroArt />
          </div>
        </Container>
      </section>

      <Container className="space-y-16 py-16 md:space-y-20 md:py-20 lg:space-y-24 lg:py-24">
        <section id="country-grid" className="scroll-mt-32">
          <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <div>
              <h2 className="font-heading text-3xl font-bold text-ink md:text-4xl lg:text-[2.25rem]">
                Country legal hubs
              </h2>
              <p className="mt-2 max-w-2xl text-base text-ink/70 md:text-lg">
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
          <div className="mt-10 grid grid-cols-1 gap-5 items-stretch sm:grid-cols-2 sm:gap-6 lg:grid-cols-3 lg:gap-8 xl:gap-8">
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
          <h2 className="font-heading text-3xl font-bold text-ink md:text-4xl lg:text-[2.25rem]">
            Rights explainers
          </h2>
          <p className="mt-2 max-w-2xl text-base text-ink/70 md:text-lg">
            Plain-language guides with practical steps and common mistakes to
            avoid.
          </p>
          <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 sm:gap-6 lg:grid-cols-4 lg:gap-6 xl:gap-8">
            {rightsCards.map((r) => (
              <Link
                key={r.slug}
                href={`/rights/${r.slug}`}
                className="group flex h-full flex-col rounded-2xl border border-border bg-white p-6 shadow-card transition hover:-translate-y-0.5 hover:shadow-card-hover"
              >
                <h3 className="font-heading text-lg font-semibold text-primary group-hover:underline">
                  {r.title.replace(/\s*\|.*$/, "")}
                </h3>
                <p className="mt-3 line-clamp-3 flex-1 text-sm leading-relaxed text-ink/70">
                  {r.description}
                </p>
              </Link>
            ))}
          </div>
        </section>

        <section>
          <h2 className="font-heading text-3xl font-bold text-ink md:text-4xl lg:text-[2.25rem]">
            Popular guides
          </h2>
          <p className="mt-2 text-base text-ink/70 md:text-lg">
            High-impact topics visitors read first.
          </p>
          <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-5 md:gap-6 lg:grid-cols-4 lg:gap-6 xl:gap-8">
            {POPULAR_GUIDES.map((g) => (
              <Link
                key={g.href}
                href={g.href}
                className="flex h-full flex-col rounded-2xl border border-border bg-white p-5 shadow-card transition hover:border-primary/20 hover:shadow-card-hover"
              >
                <p className="font-heading font-semibold text-ink">{g.title}</p>
                <p className="mt-2 flex-1 text-sm text-ink/65">{g.hint}</p>
                <span className="mt-4 inline-block text-sm font-semibold text-primary">
                  Read guide →
                </span>
              </Link>
            ))}
          </div>
        </section>

        <section className="rounded-3xl border border-border bg-white px-5 py-10 shadow-card sm:px-8 md:px-10 md:py-12 lg:px-12 lg:py-14">
          <h2 className="font-heading text-center text-3xl font-bold text-ink md:text-4xl lg:text-[2.25rem]">
            Why trust this platform
          </h2>
          <div className="mt-10 grid grid-cols-1 gap-8 md:grid-cols-3 md:gap-10 lg:mt-12">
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
            <h2 className="font-heading text-3xl font-bold text-ink md:text-4xl lg:text-[2.25rem]">
              Latest from the blog
            </h2>
            <Link
              href="/blog"
              className="text-sm font-semibold text-primary hover:underline"
            >
              View all →
            </Link>
          </div>
          <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 sm:gap-6 lg:grid-cols-3 lg:gap-8">
            {posts.map((p) => (
              <Link
                key={p.slug}
                href={`/blog/${p.slug}`}
                className="flex h-full flex-col rounded-2xl border border-border bg-white p-6 shadow-card transition hover:-translate-y-0.5 hover:shadow-card-hover"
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

        <section className="rounded-3xl border border-border bg-white p-6 shadow-card sm:p-8 md:p-10 lg:p-12">
          <h2 className="font-heading text-2xl font-bold text-primary md:text-3xl lg:text-[2rem]">
            Introduction — scope & limitations
          </h2>
          <div className="mt-6">
            <Prose markdown={intro} className="prose-lg" />
          </div>
        </section>

        <SeoLongFormSection markdown={homeLongform} />

        <section>
          <h2 className="font-heading text-2xl font-bold text-ink md:text-3xl">
            Legal processes
          </h2>
          <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-4 lg:grid-cols-4 lg:gap-5">
            {processes.slice(0, 4).map((p) => (
              <Link
                key={p.slug}
                href={`/process/${p.slug}`}
                className="flex h-full min-h-[4.5rem] items-center rounded-2xl border border-border bg-white p-5 text-sm font-medium text-ink shadow-card transition hover:border-primary/25 hover:text-primary"
              >
                {p.title.replace(/\s*\|.*$/, "")}
              </Link>
            ))}
          </div>
        </section>

        <AdSlot />
      </Container>
    </>
  );
}
