import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { getAllFaqPages, getFaqPage } from "@/lib/content/loaders";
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
  return getAllFaqPages().map((f) => ({ slug: f.slug }));
}

export function generateMetadata({
  params,
}: {
  params: { slug: string };
}): Metadata {
  const f = getFaqPage(params.slug);
  if (!f) return {};
  return buildPageMetadata({
    title: f.title,
    description: f.description,
    path: `/faq/${f.slug}`,
  });
}

export default function FaqPage({ params }: { params: { slug: string } }) {
  const f = getFaqPage(params.slug);
  if (!f) notFound();

  const articleLd = articleJsonLd({
    path: `/faq/${f.slug}`,
    title: f.title,
    description: f.description,
    datePublished: f.datePublished,
    dateModified: f.dateModified,
  });

  const faqLd = faqPageJsonLd({
    faqs: f.faqs.map((x) => ({
      question: x.question,
      answer: x.answer,
    })),
  });

  return (
    <>
      <JsonLdScript data={articleLd} />
      <JsonLdScript data={faqLd} />
      <WithSidebar sidebar={<AdSlot variant="sidebar" />}>
        <article>
          <h1 className="font-serif text-3xl md:text-4xl text-primary font-bold">
            {f.heroTitle || f.title}
          </h1>
          <p className="mt-4 text-lg text-ink/85 leading-relaxed">
            {f.description}
          </p>
          <p className="mt-4 text-ink/85 leading-relaxed whitespace-pre-wrap">
            {f.topicSummary}
          </p>
          <AdSlot />
          <h2 className="mt-10 font-serif text-xl text-primary font-semibold border-b border-slate-200 pb-2 mb-3">
            Frequently asked questions
          </h2>
          <FAQAccordion faqs={f.faqs} />
          <RelatedLinks items={resolveRelatedLinks(f)} />
        </article>
      </WithSidebar>
    </>
  );
}
