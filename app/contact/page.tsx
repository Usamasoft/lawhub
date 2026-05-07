import type { Metadata } from "next";
import { buildPageMetadata } from "@/lib/seo/metadata";
import { articleJsonLd, JsonLdScript } from "@/lib/seo/json-ld";
import { Breadcrumbs } from "@/components/article/Breadcrumbs";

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
      <div className="mx-auto max-w-3xl px-4 py-12 md:py-16">
        <Breadcrumbs
          items={[{ href: "/", label: "Home" }, { label: "Contact" }]}
        />
        <h1 className="font-heading mt-6 text-4xl font-bold text-ink">
          Contact
        </h1>
        <p className="mt-5 text-lg leading-relaxed text-ink/75">
          Replace this section with your public inquiry email or form. Do not
          use informal contact paths for urgent legal emergencies.
        </p>
        <div className="mt-8 rounded-2xl border border-border bg-white p-6 shadow-card">
          <p className="text-sm font-medium text-slate-600">Email (placeholder)</p>
          <a
            className="mt-2 inline-block text-lg font-semibold text-primary underline-offset-4 hover:underline"
            href="mailto:hello@your-domain.com"
          >
            hello@your-domain.com
          </a>
        </div>
      </div>
    </>
  );
}
