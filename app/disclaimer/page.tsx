import type { Metadata } from "next";
import { buildPageMetadata } from "@/lib/seo/metadata";
import { DISCLAIMER_SHORT } from "@/components/Disclaimer";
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

const DISCLAIMER_KW = buildOneHundredKeywords({
  kind: "legal",
  title: "Disclaimer Global Rights Legal Knowledge Hub",
  slug: "disclaimer",
});

export const metadata: Metadata = buildPageMetadata({
  title: "Disclaimer",
  description:
    "Disclaimer for the Global Rights & Legal Knowledge Hub. Content is for general information only and does not constitute legal advice.",
  path: "/disclaimer",
  keywords: DISCLAIMER_KW,
});

export default function DisclaimerPage() {
  const path = "/disclaimer";
  const articleLd = articleJsonLd({
    path,
    title: "Disclaimer",
    description: DISCLAIMER_SHORT,
    datePublished: "2026-01-01",
    dateModified: "2026-05-01",
    keywords: DISCLAIMER_KW,
  });
  const webLd = webPageJsonLd({
    path,
    name: "Disclaimer",
    description: DISCLAIMER_SHORT,
    keywords: DISCLAIMER_KW,
  });
  const crumbs = breadcrumbJsonLd([
    { name: "Home", path: "/" },
    { name: "Disclaimer", path },
  ]);
  const longformMd = buildSeoLongformMarkdown({
    pageTitle: "Disclaimer",
    slug: "disclaimer",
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
            items={[{ href: "/", label: "Home" }, { label: "Disclaimer" }]}
          />
          <header>
            <h1 className="font-heading mt-6 text-3xl font-bold text-ink md:text-4xl lg:text-5xl">
              Disclaimer
            </h1>
            <p className="mt-6 text-base leading-relaxed text-ink/80 md:text-lg">
              {DISCLAIMER_SHORT}
            </p>
          </header>
          <h2 className="font-heading mt-10 text-xl font-semibold text-primary md:text-2xl">
            No attorney–client relationship
          </h2>
          <p className="mt-3 text-base leading-relaxed text-ink/80 md:text-lg">
            Reading this website does not create an attorney–client relationship.
            No confidential relationship exists unless and until you engage a
            qualified lawyer under their local professional rules.
          </p>
          <h2 className="font-heading mt-10 text-xl font-semibold text-primary md:text-2xl">
            Accuracy and updates
          </h2>
          <p className="mt-3 text-base leading-relaxed text-ink/80 md:text-lg">
            Laws differ by jurisdiction and change over time. Pages may omit
            exceptions and localized rules. Verify with official sources or
            counsel before acting.
          </p>
          <h2 className="font-heading mt-10 text-xl font-semibold text-primary md:text-2xl">
            Third-party links
          </h2>
          <p className="mt-3 text-base leading-relaxed text-ink/80 md:text-lg">
            Links to official websites are provided for convenience. We do not
            control third-party content.
          </p>
          <SeoLongFormSection markdown={longformMd} />
        </article>
      </Container>
    </>
  );
}
