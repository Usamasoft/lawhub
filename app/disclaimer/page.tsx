import type { Metadata } from "next";
import { buildPageMetadata } from "@/lib/seo/metadata";
import { DISCLAIMER_SHORT } from "@/components/Disclaimer";
import { articleJsonLd, JsonLdScript } from "@/lib/seo/json-ld";
import { Breadcrumbs } from "@/components/article/Breadcrumbs";

export const metadata: Metadata = buildPageMetadata({
  title: "Disclaimer",
  description:
    "Global legal information disclaimer: general information only, not legal advice.",
  path: "/disclaimer",
});

export default function DisclaimerPage() {
  const articleLd = articleJsonLd({
    path: "/disclaimer",
    title: "Disclaimer",
    description: DISCLAIMER_SHORT,
    datePublished: "2026-01-01",
    dateModified: "2026-05-01",
  });

  return (
    <>
      <JsonLdScript data={articleLd} />
      <div className="mx-auto max-w-3xl px-4 py-12 md:py-16">
        <Breadcrumbs
          items={[{ href: "/", label: "Home" }, { label: "Disclaimer" }]}
        />
        <h1 className="font-heading mt-6 text-4xl font-bold text-ink">
          Disclaimer
        </h1>
        <p className="mt-6 text-lg leading-relaxed text-ink/80">
          {DISCLAIMER_SHORT}
        </p>
        <h2 className="font-heading mt-10 text-2xl font-semibold text-primary">
          No attorney–client relationship
        </h2>
        <p className="mt-3 leading-relaxed text-ink/80">
          Reading this website does not create an attorney–client relationship.
          No confidential relationship exists unless and until you engage a
          qualified lawyer under their local professional rules.
        </p>
        <h2 className="font-heading mt-10 text-2xl font-semibold text-primary">
          Accuracy and updates
        </h2>
        <p className="mt-3 leading-relaxed text-ink/80">
          Laws differ by jurisdiction and change over time. Pages may omit
          exceptions and localized rules. Verify with official sources or
          counsel before acting.
        </p>
        <h2 className="font-heading mt-10 text-2xl font-semibold text-primary">
          Third-party links
        </h2>
        <p className="mt-3 leading-relaxed text-ink/80">
          Links to official websites are provided for convenience. We do not
          control third-party content.
        </p>
      </div>
    </>
  );
}
