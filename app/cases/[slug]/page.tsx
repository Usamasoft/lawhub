import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { getAllCases, getCase } from "@/lib/content/loaders";
import { buildPageMetadata } from "@/lib/seo/metadata";
import {
  articleJsonLd,
  faqPageJsonLd,
  breadcrumbJsonLd,
  JsonLdScript,
} from "@/lib/seo/json-ld";
import { CASES_KEYWORDS, HOMEPAGE_KEYWORDS, mergeKeywords } from "@/lib/seo/keywords";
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
  return getAllCases().map((c) => ({ slug: c.slug }));
}

export function generateMetadata({
  params,
}: {
  params: { slug: string };
}): Metadata {
  const item = getCase(params.slug);
  if (!item) return {};
  return buildPageMetadata({
    title: item.title,
    description: item.description,
    path: `/cases/${item.slug}`,
    keywords: mergeKeywords(CASES_KEYWORDS, HOMEPAGE_KEYWORDS.slice(0, 20)),
    datePublished: item.datePublished,
    dateModified: item.dateModified,
  });
}

const CASE_SECTIONS = [
  "Case background (simple story)",
  "What happened (step-by-step)",
  "Court decision (summary)",
  "Outcome",
  "Key lesson learned",
] as const;

export default function CasePage({ params }: { params: { slug: string } }) {
  const c = getCase(params.slug);
  if (!c) notFound();

  const blob = [
    c.background,
    ...c.timelineSteps,
    c.courtDecision,
    c.outcome,
    c.lessonLearned,
    c.description,
  ].join(" ");
  const minutes = estimateReadingMinutesFromText(blob);

  const tocItems = [
    ...CASE_SECTIONS.map((t) => ({ id: slugifyHeading(t), label: t })),
    ...(c.faqs?.length
      ? [{ id: slugifyHeading("FAQ"), label: "FAQ" }]
      : []),
  ];

  const articleLd = articleJsonLd({
    path: `/cases/${c.slug}`,
    title: c.title,
    description: c.description,
    datePublished: c.datePublished,
    dateModified: c.dateModified,
    keywords: CASES_KEYWORDS.slice(0, 15),
  });

  const bcLd = breadcrumbJsonLd([
    { name: "Home", href: "/" },
    { name: "Cases", href: "/cases/illustrative-arrest-timeline" },
    { name: c.title.split("|")[0]?.trim() || "Case" },
  ]);

  const faqLd =
    c.faqs?.length
      ? faqPageJsonLd({
          faqs: c.faqs.map((f) => ({
            question: f.question,
            answer: f.answer,
          })),
        })
      : null;

  return (
    <>
      <JsonLdScript data={articleLd} />
      <JsonLdScript data={bcLd} />
      {faqLd ? <JsonLdScript data={faqLd} /> : null}
      <ArticleChrome tocItems={tocItems}>
        <article className="pb-8">
          <Breadcrumbs
            items={[
              { href: "/", label: "Home" },
              { href: "/cases/illustrative-arrest-timeline", label: "Cases" },
              { label: c.title.split("|")[0]?.trim() || "Case" },
            ]}
          />
          <LegalWarning />
          <header className="border-b border-border pb-8">
            {c.isIllustrative ? (
              <p className="inline-flex rounded-full bg-accent/15 px-3 py-1 text-xs font-bold uppercase tracking-wide text-accent">
                Illustrative story — not a court citation
              </p>
            ) : null}
            <h1 className="font-heading mt-4 text-3xl font-bold leading-tight text-ink sm:text-4xl md:text-5xl lg:text-[2.75rem]">
              {c.heroTitle || c.title}
            </h1>
            <p className="mt-5 text-lg leading-relaxed text-ink/75">
              {c.description}
            </p>
            <p className="mt-4 text-sm font-medium text-slate-500">
              {minutes} min read · Updated {c.dateModified}
            </p>
          </header>

          <AdSlot />

          <ArticleSection title={CASE_SECTIONS[0]}>{c.background}</ArticleSection>
          <ArticleSection title={CASE_SECTIONS[1]}>
            <ol className="list-decimal space-y-3 pl-5 marker:font-semibold marker:text-primary">
              {c.timelineSteps.map((s, i) => (
                <li key={i}>{s}</li>
              ))}
            </ol>
          </ArticleSection>

          <AdSlot />

          <ArticleSection title={CASE_SECTIONS[2]}>{c.courtDecision}</ArticleSection>
          <ArticleSection title={CASE_SECTIONS[3]}>{c.outcome}</ArticleSection>
          <ArticleSection title={CASE_SECTIONS[4]}>{c.lessonLearned}</ArticleSection>

          {c.faqs?.length ? (
            <section id={slugifyHeading("FAQ")} className="scroll-mt-32">
              <h2 className="font-heading border-b border-border pb-3 text-xl font-semibold text-primary sm:text-2xl">
                FAQ
              </h2>
              <div className="mt-6">
                <FAQAccordion faqs={c.faqs} />
              </div>
            </section>
          ) : null}

          <RelatedLinks items={resolveRelatedLinks(c)} />
        </article>
      </ArticleChrome>
    </>
  );
}
