import fs from "fs";
import path from "path";
import type { Metadata } from "next";
import { CountryCard } from "@/components/CountryCard";
import { TopicCard } from "@/components/TopicCard";
import { SiteSearch, type SearchDoc } from "@/components/SiteSearch";
import { Prose } from "@/components/Prose";
import { AdSlot } from "@/components/ads/AdSlot";
import {
  getAllCountries,
  getAllRights,
  getHomeIntroMarkdown,
  getAllProcesses,
} from "@/lib/content/loaders";
import { buildPageMetadata } from "@/lib/seo/metadata";
import {
  JsonLdScript,
  articleJsonLd,
} from "@/lib/seo/json-ld";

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

export default function HomePage() {
  const countries = getAllCountries();
  const rights = getAllRights();
  const featuredRights = rights.slice(0, 6);
  const processes = getAllProcesses().slice(0, 4);
  const intro = getHomeIntroMarkdown();
  const docs = loadSearchDocs();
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
      <div className="mx-auto max-w-6xl px-4 py-10 space-y-12">
        <section className="rounded-xl border border-slate-200 bg-white p-6 md:p-10 shadow-sm">
          <p className="text-sm font-semibold uppercase tracking-wide text-accent">
            Know your rights — start here
          </p>
          <h1 className="mt-3 font-serif text-3xl md:text-4xl text-primary font-bold leading-tight">
            Global legal information, structured for everyday readers
          </h1>
          <p className="mt-4 max-w-3xl text-lg text-ink/85 leading-relaxed">
            Explore country hubs, plain-language rights explainers, step-by-step
            legal processes, and teaching case narratives. Every page includes a
            clear reminder: this site provides general information—not legal
            advice.
          </p>
          <div className="mt-8 grid md:grid-cols-2 gap-6 items-start">
            <SiteSearch docs={docs} />
            <AdSlot variant="sidebar" />
          </div>
        </section>

        <section aria-labelledby="countries-heading">
          <div className="flex items-end justify-between gap-4 flex-wrap">
            <h2 id="countries-heading" className="font-serif text-2xl text-primary font-semibold">
              Country legal hubs
            </h2>
          </div>
          <div className="mt-6 grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {countries.map((c) => (
              <CountryCard
                key={c.slug}
                slug={c.slug}
                displayName={c.displayName}
                blurb={c.description}
              />
            ))}
          </div>
        </section>

        <AdSlot />

        <section aria-labelledby="rights-heading" className="space-y-4">
          <h2 id="rights-heading" className="font-serif text-2xl text-primary font-semibold">
            Know your rights — featured topics
          </h2>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {featuredRights.map((r) => (
              <TopicCard
                key={r.slug}
                title={r.title}
                href={`/rights/${r.slug}`}
                hint={r.description}
              />
            ))}
          </div>
        </section>

        <section aria-labelledby="topics-heading" className="space-y-4">
          <h2 id="topics-heading" className="font-serif text-2xl text-primary font-semibold">
            Popular legal processes
          </h2>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {processes.map((p) => (
              <TopicCard
                key={p.slug}
                title={p.title}
                href={`/process/${p.slug}`}
                hint={p.description}
              />
            ))}
          </div>
        </section>

        <section aria-labelledby="intro-heading" className="rounded-xl border border-slate-200 bg-white p-6 md:p-10 shadow-sm">
          <h2 id="intro-heading" className="font-serif text-2xl text-primary font-semibold">
            Introduction — what this hub covers (and why it exists)
          </h2>
          <div className="mt-6">
            <Prose markdown={intro} />
          </div>
        </section>
      </div>
    </>
  );
}
