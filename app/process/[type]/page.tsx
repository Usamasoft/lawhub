import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { getAllProcesses, getProcess } from "@/lib/content/loaders";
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
  return getAllProcesses().map((p) => ({ type: p.slug }));
}

export function generateMetadata({
  params,
}: {
  params: { type: string };
}): Metadata {
  const p = getProcess(params.type);
  if (!p) return {};
  return buildPageMetadata({
    title: p.title,
    description: p.description,
    path: `/process/${p.slug}`,
  });
}

export default function ProcessPage({
  params,
}: {
  params: { type: string };
}) {
  const p = getProcess(params.type);
  if (!p) notFound();

  const articleLd = articleJsonLd({
    path: `/process/${p.slug}`,
    title: p.title,
    description: p.description,
    datePublished: p.datePublished,
    dateModified: p.dateModified,
  });

  const faqLd =
    p.faqs.length > 0
      ? faqPageJsonLd({
          faqs: p.faqs.map((f) => ({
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
          <h1 className="font-serif text-3xl md:text-4xl text-primary font-bold">
            {p.heroTitle || p.title}
          </h1>
          <p className="mt-4 text-lg text-ink/85 leading-relaxed">
            {p.description}
          </p>

          <AdSlot />

          <section className="mb-10">
            <h2 className="font-serif text-xl text-primary font-semibold border-b border-slate-200 pb-2 mb-3">
              Overview
            </h2>
            <p className="text-ink/85 leading-relaxed whitespace-pre-wrap">
              {p.intro}
            </p>
          </section>

          <section className="mb-10">
            <h2 className="font-serif text-xl text-primary font-semibold border-b border-slate-200 pb-2 mb-3">
              Numbered steps
            </h2>
            <ol className="list-decimal pl-5 space-y-4 text-ink/85">
              {p.steps.map((s, i) => (
                <li key={i}>
                  <p className="font-medium text-ink">{s.title}</p>
                  <p className="mt-1 text-sm leading-relaxed whitespace-pre-wrap">
                    {s.description}
                  </p>
                </li>
              ))}
            </ol>
          </section>

          <AdSlot />

          <section className="mb-10">
            <h2 className="font-serif text-xl text-primary font-semibold border-b border-slate-200 pb-2 mb-3">
              FAQ
            </h2>
            <FAQAccordion faqs={p.faqs} />
          </section>

          <RelatedLinks items={resolveRelatedLinks(p)} />
        </article>
      </WithSidebar>
    </>
  );
}
