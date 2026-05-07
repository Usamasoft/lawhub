import type { Metadata } from "next";
import { buildPageMetadata } from "@/lib/seo/metadata";
import { articleJsonLd, JsonLdScript } from "@/lib/seo/json-ld";

export const metadata: Metadata = buildPageMetadata({
  title: "Contact",
  description:
    "Contact information placeholder for Global Rights & Legal Knowledge Hub.",
  path: "/contact",
});

export default function ContactPage() {
  const articleLd = articleJsonLd({
    path: "/contact",
    title: "Contact",
    description: "Contact the Global Rights & Legal Knowledge Hub maintainer.",
    datePublished: "2026-01-01",
    dateModified: "2026-05-01",
  });

  return (
    <>
      <JsonLdScript data={articleLd} />
      <div className="mx-auto max-w-3xl px-4 py-10">
        <h1 className="font-serif text-3xl text-primary font-bold">Contact</h1>
        <p className="mt-4 text-ink/85 leading-relaxed">
          Replace this section with your public inquiry email or form. Do not
          use informal contact paths for urgent legal emergencies.
        </p>
        <p className="mt-4 text-ink/85 leading-relaxed">
          Email (placeholder):{" "}
          <a
            className="text-primary underline"
            href="mailto:hello@your-domain.com"
          >
            hello@your-domain.com
          </a>
        </p>
      </div>
    </>
  );
}
