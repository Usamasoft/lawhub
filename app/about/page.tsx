import type { Metadata } from "next";
import Link from "next/link";
import { buildPageMetadata } from "@/lib/seo/metadata";
import { articleJsonLd, JsonLdScript } from "@/lib/seo/json-ld";
import { Breadcrumbs } from "@/components/article/Breadcrumbs";
import { LegalWarning } from "@/components/article/LegalWarning";
import { Container } from "@/components/layout/Container";
import { ABOUT_KEYWORDS } from "@/lib/seo/keywords";

export const metadata: Metadata = buildPageMetadata({
  title: "About the Global Rights & Legal Knowledge Hub",
  description:
    "Learn about the Global Rights & Legal Knowledge Hub — structured legal orientation across major jurisdictions, written for clarity rather than tailored advice.",
  path: "/about",
  keywords: ABOUT_KEYWORDS,
});

export default function AboutPage() {
  const articleLd = articleJsonLd({
    path: "/about",
    title: "About the Global Rights & Legal Knowledge Hub",
    description:
      "About the Global Rights & Legal Knowledge Hub — free rights and process explainers with prominent disclaimers.",
    datePublished: "2026-01-01",
    dateModified: "2026-05-07",
  });

  return (
    <>
      <JsonLdScript data={articleLd} />
      <Container narrow className="py-12 md:py-16 lg:py-20">
        <Breadcrumbs
          items={[{ href: "/", label: "Home" }, { label: "About" }]}
        />
        <h1 className="font-heading text-3xl font-bold text-ink md:text-4xl lg:text-5xl">
          About this platform
        </h1>
        <p className="mt-4 text-base text-ink/75 md:text-lg">
          We build navigation-friendly legal orientation for readers who need
          clarity—not a substitute for counsel.
        </p>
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
      </Container>
    </>
  );
}
