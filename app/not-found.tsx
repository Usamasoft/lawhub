import Link from "next/link";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Page Not Found | Global Rights & Legal Knowledge Hub",
  description:
    "The page you are looking for could not be found. Browse country hubs, rights topics, or use the site search from the home page.",
  robots: { index: false, follow: true },
};

export default function NotFound() {
  return (
    <div className="relative flex min-h-[70vh] flex-col items-center justify-center overflow-hidden px-4 py-24 sm:px-6 lg:px-8">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_20%,rgba(30,58,138,0.08),transparent_50%)]" />
      <div className="relative max-w-lg text-center">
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
    </div>
  );
}
