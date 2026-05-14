import type { Metadata } from "next";
import { buildPageMetadata } from "@/lib/seo/metadata";
import { articleJsonLd, JsonLdScript } from "@/lib/seo/json-ld";
import { Breadcrumbs } from "@/components/article/Breadcrumbs";
import { Container } from "@/components/layout/Container";

export const metadata: Metadata = buildPageMetadata({
  title: "Contact Us",
  description:
    "Contact the Global Rights & Legal Knowledge Hub for corrections, licensing, or general inquiries about our informational legal content.",
  path: "/contact",
});

export default function ContactPage() {
  const articleLd = articleJsonLd({
    path: "/contact",
    title: "Contact Us",
    description: "Contact the Global Rights & Legal Knowledge Hub team.",
    datePublished: "2026-01-01",
    dateModified: "2026-05-01",
  });

  return (
    <>
      <JsonLdScript data={articleLd} />
      <Container narrow className="py-12 md:py-16 lg:py-20">
        <Breadcrumbs
          items={[{ href: "/", label: "Home" }, { label: "Contact" }]}
        />
        <h1 className="font-heading mt-6 text-3xl font-bold text-ink md:text-4xl lg:text-5xl">
          Contact
        </h1>
        <p className="mt-5 text-base leading-relaxed text-ink/75 md:text-lg">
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
      </Container>
    </>
  );
}
