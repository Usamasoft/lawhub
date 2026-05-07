import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { getAllBlogPosts, getBlogPost } from "@/lib/content/loaders";
import { buildPageMetadata } from "@/lib/seo/metadata";
import { articleJsonLd, JsonLdScript } from "@/lib/seo/json-ld";
import { Prose } from "@/components/Prose";
import { RelatedLinks } from "@/components/RelatedLinks";
import { resolveRelatedLinks } from "@/lib/related";
import { AdSlot } from "@/components/ads/AdSlot";
import { WithSidebar } from "@/components/layout/WithSidebar";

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
  });
}

export default function BlogPostPage({
  params,
}: {
  params: { slug: string };
}) {
  const post = getBlogPost(params.slug);
  if (!post) notFound();

  const articleLd = articleJsonLd({
    path: `/blog/${post.slug}`,
    title: post.title,
    description: post.description,
    datePublished: post.datePublished,
    dateModified: post.dateModified,
  });

  return (
    <>
      <JsonLdScript data={articleLd} />
      <WithSidebar sidebar={<AdSlot variant="sidebar" />}>
        <article>
          <p className="text-sm text-slate-600">{post.datePublished}</p>
          <h1 className="font-serif text-3xl md:text-4xl text-primary font-bold mt-2">
            {post.heroTitle || post.title}
          </h1>
          <p className="mt-4 text-lg text-ink/85 leading-relaxed">
            {post.excerpt}
          </p>
          <AdSlot />
          <Prose markdown={post.bodyMarkdown} className="mt-8" />
          <AdSlot />
          <RelatedLinks items={resolveRelatedLinks(post)} heading="Related articles & guides" />
        </article>
      </WithSidebar>
    </>
  );
}
