import { notFound } from "next/navigation";
import type { Metadata } from "next";
import Link from "next/link";
import { getAllRights, getRights } from "@/lib/content/loaders";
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
  return getAllRights().map((r) => ({ topic: r.slug }));
}

export function generateMetadata({
  params,
}: {
  params: { topic: string };
}): Metadata {
  const r = getRights(params.topic);
  if (!r) return {};
  return buildPageMetadata({
    title: r.title,
    description: r.description,
    path: `/rights/${r.slug}`,
  });
}

export default function RightsPage({
  params,
}: {
  params: { topic: string };
}) {
  const r = getRights(params.topic);
  if (!r) notFound();

  const articleLd = articleJsonLd({
    path: `/rights/${r.slug}`,
    title: r.title,
    description: r.description,
    datePublished: r.datePublished,
    dateModified: r.dateModified,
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
      {faqLd ? <JsonLdScript data={faqLd} /> : null}
      <WithSidebar
        sidebar={
          <>
            <AdSlot variant="sidebar" />
            {r.countries?.length ? (
              <div className="text-sm border border-slate-200 rounded-lg p-3 bg-surface">
                <p className="font-semibold text-primary mb-2">Related hubs</p>
                <ul className="space-y-1">
                  {r.countries.map((slug) => (
                    <li key={slug}>
                      <Link
                        className="text-primary hover:underline capitalize"
                        href={`/country/${slug}`}
                      >
                        {slug.replace(/-/g, " ")}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ) : null}
          </>
        }
      >
        <article>
          <h1 className="font-serif text-3xl md:text-4xl text-primary font-bold">
            {r.heroTitle || r.title}
          </h1>
          <p className="mt-4 text-lg text-ink/85 leading-relaxed">
            {r.description}
          </p>

          <AdSlot />

          <section className="mb-10">
            <h2 className="font-serif text-xl text-primary font-semibold border-b border-slate-200 pb-2 mb-3">
              What your rights are (plain-language overview)
            </h2>
            <p className="text-ink/85 leading-relaxed whitespace-pre-wrap">
              {r.whatAreYourRights}
            </p>
          </section>

          <section className="mb-10">
            <h2 className="font-serif text-xl text-primary font-semibold border-b border-slate-200 pb-2 mb-3">
              Step-by-step: what to do
            </h2>
            <ol className="list-decimal pl-5 space-y-2 text-ink/85">
              {r.whatToDoSteps.map((step, i) => (
                <li key={i}>{step}</li>
              ))}
            </ol>
          </section>

          <section className="mb-10">
            <h2 className="font-serif text-xl text-primary font-semibold border-b border-slate-200 pb-2 mb-3">
              Common mistakes people make
            </h2>
            <ul className="list-disc pl-5 space-y-2 text-ink/85">
              {r.commonMistakes.map((m, i) => (
                <li key={i}>{m}</li>
              ))}
            </ul>
          </section>

          <AdSlot />

          <section className="mb-10">
            <h2 className="font-serif text-xl text-primary font-semibold border-b border-slate-200 pb-2 mb-3">
              Real-life style scenarios (illustrative)
            </h2>
            <div className="space-y-6">
              {r.scenarios.map((s, i) => (
                <div
                  key={i}
                  className="rounded-lg border border-slate-200 bg-white p-4"
                >
                  <h3 className="font-medium text-primary">{s.title}</h3>
                  <p className="mt-2 text-sm text-ink/85 leading-relaxed whitespace-pre-wrap">
                    {s.story}
                  </p>
                </div>
              ))}
            </div>
          </section>

          <section className="mb-10">
            <h2 className="font-serif text-xl text-primary font-semibold border-b border-slate-200 pb-2 mb-3">
              FAQ
            </h2>
            <FAQAccordion faqs={r.faqs} />
          </section>

          <RelatedLinks items={resolveRelatedLinks(r)} />
        </article>
      </WithSidebar>
    </>
  );
}
