import Link from "next/link";
import type { Metadata } from "next";
import { getAllBlogPosts } from "@/lib/content/loaders";
import { buildPageMetadata } from "@/lib/seo/metadata";
import { articleJsonLd, itemListJsonLd, JsonLdScript } from "@/lib/seo/json-ld";
import { Breadcrumbs } from "@/components/article/Breadcrumbs";
import { LegalWarning } from "@/components/article/LegalWarning";
import { Container } from "@/components/layout/Container";
import { BLOG_KEYWORDS } from "@/lib/seo/keywords";

export const metadata: Metadata = buildPageMetadata({
  title: "Legal Blog | Rights, Process & Research Explainers",
  description:
    "Plain-language articles on reading statutes safely, consumer tools, and cross-border remote work basics—informational legal literacy, not counsel.",
  path: "/blog",
  keywords: BLOG_KEYWORDS,
});

export default function BlogIndexPage() {
  const posts = getAllBlogPosts();
  const today = new Date().toISOString().split("T")[0];
  const articleLd = articleJsonLd({
    path: "/blog",
    title: "Legal Blog — Rights, Process & Research Explainers",
    description:
      "Editorial articles supporting the Global Rights & Legal Knowledge Hub: methodology, tools, and careful reading of legal sources.",
    datePublished: "2026-04-01",
    dateModified: today,
  });

  const listLd = itemListJsonLd(
    "Legal blog articles",
    posts.map((p, i) => ({
      name: p.title,
      url: `/blog/${p.slug}`,
      description: p.excerpt,
      position: i + 1,
    })),
  );

  return (
    <>
      <JsonLdScript data={articleLd} />
      <JsonLdScript data={listLd} />
      <Container narrow className="py-12 md:py-16 lg:py-20">
        <Breadcrumbs items={[{ href: "/", label: "Home" }, { label: "Blog" }]} />
        <LegalWarning />
        <h1 className="font-heading text-3xl font-bold text-ink md:text-4xl lg:text-5xl">
          Legal blog
        </h1>
        <p className="mt-5 text-base leading-relaxed text-ink/75 md:text-lg">
          Short articles that connect country guides, rights explainers, and
          procedural routes—written for general learning, not tailored advice.
        </p>
        <ul className="mt-12 space-y-5">
          {posts.map((p) => (
            <li
              key={p.slug}
              className="group rounded-2xl border border-border bg-white p-6 shadow-card transition hover:border-primary/20 hover:shadow-card-hover"
            >
              <time className="text-xs font-bold uppercase tracking-wide text-slate-500">
                {p.datePublished}
              </time>
              <Link
                href={`/blog/${p.slug}`}
                className="mt-2 block font-heading text-xl font-semibold text-primary group-hover:underline"
              >
                {p.title}
              </Link>
              <p className="mt-2 text-ink/75">{p.excerpt}</p>
              <span className="mt-4 inline-block text-sm font-semibold text-primary">
                Read more →
              </span>
            </li>
          ))}
        </ul>
      </Container>
    </>
  );
}
