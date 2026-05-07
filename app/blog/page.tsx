import Link from "next/link";
import type { Metadata } from "next";
import { getAllBlogPosts } from "@/lib/content/loaders";
import { buildPageMetadata } from "@/lib/seo/metadata";
import { articleJsonLd, JsonLdScript } from "@/lib/seo/json-ld";

export const metadata: Metadata = buildPageMetadata({
  title: "Legal Blog | Global Rights & Legal Knowledge Hub",
  description:
    "Articles connecting rights topics, processes, and practical reading strategies. General legal information only.",
  path: "/blog",
});

export default function BlogIndexPage() {
  const posts = getAllBlogPosts();
  const today = new Date().toISOString().split("T")[0];
  const articleLd = articleJsonLd({
    path: "/blog",
    title: "Legal Blog",
    description:
      "Supporting articles for the Global Rights & Legal Knowledge Hub.",
    datePublished: "2026-04-01",
    dateModified: today,
  });

  return (
    <>
      <JsonLdScript data={articleLd} />
      <div className="mx-auto max-w-3xl px-4 py-10">
        <h1 className="font-serif text-3xl md:text-4xl text-primary font-bold">
          Legal blog
        </h1>
        <p className="mt-4 text-lg text-ink/85 leading-relaxed">
          Short articles that connect country guides, rights explainers, and
          procedural routes—written for general learning, not tailored advice.
        </p>
        <ul className="mt-10 space-y-6">
          {posts.map((p) => (
            <li
              key={p.slug}
              className="rounded-lg border border-slate-200 bg-white p-5 shadow-sm"
            >
              <Link
                href={`/blog/${p.slug}`}
                className="font-serif text-xl text-primary font-semibold hover:underline"
              >
                {p.title}
              </Link>
              <p className="mt-2 text-sm text-slate-600">{p.datePublished}</p>
              <p className="mt-2 text-ink/80">{p.excerpt}</p>
            </li>
          ))}
        </ul>
      </div>
    </>
  );
}
