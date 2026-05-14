import type { Metadata } from "next";
import Link from "next/link";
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

const ABOUT_KW = buildOneHundredKeywords({
  kind: "legal",
  title: "About Global Rights Legal Knowledge Hub",
  slug: "about",
});

export const metadata: Metadata = buildPageMetadata({
  title: "About the platform",
  description:
    "Mission, editorial approach, and limitations of the Global Rights & Legal Knowledge Hub.",
  path: "/about",
  keywords: ABOUT_KW,
});

export default function AboutPage() {
  const path = "/about";
  const articleLd = articleJsonLd({
    path,
    title: "About",
    description: "About the Global Rights & Legal Knowledge Hub.",
    datePublished: "2026-01-01",
    dateModified: "2026-05-07",
    keywords: ABOUT_KW,
  });
  const webLd = webPageJsonLd({
    path,
    name: "About this platform",
    description:
      "Mission, editorial approach, and limitations of the Global Rights & Legal Knowledge Hub.",
    keywords: ABOUT_KW,
  });
  const crumbs = breadcrumbJsonLd([
    { name: "Home", path: "/" },
    { name: "About", path },
  ]);
  const longformMd = buildSeoLongformMarkdown({
    pageTitle: "About the Global Rights & Legal Knowledge Hub",
    slug: "about",
    category: "legal",
    path,
  });

  return (
    <>
      <JsonLdScript data={articleLd} />
      <JsonLdScript data={webLd} />
      <JsonLdScript data={crumbs} />
      <Container narrow className="py-12 md:py-16 lg:py-20">
        <article>
          <Breadcrumbs
            items={[{ href: "/", label: "Home" }, { label: "About" }]}
          />
          <header>
            <h1 className="font-heading text-3xl font-bold text-ink md:text-4xl lg:text-5xl">
              About this platform
            </h1>
            <p className="mt-4 text-base text-ink/75 md:text-lg">
              We build navigation-friendly legal orientation for readers who need
              clarity—not a substitute for counsel.
            </p>
          </header>
          <LegalWarning />
          <div className="prose prose-slate prose-lg mt-8 max-w-none prose-headings:font-heading prose-a:text-primary">
            <h2>Our mission</h2>
            <p>
              The Global Rights &amp; Legal Knowledge Hub organizes laws, rights,
              and procedures into predictable templates so people can learn
              faster, take better notes, and ask sharper questions.
            </p>
            <h2>What we publish</h2>
            <p>
              Country overviews, rights explainers, process guides, FAQ pages, and
              teaching case narratives. Content is generalized and may omit
              local exceptions.
            </p>
            <h2>What we do not do</h2>
            <p>
              We do not provide legal advice, predict outcomes, or tell you what
              you should do in your specific matter.
            </p>
            <p>
              <Link href="/contact" className="font-semibold">
                Contact
              </Link>{" "}
              for operational inquiries only—not for case-specific guidance.
            </p>
          </div>
          <SeoLongFormSection markdown={longformMd} />
        </article>
      </Container>
    </>
  );
}
