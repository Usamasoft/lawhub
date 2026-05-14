import type { Metadata } from "next";
import Link from "next/link";
import { Container } from "@/components/layout/Container";
import { buildOneHundredKeywords } from "@/lib/seo/hundred-keywords";
import { buildSeoLongformMarkdown } from "@/lib/seo/seo-longform-markdown";
import { SeoLongFormSection } from "@/components/seo/SeoLongFormSection";

const NOT_FOUND_KW = buildOneHundredKeywords({
  kind: "not-found",
  title: "404 page not found legal hub",
  slug: "404",
});

export const metadata: Metadata = {
  title: "Page not found",
  robots: { index: false, follow: true },
  keywords: NOT_FOUND_KW,
};

export default function NotFound() {
  const longformMd = buildSeoLongformMarkdown({
    pageTitle: "Page not found — Global Rights & Legal Knowledge Hub",
    slug: "404",
    category: "not-found",
    path: "/404",
  });

  return (
    <div className="relative flex min-h-[70vh] flex-col overflow-hidden px-4 py-16 sm:px-6 lg:px-8">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_20%,rgba(12,39,68,0.1),transparent_50%)]" />
      <Container narrow className="relative">
        <div className="max-w-lg text-center">
          <p className="font-heading text-sm font-bold uppercase tracking-widest text-primary">
            404
          </p>
          <h1 className="font-heading mt-3 text-3xl font-bold text-ink md:text-4xl lg:text-5xl">
            Page not found
          </h1>
          <p className="mt-4 text-base text-ink/70 md:text-lg">
            The page may have moved, or the link might be out of date. Try search
            from the homepage or use the navigation menu.
          </p>
          <div className="mt-10 flex flex-wrap justify-center gap-3">
            <Link
              href="/"
              className="inline-flex min-h-12 items-center justify-center rounded-2xl bg-primary px-6 text-sm font-semibold text-white shadow-lg shadow-primary/25"
            >
              Back to home
            </Link>
            <Link
              href="/#home-search"
              className="inline-flex min-h-12 items-center justify-center rounded-2xl border border-border bg-white px-6 text-sm font-semibold text-ink"
            >
              Search guides
            </Link>
          </div>
        </div>
        <SeoLongFormSection markdown={longformMd} />
      </Container>
    </div>
  );
}
