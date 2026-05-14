import type { Metadata } from "next";
import { buildPageMetadata } from "@/lib/seo/metadata";
import {
  articleJsonLd,
  breadcrumbJsonLd,
  JsonLdScript,
  webPageJsonLd,
} from "@/lib/seo/json-ld";
import { Breadcrumbs } from "@/components/article/Breadcrumbs";
import { Container } from "@/components/layout/Container";
import { buildOneHundredKeywords } from "@/lib/seo/hundred-keywords";
import { buildSeoLongformMarkdown } from "@/lib/seo/seo-longform-markdown";
import { SeoLongFormSection } from "@/components/seo/SeoLongFormSection";

const CONTACT_KW = buildOneHundredKeywords({
  kind: "legal",
  title: "Contact Global Rights Legal Knowledge Hub",
  slug: "contact",
});

export const metadata: Metadata = buildPageMetadata({
  title: "Contact",
  description:
    "Contact information placeholder for Global Rights & Legal Knowledge Hub.",
  path: "/contact",
  keywords: CONTACT_KW,
});

export default function ContactPage() {
  const path = "/contact";
  const articleLd = articleJsonLd({
    path,
    title: "Contact",
    description: "Contact the Global Rights & Legal Knowledge Hub maintainer.",
    datePublished: "2026-01-01",
    dateModified: "2026-05-01",
    keywords: CONTACT_KW,
  });
  const webLd = webPageJsonLd({
    path,
    name: "Contact",
    description: "Operational contact for the Global Rights & Legal Knowledge Hub.",
    keywords: CONTACT_KW,
  });
  const crumbs = breadcrumbJsonLd([
    { name: "Home", path: "/" },
    { name: "Contact", path },
  ]);
  const longformMd = buildSeoLongformMarkdown({
    pageTitle: "Contact",
    slug: "contact",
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
            items={[{ href: "/", label: "Home" }, { label: "Contact" }]}
          />
          <header>
            <h1 className="font-heading mt-6 text-3xl font-bold text-ink md:text-4xl lg:text-5xl">
              Contact
            </h1>
            <p className="mt-5 text-base leading-relaxed text-ink/75 md:text-lg">
              Replace this section with your public inquiry email or form. Do not
              use informal contact paths for urgent legal emergencies.
            </p>
          </header>
          <div className="mt-8 rounded-2xl border border-border bg-white p-6 shadow-card">
            <p className="text-sm font-medium text-slate-600">Email (placeholder)</p>
            <a
              className="mt-2 inline-block text-lg font-semibold text-primary underline-offset-4 hover:underline"
              href="mailto:hello@your-domain.com"
            >
              hello@your-domain.com
            </a>
          </div>
          <SeoLongFormSection markdown={longformMd} />
        </article>
      </Container>
    </>
  );
}
