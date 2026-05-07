import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { getAllCases, getCase } from "@/lib/content/loaders";
import { buildPageMetadata } from "@/lib/seo/metadata";
import {
  articleJsonLd,
  faqPageJsonLd,
  JsonLdScript,
} from "@/lib/seo/json-ld";
import { FAQAccordion } from "@/components/FAQAccordion";
import { RelatedLinks } from "@/components/RelatedLinks";
import { resolveRelatedLinks } from "@/lib/related";
import { AdSlot } from "@/components/ads/AdSlot";
import { WithSidebar } from "@/components/layout/WithSidebar";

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
  });
}

export default function CasePage({ params }: { params: { slug: string } }) {
  const c = getCase(params.slug);
  if (!c) notFound();

  const articleLd = articleJsonLd({
    path: `/cases/${c.slug}`,
    title: c.title,
    description: c.description,
    datePublished: c.datePublished,
    dateModified: c.dateModified,
  });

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
      {faqLd ? <JsonLdScript data={faqLd} /> : null}
      <WithSidebar sidebar={<AdSlot variant="sidebar" />}>
        <article>
          {c.isIllustrative ? (
            <p className="text-sm font-semibold text-accent">
              Illustrative teaching story — not a citation to a specific court judgment
            </p>
          ) : null}
          <h1 className="font-serif text-3xl md:text-4xl text-primary font-bold mt-2">
            {c.heroTitle || c.title}
          </h1>
          <p className="mt-4 text-lg text-ink/85 leading-relaxed">
            {c.description}
          </p>

          <AdSlot />

          <section className="mb-10">
            <h2 className="font-serif text-xl text-primary font-semibold border-b border-slate-200 pb-2 mb-3">
              Case background (simple story)
            </h2>
            <p className="text-ink/85 leading-relaxed whitespace-pre-wrap">
              {c.background}
            </p>
          </section>

          <section className="mb-10">
            <h2 className="font-serif text-xl text-primary font-semibold border-b border-slate-200 pb-2 mb-3">
              What happened (step-by-step)
            </h2>
            <ol className="list-decimal pl-5 space-y-2 text-ink/85">
              {c.timelineSteps.map((s, i) => (
                <li key={i}>{s}</li>
              ))}
            </ol>
          </section>

          <AdSlot />

          <section className="mb-10">
            <h2 className="font-serif text-xl text-primary font-semibold border-b border-slate-200 pb-2 mb-3">
              Court decision (summary)
            </h2>
            <p className="text-ink/85 leading-relaxed whitespace-pre-wrap">
              {c.courtDecision}
            </p>
          </section>

          <section className="mb-10">
            <h2 className="font-serif text-xl text-primary font-semibold border-b border-slate-200 pb-2 mb-3">
              Outcome
            </h2>
            <p className="text-ink/85 leading-relaxed whitespace-pre-wrap">
              {c.outcome}
            </p>
          </section>

          <section className="mb-10">
            <h2 className="font-serif text-xl text-primary font-semibold border-b border-slate-200 pb-2 mb-3">
              Key lesson learned
            </h2>
            <p className="text-ink/85 leading-relaxed whitespace-pre-wrap">
              {c.lessonLearned}
            </p>
          </section>

          {c.faqs?.length ? (
            <section className="mb-10">
              <h2 className="font-serif text-xl text-primary font-semibold border-b border-slate-200 pb-2 mb-3">
                FAQ
              </h2>
              <FAQAccordion faqs={c.faqs} />
            </section>
          ) : null}

          <RelatedLinks items={resolveRelatedLinks(c)} />
        </article>
      </WithSidebar>
    </>
  );
}
