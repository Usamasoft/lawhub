import Link from "next/link";
import type { RelatedItem } from "@/lib/related";

export function RelatedLinks({
  items,
  heading = "Related pages",
}: {
  items: RelatedItem[];
  heading?: string;
}) {
  if (!items.length) return null;
  return (
    <section
      className="rounded-lg border border-slate-200 bg-white p-5 mt-10"
      aria-labelledby="related-heading"
    >
      <h2
        id="related-heading"
        className="font-serif text-lg text-primary font-semibold"
      >
        {heading}
      </h2>
      <ul className="mt-3 space-y-2 text-sm">
        {items.map((it) => (
          <li key={it.href}>
            <Link href={it.href} className="text-primary hover:underline">
              {it.label}
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}
