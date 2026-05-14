import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { getAllProcesses, getProcess } from "@/lib/content/loaders";
import { buildPageMetadata } from "@/lib/seo/metadata";
import {
  articleJsonLd,
  faqPageJsonLd,
  breadcrumbJsonLd,
  howToJsonLd,
  JsonLdScript,
} from "@/lib/seo/json-ld";
import { PROCESS_KEYWORDS, HOMEPAGE_KEYWORDS, mergeKeywords } from "@/lib/seo/keywords";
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
    keywords: mergeKeywords(PROCESS_KEYWORDS, HOMEPAGE_KEYWORDS.slice(0, 20)),
    datePublished: p.datePublished,
    dateModified: p.dateModified,
  });
}

export default function ProcessPage({
  params,
}: {
  params: { type: string };
}) {
  const p = getProcess(params.type);
  if (!p) notFound();

  const blob = [
    p.intro,
    ...p.steps.map((s) => s.title + s.description),
    p.description,
  ].join(" ");
  const minutes = estimateReadingMinutesFromText(blob);

  const tocItems = [
    { id: slugifyHeading("Overview"), label: "Overview" },
    { id: slugifyHeading("Numbered steps"), label: "Numbered steps" },
    { id: slugifyHeading("FAQ"), label: "FAQ" },
  ];

  const articleLd = articleJsonLd({
    path: `/process/${p.slug}`,
    title: p.title,
    description: p.description,
    datePublished: p.datePublished,
    dateModified: p.dateModified,
    keywords: PROCESS_KEYWORDS.slice(0, 15),
  });

  const howTo = howToJsonLd({
    name: p.title,
    description: p.description,
    steps: p.steps,
  });

  const bcLd = breadcrumbJsonLd([
    { name: "Home", href: "/" },
    { name: "Guides", href: "/process/how-court-cases-work" },
    { name: p.title.split("|")[0]?.trim() || "Guide" },
  ]);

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
      <JsonLdScript data={howTo} />
      <JsonLdScript data={bcLd} />
      {faqLd ? <JsonLdScript data={faqLd} /> : null}
      <ArticleChrome tocItems={tocItems}>
        <article className="pb-8">
          <Breadcrumbs
            items={[
              { href: "/", label: "Home" },
              { href: "/process/how-court-cases-work", label: "Processes" },
              { label: p.title.split("|")[0]?.trim() || "Guide" },
            ]}
          />
          <LegalWarning />
          <header className="border-b border-border pb-8">
            <h1 className="font-heading text-3xl font-bold leading-tight text-ink sm:text-4xl md:text-5xl lg:text-[2.75rem]">
              {p.heroTitle || p.title}
            </h1>
            <p className="mt-5 text-lg leading-relaxed text-ink/75">
              {p.description}
            </p>
            <p className="mt-4 text-sm font-medium text-slate-500">
              {minutes} min read · Updated {p.dateModified}
            </p>
          </header>

          <AdSlot />

          <ArticleSection title="Overview">{p.intro}</ArticleSection>

          <ArticleSection title="Numbered steps">
            <ol className="list-decimal space-y-5 pl-5 marker:font-semibold marker:text-primary">
              {p.steps.map((s, i) => (
                <li key={i}>
                  <p className="font-heading font-semibold text-ink">{s.title}</p>
                  <p className="mt-2 text-[1.05rem] leading-relaxed text-ink/80 whitespace-pre-wrap">
                    {s.description}
                  </p>
                </li>
              ))}
            </ol>
          </ArticleSection>

          <AdSlot />

          <section id={slugifyHeading("FAQ")} className="scroll-mt-32">
            <h2 className="font-heading border-b border-border pb-3 text-xl font-semibold text-primary sm:text-2xl">
              FAQ
            </h2>
            <div className="mt-6">
              <FAQAccordion faqs={p.faqs} />
            </div>
          </section>

          <RelatedLinks items={resolveRelatedLinks(p)} />
        </article>
      </ArticleChrome>
    </>
  );
}
