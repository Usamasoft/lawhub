import { notFound } from "next/navigation";
import { getAllCountries, getCountry } from "@/lib/content/loaders";
import { buildPageMetadata } from "@/lib/seo/metadata";
import {
  articleJsonLd,
  breadcrumbJsonLd,
  faqPageJsonLd,
  JsonLdScript,
  webPageJsonLd,
} from "@/lib/seo/json-ld";
import { FAQAccordion } from "@/components/FAQAccordion";
import { RelatedLinks } from "@/components/RelatedLinks";
import { resolveRelatedLinks } from "@/lib/related";
import { AdSlot } from "@/components/ads/AdSlot";
import type { Metadata } from "next";
import { ArticleChrome } from "@/components/article/ArticleChrome";
import { Breadcrumbs } from "@/components/article/Breadcrumbs";
import { LegalWarning } from "@/components/article/LegalWarning";
import { ArticleSection } from "@/components/article/ArticleSection";
import { estimateReadingMinutesFromText } from "@/lib/reading-time";
import { slugifyHeading } from "@/lib/slugify";
import { buildOneHundredKeywords } from "@/lib/seo/hundred-keywords";
import {
  buildSeoLongformMarkdown,
  EXTENDED_REFERENCE_ID,
} from "@/lib/seo/seo-longform-markdown";
import { SeoLongFormSection } from "@/components/seo/SeoLongFormSection";

export function generateStaticParams() {
  return getAllCountries().map((c) => ({ country: c.slug }));
}

export function generateMetadata({
  params,
}: {
  params: { country: string };
}): Metadata {
  const c = getCountry(params.country);
  if (!c) return {};
  const keywords = buildOneHundredKeywords({
    kind: "country",
    title: c.title,
    slug: c.slug,
    displayName: c.displayName,
  });
  return buildPageMetadata({
    title: c.title,
    description: c.description,
    path: `/country/${c.slug}`,
    keywords,
  });
}

const SECTION_TITLES = [
  "Overview of the legal system",
  "Constitutional rights summary",
  "Criminal law basics",
  "Civil law basics",
  "Police and arrest procedures",
  "Court system explanation",
  "Emergency legal rights",
] as const;

export default function CountryPage({
  params,
}: {
  params: { country: string };
}) {
  const c = getCountry(params.country);
  if (!c) notFound();

  const keywords = buildOneHundredKeywords({
    kind: "country",
    title: c.title,
    slug: c.slug,
    displayName: c.displayName,
  });

  const bodyBlob = [
    c.legalSystemOverview,
    c.constitutionalRightsSummary,
    c.criminalLawBasics,
    c.civilLawBasics,
    c.policeArrestProcedures,
    c.courtSystem,
    c.emergencyLegalRights,
    (c.sources ?? []).join(" "),
  ].join(" ");

  const minutes = estimateReadingMinutesFromText(bodyBlob + c.description);

  const tocItems = [
    ...SECTION_TITLES.map((t) => ({
      id: slugifyHeading(t),
      label: t,
    })),
    ...(c.sources?.length
      ? [{ id: slugifyHeading("Official sources"), label: "Official sources" }]
      : []),
    { id: slugifyHeading("FAQ"), label: "FAQ" },
    {
      id: EXTENDED_REFERENCE_ID,
      label: "Extended reference (deep read)",
    },
  ];

  const path = `/country/${c.slug}`;

  const articleLd = articleJsonLd({
    path,
    title: c.title,
    description: c.description,
    datePublished: c.datePublished,
    dateModified: c.dateModified,
    keywords,
  });

  const webLd = webPageJsonLd({
    path,
    name: c.heroTitle || c.title,
    description: c.description,
    keywords,
  });

  const crumbs = breadcrumbJsonLd([
    { name: "Home", path: "/" },
    { name: "Countries", path: "/#country-grid" },
    { name: c.displayName, path },
  ]);

  const faqLd =
    c.faqs.length > 0
      ? faqPageJsonLd({
          faqs: c.faqs.map((f) => ({
            question: f.question,
            answer: f.answer,
          })),
        })
      : null;

  const longformMd = buildSeoLongformMarkdown({
    pageTitle: c.heroTitle || c.title,
    slug: c.slug,
    category: "country",
    path,
  });

  return (
    <>
      <JsonLdScript data={articleLd} />
      <JsonLdScript data={webLd} />
      <JsonLdScript data={crumbs} />
      {faqLd ? <JsonLdScript data={faqLd} /> : null}
      <ArticleChrome
        tocItems={tocItems}
        sidebarNote={
          <p className="rounded-2xl border border-border bg-surface/80 p-4 text-xs leading-relaxed text-ink/70">
            Jump to a section using the outline, or follow related guides at the
            bottom of the article.
          </p>
        }
      >
        <article className="pb-8">
          <Breadcrumbs
            items={[
              { href: "/", label: "Home" },
              { href: "/#country-grid", label: "Countries" },
              { label: c.displayName },
            ]}
          />
          <LegalWarning />
          <header className="border-b border-border pb-8">
            <p className="text-xs font-bold uppercase tracking-wider text-accent">
              {c.displayName}
            </p>
            <h1 className="font-heading mt-3 text-3xl font-bold leading-tight text-ink sm:text-4xl md:text-5xl lg:text-[2.75rem]">
              {c.heroTitle || c.title}
            </h1>
            <p className="mt-5 text-lg leading-relaxed text-ink/75">
              {c.description}
            </p>
            <p className="mt-4 text-sm font-medium text-slate-500">
              {minutes} min read · Last reviewed:{" "}
              {c.lastReviewed || c.dateModified}
            </p>
          </header>

          <AdSlot />
          <ArticleSection title="Overview of the legal system">
            {c.legalSystemOverview}
          </ArticleSection>
          <ArticleSection title="Constitutional rights summary">
            {c.constitutionalRightsSummary}
          </ArticleSection>
          <ArticleSection title="Criminal law basics">
            {c.criminalLawBasics}
          </ArticleSection>
          <ArticleSection title="Civil law basics">{c.civilLawBasics}</ArticleSection>
          <AdSlot />
          <ArticleSection title="Police and arrest procedures">
            {c.policeArrestProcedures}
          </ArticleSection>
          <ArticleSection title="Court system explanation">
            {c.courtSystem}
          </ArticleSection>
          <ArticleSection title="Emergency legal rights">
            {c.emergencyLegalRights}
          </ArticleSection>

          {c.sources?.length ? (
            <ArticleSection
              id={slugifyHeading("Official sources")}
              title="Official sources (starting points)"
            >
              <ul className="list-disc space-y-2 pl-5 text-[1.05rem]">
                {c.sources.map((s) => (
                  <li key={s}>
                    <a
                      className="font-medium text-primary underline break-all underline-offset-2"
                      href={s}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      {s}
                    </a>
                  </li>
                ))}
              </ul>
            </ArticleSection>
          ) : null}

          <section id={slugifyHeading("FAQ")} className="scroll-mt-32">
            <h2 className="font-heading border-b border-border pb-3 text-xl font-semibold text-primary sm:text-2xl">
              FAQ
            </h2>
            <div className="mt-6">
              <FAQAccordion faqs={c.faqs} />
            </div>
          </section>

          <SeoLongFormSection markdown={longformMd} />

          <RelatedLinks items={resolveRelatedLinks(c)} />
        </article>
      </ArticleChrome>
    </>
  );
}
