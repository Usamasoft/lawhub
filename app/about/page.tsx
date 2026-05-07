import type { Metadata } from "next";
import Link from "next/link";
import { buildPageMetadata } from "@/lib/seo/metadata";
import { articleJsonLd, JsonLdScript } from "@/lib/seo/json-ld";
import { Breadcrumbs } from "@/components/article/Breadcrumbs";
import { LegalWarning } from "@/components/article/LegalWarning";

export const metadata: Metadata = buildPageMetadata({
  title: "About the platform",
  description:
    "Mission, editorial approach, and limitations of the Global Rights & Legal Knowledge Hub.",
  path: "/about",
});

export default function AboutPage() {
  const articleLd = articleJsonLd({
    path: "/about",
    title: "About",
    description: "About the Global Rights & Legal Knowledge Hub.",
    datePublished: "2026-01-01",
    dateModified: "2026-05-07",
  });

  return (
    <>
      <JsonLdScript data={articleLd} />
      <div className="mx-auto max-w-3xl px-4 py-12 md:py-16">
        <Breadcrumbs
          items={[{ href: "/", label: "Home" }, { label: "About" }]}
        />
        <h1 className="font-heading text-4xl font-bold text-ink">
          About this platform
        </h1>
        <p className="mt-4 text-lg text-ink/75">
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
      </div>
    </>
  );
}
