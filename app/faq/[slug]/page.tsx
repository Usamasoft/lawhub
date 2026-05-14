import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { getAllFaqPages, getFaqPage } from "@/lib/content/loaders";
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
  return getAllFaqPages().map((f) => ({ slug: f.slug }));
}

export function generateMetadata({
  params,
}: {
  params: { slug: string };
}): Metadata {
  const f = getFaqPage(params.slug);
  if (!f) return {};
  const keywords = buildOneHundredKeywords({
    kind: "faq",
    title: f.title,
    slug: f.slug,
  });
  return buildPageMetadata({
    title: f.title,
    description: f.description,
    path: `/faq/${f.slug}`,
    keywords,
  });
}

export default function FaqPage({ params }: { params: { slug: string } }) {
  const f = getFaqPage(params.slug);
  if (!f) notFound();

  const path = `/faq/${f.slug}`;
  const keywords = buildOneHundredKeywords({
    kind: "faq",
    title: f.title,
    slug: f.slug,
  });

  const blob = [
    f.topicSummary,
    f.description,
    ...f.faqs.map((q) => q.question + q.answer),
  ].join(" ");
  const minutes = estimateReadingMinutesFromText(blob);

  const tocItems = [
    { id: slugifyHeading("Overview"), label: "Overview" },
    { id: slugifyHeading("FAQ"), label: "Questions" },
    {
      id: EXTENDED_REFERENCE_ID,
      label: "Extended reference (deep read)",
    },
  ];

  const articleLd = articleJsonLd({
    path,
    title: f.title,
    description: f.description,
    datePublished: f.datePublished,
    dateModified: f.dateModified,
    keywords,
  });

  const webLd = webPageJsonLd({
    path,
    name: f.heroTitle || f.title,
    description: f.description,
    keywords,
  });

  const crumbs = breadcrumbJsonLd([
    { name: "Home", path: "/" },
    { name: "FAQ topics", path: "/faq/faq-evidence-basics" },
    { name: f.title.split("|")[0]?.trim() || "FAQ", path },
  ]);

  const longformMd = buildSeoLongformMarkdown({
    pageTitle: f.heroTitle || f.title,
    slug: f.slug,
    category: "faq",
    path,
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
      <JsonLdScript data={webLd} />
      <JsonLdScript data={crumbs} />
      <JsonLdScript data={faqLd} />
      <ArticleChrome tocItems={tocItems}>
        <article className="pb-8">
          <Breadcrumbs
            items={[
              { href: "/", label: "Home" },
              { href: "/faq/faq-evidence-basics", label: "FAQ topics" },
              { label: f.title.split("|")[0]?.trim() || "FAQ" },
            ]}
          />
          <LegalWarning />
          <header className="border-b border-border pb-8">
            <h1 className="font-heading text-3xl font-bold leading-tight text-ink sm:text-4xl md:text-5xl lg:text-[2.75rem]">
              {f.heroTitle || f.title}
            </h1>
            <p className="mt-5 text-lg leading-relaxed text-ink/75">
              {f.description}
            </p>
            <p className="mt-4 text-sm font-medium text-slate-500">
              {minutes} min read · Updated {f.dateModified}
            </p>
          </header>
          <ArticleSection id={slugifyHeading("Overview")} title="Overview">
            {f.topicSummary}
          </ArticleSection>
          <AdSlot />
          <section id={slugifyHeading("FAQ")} className="scroll-mt-32">
            <h2 className="font-heading border-b border-border pb-3 text-xl font-semibold text-primary sm:text-2xl">
              Frequently asked questions
            </h2>
            <div className="mt-6">
              <FAQAccordion faqs={f.faqs} />
            </div>
          </section>
          <SeoLongFormSection markdown={longformMd} />
          <RelatedLinks items={resolveRelatedLinks(f)} />
        </article>
      </ArticleChrome>
    </>
  );
}
