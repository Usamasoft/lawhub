import type { Metadata } from "next";
import { buildPageMetadata } from "@/lib/seo/metadata";
import { articleJsonLd, JsonLdScript } from "@/lib/seo/json-ld";

export const metadata: Metadata = buildPageMetadata({
  title: "Privacy Policy",
  description:
    "How Global Rights & Legal Knowledge Hub handles privacy for a static informational website.",
  path: "/privacy",
});

export default function PrivacyPage() {
  const articleLd = articleJsonLd({
    path: "/privacy",
    title: "Privacy Policy",
    description:
      "Privacy information for Global Rights & Legal Knowledge Hub.",
    datePublished: "2026-01-01",
    dateModified: "2026-05-01",
  });

  return (
    <>
      <JsonLdScript data={articleLd} />
      <div className="mx-auto max-w-3xl px-4 py-10 prose prose-slate">
        <h1 className="font-serif text-3xl text-primary font-bold">
          Privacy policy
        </h1>
        <p className="text-ink/85 leading-relaxed mt-4">
          This site is designed as a static informational hub. It may use
          third-party scripts you enable (such as advertising providers) subject
          to their own policies. We describe common patterns below, but you
          should review vendor disclosures for any tools you activate in
          production.
        </p>
        <h2 className="font-serif text-xl text-primary font-semibold mt-8">
          Information you provide
        </h2>
        <p className="text-ink/85 leading-relaxed mt-2">
          If you email us via a contact address published on this site, we may
          retain messages only as needed to respond. Do not send confidential or
          urgent legal facts solely through informal channels.
        </p>
        <h2 className="font-serif text-xl text-primary font-semibold mt-8">
          Analytics and ads
        </h2>
        <p className="text-ink/85 leading-relaxed mt-2">
          If you configure advertising or analytics in your deployment, those
          providers may process device data as described in their policies.
          Disable or replace components you do not want.
        </p>
        <h2 className="font-serif text-xl text-primary font-semibold mt-8">
          Children
        </h2>
        <p className="text-ink/85 leading-relaxed mt-2">
          This site is intended for a general audience and does not knowingly
          collect children’s data as part of its core static content.
        </p>
      </div>
    </>
  );
}
