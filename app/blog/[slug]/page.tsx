import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { getAllBlogPosts, getBlogPost } from "@/lib/content/loaders";
import { buildPageMetadata } from "@/lib/seo/metadata";
import { articleJsonLd, breadcrumbJsonLd, JsonLdScript } from "@/lib/seo/json-ld";
import { Prose } from "@/components/Prose";
import { RelatedLinks } from "@/components/RelatedLinks";
import { resolveRelatedLinks } from "@/lib/related";
import { AdSlot } from "@/components/ads/AdSlot";
import { ArticleChrome } from "@/components/article/ArticleChrome";
import { Breadcrumbs } from "@/components/article/Breadcrumbs";
import { LegalWarning } from "@/components/article/LegalWarning";
import { estimateReadingMinutesFromText } from "@/lib/reading-time";
import { slugifyHeading } from "@/lib/slugify";
import { BLOG_KEYWORDS, HOMEPAGE_KEYWORDS, mergeKeywords } from "@/lib/seo/keywords";

export function generateStaticParams() {
  return getAllBlogPosts().map((p) => ({ slug: p.slug }));
}

export function generateMetadata({
  params,
}: {
  params: { slug: string };
}): Metadata {
  const post = getBlogPost(params.slug);
  if (!post) return {};
  return buildPageMetadata({
    title: post.title,
    description: post.description,
    path: `/blog/${post.slug}`,
    keywords: mergeKeywords(BLOG_KEYWORDS, HOMEPAGE_KEYWORDS.slice(0, 20)),
    datePublished: post.datePublished,
    dateModified: post.dateModified,
  });
}

export default function BlogPostPage({
  params,
}: {
  params: { slug: string };
}) {
  const post = getBlogPost(params.slug);
  if (!post) notFound();

  const minutes = estimateReadingMinutesFromText(
    post.bodyMarkdown + post.excerpt + post.description,
  );

  const articleLd = articleJsonLd({
    path: `/blog/${post.slug}`,
    title: post.title,
    description: post.description,
    datePublished: post.datePublished,
    dateModified: post.dateModified,
    keywords: BLOG_KEYWORDS.slice(0, 15),
  });

  const bcLd = breadcrumbJsonLd([
    { name: "Home", href: "/" },
    { name: "Blog", href: "/blog" },
    { name: post.title.split("|")[0]?.trim() || "Article" },
  ]);

  const tocItems = [
    { id: slugifyHeading("Article"), label: "Article" },
    { id: slugifyHeading("Related"), label: "Related" },
  ];

  return (
    <>
      <JsonLdScript data={articleLd} />
      <JsonLdScript data={bcLd} />
      <ArticleChrome tocItems={tocItems}>
        <article className="pb-8">
          <Breadcrumbs
            items={[
              { href: "/", label: "Home" },
              { href: "/blog", label: "Blog" },
              { label: post.title.split("|")[0]?.trim() || "Article" },
            ]}
          />
          <LegalWarning />
          <header id={slugifyHeading("Article")} className="scroll-mt-32 border-b border-border pb-8">
            <time className="text-xs font-bold uppercase tracking-wide text-slate-500">
              {post.datePublished}
            </time>
            <h1 className="font-heading mt-3 text-3xl font-bold leading-tight text-ink sm:text-4xl md:text-5xl lg:text-[2.75rem]">
              {post.heroTitle || post.title}
            </h1>
            <p className="mt-5 text-base leading-relaxed text-ink/75 md:text-lg">
              {post.excerpt}
            </p>
            <p className="mt-4 text-sm font-medium text-slate-500">
              {minutes} min read · Updated {post.dateModified}
            </p>
          </header>
          <AdSlot />
          <div className="mt-10">
            <Prose markdown={post.bodyMarkdown} className="prose-lg" />
          </div>
          <AdSlot />
          <div id={slugifyHeading("Related")} className="scroll-mt-32">
            <RelatedLinks
              items={resolveRelatedLinks(post)}
              heading="Related articles & guides"
            />
          </div>
        </article>
      </ArticleChrome>
    </>
  );
}
