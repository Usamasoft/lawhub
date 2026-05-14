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

const PRIVACY_KW = buildOneHundredKeywords({
  kind: "legal",
  title: "Privacy Policy Global Rights Legal Knowledge Hub",
  slug: "privacy",
});

export const metadata: Metadata = buildPageMetadata({
  title: "Privacy Policy",
  description:
    "How Global Rights & Legal Knowledge Hub handles privacy for a static informational website.",
  path: "/privacy",
  keywords: PRIVACY_KW,
});

export default function PrivacyPage() {
  const path = "/privacy";
  const articleLd = articleJsonLd({
    path,
    title: "Privacy Policy",
    description: "Privacy information for Global Rights & Legal Knowledge Hub.",
    datePublished: "2026-01-01",
    dateModified: "2026-05-01",
    keywords: PRIVACY_KW,
  });
  const webLd = webPageJsonLd({
    path,
    name: "Privacy policy",
    description:
      "Privacy practices for the Global Rights & Legal Knowledge Hub static site.",
    keywords: PRIVACY_KW,
  });
  const crumbs = breadcrumbJsonLd([
    { name: "Home", path: "/" },
    { name: "Privacy", path },
  ]);
  const longformMd = buildSeoLongformMarkdown({
    pageTitle: "Privacy Policy",
    slug: "privacy",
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
            items={[{ href: "/", label: "Home" }, { label: "Privacy" }]}
          />
          <div className="prose prose-slate prose-lg mt-6 max-w-none prose-headings:font-heading prose-h2:text-primary">
            <h1 className="font-heading text-3xl font-bold text-ink md:text-4xl lg:text-5xl">
              Privacy policy
            </h1>
            <p className="mt-4 text-base text-ink/80 md:text-lg">
              This site is designed as a static informational hub. It may use
              third-party scripts you enable (such as advertising providers)
              subject to their own policies. We describe common patterns below,
              but you should review vendor disclosures for any tools you activate
              in production.
            </p>
            <h2>Information you provide</h2>
            <p>
              If you email us via a contact address published on this site, we
              may retain messages only as needed to respond. Do not send
              confidential or urgent legal facts solely through informal
              channels.
            </p>
            <h2>Analytics and ads</h2>
            <p>
              If you configure advertising or analytics in your deployment, those
              providers may process device data as described in their policies.
              Disable or replace components you do not want.
            </p>
            <h2>Children</h2>
            <p>
              This site is intended for a general audience and does not knowingly
              collect children’s data as part of its core static content.
            </p>
          </div>
          <SeoLongFormSection markdown={longformMd} />
        </article>
      </Container>
    </>
  );
}
