import Link from "next/link";

type Props = {
  slug: string;
  displayName: string;
  blurb: string;
};

export function CountryCard({ slug, displayName, blurb }: Props) {
  return (
    <Link
      href={`/country/${slug}`}
      className="block rounded-lg border border-slate-200 bg-white p-5 shadow-sm hover:border-primary/40 hover:shadow-md transition-shadow"
    >
      <h2 className="font-serif text-lg text-primary font-semibold">{displayName}</h2>
      <p className="mt-2 text-sm text-ink/80 leading-relaxed line-clamp-3">{blurb}</p>
      <span className="mt-3 inline-block text-sm font-medium text-accent">View legal hub →</span>
    </Link>
  );
}
