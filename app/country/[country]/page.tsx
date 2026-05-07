import { notFound } from "next/navigation";
import { getAllCountries, getCountry } from "@/lib/content/loaders";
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
import type { Metadata } from "next";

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
  return buildPageMetadata({
    title: c.title,
    description: c.description,
    path: `/country/${c.slug}`,
  });
}

function Section({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) {
  return (
    <section className="mb-10">
      <h2 className="font-serif text-xl text-primary font-semibold border-b border-slate-200 pb-2 mb-3">
        {title}
      </h2>
      <div className="text-ink/85 leading-relaxed whitespace-pre-wrap">
        {children}
      </div>
    </section>
  );
}

export default function CountryPage({
  params,
}: {
  params: { country: string };
}) {
  const c = getCountry(params.country);
  if (!c) notFound();

  const articleLd = articleJsonLd({
    path: `/country/${c.slug}`,
    title: c.title,
    description: c.description,
    datePublished: c.datePublished,
    dateModified: c.dateModified,
  });

  const faqLd =
    c.faqs.length > 0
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
      <WithSidebar
        sidebar={
          <>
            <AdSlot variant="sidebar" />
            <p className="text-xs text-slate-600 leading-relaxed border border-slate-200 rounded-lg p-3 bg-surface">
              Use related links below the article to move between country context,
              rights topics, and procedural guides.
            </p>
          </>
        }
      >
        <article>
          <p className="text-sm text-accent font-semibold tracking-wide uppercase">
            {c.displayName}
          </p>
          <h1 className="font-serif text-3xl md:text-4xl text-primary font-bold mt-2">
            {c.heroTitle || c.title}
          </h1>
          <p className="mt-4 text-lg text-ink/85 leading-relaxed">
            {c.description}
          </p>
          <p className="mt-2 text-sm text-slate-600">
            Last reviewed (content):{" "}
            {c.lastReviewed || c.dateModified}
          </p>

          <AdSlot />
          <Section title="Overview of the legal system">
            {c.legalSystemOverview}
          </Section>
          <Section title="Constitutional rights summary">
            {c.constitutionalRightsSummary}
          </Section>
          <Section title="Criminal law basics">{c.criminalLawBasics}</Section>
          <Section title="Civil law basics">{c.civilLawBasics}</Section>
          <AdSlot />
          <Section title="Police and arrest procedures">
            {c.policeArrestProcedures}
          </Section>
          <Section title="Court system explanation">{c.courtSystem}</Section>
          <Section title="Emergency legal rights">
            {c.emergencyLegalRights}
          </Section>

          {c.sources?.length ? (
            <section className="mb-10">
              <h2 className="font-serif text-xl text-primary font-semibold border-b border-slate-200 pb-2 mb-3">
                Official sources (starting points)
              </h2>
              <ul className="list-disc pl-5 space-y-2 text-sm">
                {c.sources.map((s) => (
                  <li key={s}>
                    <a className="text-primary underline break-all" href={s}>
                      {s}
                    </a>
                  </li>
                ))}
              </ul>
            </section>
          ) : null}

          <section className="mb-10">
            <h2 className="font-serif text-xl text-primary font-semibold border-b border-slate-200 pb-2 mb-3">
              FAQ
            </h2>
            <FAQAccordion faqs={c.faqs} />
          </section>

          <RelatedLinks items={resolveRelatedLinks(c)} />
        </article>
      </WithSidebar>
    </>
  );
}
