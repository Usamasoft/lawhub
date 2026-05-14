import Link from "next/link";
import type { Metadata } from "next";
import { getAllBlogPosts } from "@/lib/content/loaders";
import { buildPageMetadata } from "@/lib/seo/metadata";
import {
  articleJsonLd,
  breadcrumbJsonLd,
  JsonLdScript,
  webPageJsonLd,
} from "@/lib/seo/json-ld";
import { Breadcrumbs } from "@/components/article/Breadcrumbs";
import { LegalWarning } from "@/components/article/LegalWarning";
import { Container } from "@/components/layout/Container";
import { buildOneHundredKeywords } from "@/lib/seo/hundred-keywords";
import { buildSeoLongformMarkdown } from "@/lib/seo/seo-longform-markdown";
import { SeoLongFormSection } from "@/components/seo/SeoLongFormSection";

const BLOG_INDEX_KW = buildOneHundredKeywords({
  kind: "blog-index",
  title: "Legal Blog Global Rights Legal Knowledge Hub",
  slug: "blog",
});

export const metadata: Metadata = buildPageMetadata({
  title: "Legal Blog | Global Rights & Legal Knowledge Hub",
  description:
    "Articles connecting rights topics, processes, and practical reading strategies. General legal information only.",
  path: "/blog",
  keywords: BLOG_INDEX_KW,
});

export default function BlogIndexPage() {
  const posts = getAllBlogPosts();
  const today = new Date().toISOString().split("T")[0];
  const path = "/blog";

  const articleLd = articleJsonLd({
    path,
    title: "Legal Blog",
    description:
      "Supporting articles for the Global Rights & Legal Knowledge Hub.",
    datePublished: "2026-04-01",
    dateModified: today,
    keywords: BLOG_INDEX_KW,
  });

  const webLd = webPageJsonLd({
    path,
    name: "Legal Blog index",
    description:
      "Editorial articles supporting rights literacy and procedural orientation.",
    keywords: BLOG_INDEX_KW,
  });

  const crumbs = breadcrumbJsonLd([
    { name: "Home", path: "/" },
    { name: "Blog", path },
  ]);

  const longformMd = buildSeoLongformMarkdown({
    pageTitle: "Legal Blog index",
    slug: "blog",
    category: "blog-index",
    path,
  });

  return (
    <>
      <JsonLdScript data={articleLd} />
      <JsonLdScript data={webLd} />
      <JsonLdScript data={crumbs} />
      <Container narrow className="py-12 md:py-16 lg:py-20">
        <article>
          <Breadcrumbs items={[{ href: "/", label: "Home" }, { label: "Blog" }]} />
          <LegalWarning />
          <header>
            <h1 className="font-heading text-3xl font-bold text-ink md:text-4xl lg:text-5xl">
              Legal blog
            </h1>
            <p className="mt-5 text-base leading-relaxed text-ink/75 md:text-lg">
              Short articles that connect country guides, rights explainers, and
              procedural routes—written for general learning, not tailored advice.
            </p>
          </header>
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
          <SeoLongFormSection markdown={longformMd} />
        </article>
      </Container>
    </>
  );
}
