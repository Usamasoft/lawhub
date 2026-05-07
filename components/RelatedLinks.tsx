import Link from "next/link";
import type { RelatedItem } from "@/lib/related";

export function RelatedLinks({
  items,
  heading = "Related articles & guides",
}: {
  items: RelatedItem[];
  heading?: string;
}) {
  if (!items.length) return null;
  return (
    <section
      className="mt-14 border-t border-border pt-12"
      aria-labelledby="related-heading"
    >
      <h2
        id="related-heading"
        className="font-heading text-xl font-semibold text-primary sm:text-2xl"
      >
        {heading}
      </h2>
      <ul className="mt-6 grid gap-4 sm:grid-cols-2">
        {items.map((it) => (
          <li key={it.href}>
            <Link
              href={it.href}
              className="group flex min-h-[4.5rem] flex-col justify-center rounded-2xl border border-border bg-white p-5 shadow-card transition duration-200 hover:-translate-y-0.5 hover:border-primary/25 hover:shadow-card-hover"
            >
              <span className="font-semibold text-primary transition group-hover:underline group-hover:underline-offset-2">
                {it.label}
              </span>
              <span className="mt-1 text-xs font-medium uppercase tracking-wide text-slate-400">
                Continue reading
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}
