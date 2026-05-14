import { notFound } from "next/navigation";
import type { Metadata } from "next";
import Link from "next/link";
import { getAllRights, getRights } from "@/lib/content/loaders";
import { buildPageMetadata } from "@/lib/seo/metadata";
import {
  articleJsonLd,
  breadcrumbJsonLd,
  faqPageJsonLd,
  JsonLdScript,
  webPageJsonLd,
} from "@/lib/seo/json-ld";
import { buildOneHundredKeywords } from "@/lib/seo/hundred-keywords";
import {
  buildSeoLongformMarkdown,
  EXTENDED_REFERENCE_ID,
} from "@/lib/seo/seo-longform-markdown";
import { SeoLongFormSection } from "@/components/seo/SeoLongFormSection";
import { FAQAccordion } from "@/components/FAQAccordion";
import { RelatedLinks } from "@/components/RelatedLinks";
import { resolveRelatedLinks } from "@/lib/related";
import { AdSlot } from "@/components/ads/AdSlot";
import { ArticleChrome } from "@/components/article/ArticleChrome";
import { Breadcrumbs } from "@/components/article/Breadcrumbs";
import { LegalWarning } from "@/components/article/LegalWarning";
import { ArticleSection } from "@/components/article/ArticleSection";
import { estimateReadingMinutesFromText } from "@/lib/reading-time";
import { slugifyHeading } from "@/lib/slugify";

export function generateStaticParams() {
  return getAllRights().map((r) => ({ topic: r.slug }));
}

export function generateMetadata({
  params,
}: {
  params: { topic: string };
}): Metadata {
  const r = getRights(params.topic);
  if (!r) return {};
  const keywords = buildOneHundredKeywords({
    kind: "rights",
    title: r.title,
    slug: r.slug,
    countries: r.countries,
  });
  return buildPageMetadata({
    title: r.title,
    description: r.description,
    path: `/rights/${r.slug}`,
    keywords,
  });
}

const RIGHTS_SECTIONS = [
  "What your rights are (plain-language overview)",
  "Step-by-step: what to do",
  "Common mistakes people make",
  "Real-life style scenarios (illustrative)",
] as const;

export default function RightsPage({
  params,
}: {
  params: { topic: string };
}) {
  const r = getRights(params.topic);
  if (!r) notFound();

  const path = `/rights/${r.slug}`;
  const keywords = buildOneHundredKeywords({
    kind: "rights",
    title: r.title,
    slug: r.slug,
    countries: r.countries,
  });

  const blob = [
    r.whatAreYourRights,
    ...r.whatToDoSteps,
    ...r.commonMistakes,
    ...r.scenarios.map((s) => s.story),
    r.description,
  ].join(" ");
  const minutes = estimateReadingMinutesFromText(blob);

  const tocItems = [
    ...RIGHTS_SECTIONS.map((t) => ({ id: slugifyHeading(t), label: t })),
    { id: slugifyHeading("FAQ"), label: "FAQ" },
    {
      id: EXTENDED_REFERENCE_ID,
      label: "Extended reference (deep read)",
    },
  ];

  const articleLd = articleJsonLd({
    path,
    title: r.title,
    description: r.description,
    datePublished: r.datePublished,
    dateModified: r.dateModified,
    keywords,
  });

  const webLd = webPageJsonLd({
    path,
    name: r.heroTitle || r.title,
    description: r.description,
    keywords,
  });

  const crumbs = breadcrumbJsonLd([
    { name: "Home", path: "/" },
    { name: "Rights", path: "/#rights" },
    { name: r.title.split("|")[0]?.trim() || r.title, path },
  ]);

  const longformMd = buildSeoLongformMarkdown({
    pageTitle: r.heroTitle || r.title,
    slug: r.slug,
    category: "rights",
    path,
  });

  const faqLd =
    r.faqs.length > 0
      ? faqPageJsonLd({
          faqs: r.faqs.map((f) => ({
            question: f.question,
            answer: f.answer,
          })),
        })
      : null;

  return (
    <>
      <JsonLdScript data={articleLd} />
      <JsonLdScript data={webLd} />
      <JsonLdScript data={crumbs} />
      {faqLd ? <JsonLdScript data={faqLd} /> : null}
      <ArticleChrome
        tocItems={tocItems}
        sidebarNote={
          r.countries?.length ? (
            <div className="rounded-2xl border border-border bg-white p-4 shadow-sm">
              <p className="font-heading text-sm font-semibold text-primary">
                Related country hubs
              </p>
              <ul className="mt-3 space-y-2 text-sm">
                {r.countries.map((slug) => (
                  <li key={slug}>
                    <Link
                      href={`/country/${slug}`}
                      className="font-medium text-ink/80 capitalize transition hover:text-primary"
                    >
                      {slug.replace(/-/g, " ")}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ) : (
            <p className="rounded-2xl border border-border bg-surface/80 p-4 text-xs text-ink/70">
              Use the outline to jump between explanation, steps, and FAQ.
            </p>
          )
        }
      >
        <article className="pb-8">
          <Breadcrumbs
            items={[
              { href: "/", label: "Home" },
              { href: "/#rights", label: "Rights" },
              { label: r.title.split("|")[0]?.trim() || r.title },
            ]}
          />
          <LegalWarning />
          <header className="border-b border-border pb-8">
            <h1 className="font-heading text-3xl font-bold leading-tight text-ink sm:text-4xl md:text-5xl lg:text-[2.75rem]">
              {r.heroTitle || r.title}
            </h1>
            <p className="mt-5 text-lg leading-relaxed text-ink/75">
              {r.description}
            </p>
            <p className="mt-4 text-sm font-medium text-slate-500">
              {minutes} min read · Updated {r.dateModified}
            </p>
          </header>

          <AdSlot />

          <ArticleSection title={RIGHTS_SECTIONS[0]}>
            {r.whatAreYourRights}
          </ArticleSection>

          <ArticleSection title={RIGHTS_SECTIONS[1]}>
            <ol className="list-decimal space-y-3 pl-5 marker:font-semibold marker:text-primary">
              {r.whatToDoSteps.map((step, i) => (
                <li key={i}>{step}</li>
              ))}
            </ol>
          </ArticleSection>

          <ArticleSection title={RIGHTS_SECTIONS[2]}>
            <ul className="list-disc space-y-3 pl-5 marker:text-primary">
              {r.commonMistakes.map((m, i) => (
                <li key={i}>{m}</li>
              ))}
            </ul>
          </ArticleSection>

          <AdSlot />

          <ArticleSection title={RIGHTS_SECTIONS[3]}>
            <div className="space-y-5">
              {r.scenarios.map((s, i) => (
                <div
                  key={i}
                  className="rounded-2xl border border-border bg-white p-5 shadow-sm"
                >
                  <h3 className="font-heading font-semibold text-primary">
                    {s.title}
                  </h3>
                  <p className="mt-2 text-[1.05rem] leading-relaxed text-ink/80 whitespace-pre-wrap">
                    {s.story}
                  </p>
                </div>
              ))}
            </div>
          </ArticleSection>

          <section id={slugifyHeading("FAQ")} className="scroll-mt-32">
            <h2 className="font-heading border-b border-border pb-3 text-xl font-semibold text-primary sm:text-2xl">
              FAQ
            </h2>
            <div className="mt-6">
              <FAQAccordion faqs={r.faqs} />
            </div>
          </section>

          <SeoLongFormSection markdown={longformMd} />

          <RelatedLinks items={resolveRelatedLinks(r)} />
        </article>
      </ArticleChrome>
    </>
  );
}
