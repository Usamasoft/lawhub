import Link from "next/link";

type Props = {
  href: string;
  flag: string;
  title: string;
  subtitle?: string;
  description: string;
};

export function PremiumCountryCard({
  href,
  flag,
  title,
  subtitle,
  description,
}: Props) {
  return (
    <Link
      href={href}
      className="group flex h-full flex-col rounded-2xl border border-border bg-white p-6 shadow-card transition duration-300 hover:-translate-y-1 hover:border-primary/20 hover:shadow-card-hover"
    >
      <div className="flex items-start justify-between gap-3">
        <span className="text-3xl leading-none" aria-hidden>
          {flag}
        </span>
        <span className="rounded-full bg-primary/10 px-2.5 py-1 text-xs font-semibold text-primary opacity-0 transition group-hover:opacity-100">
          Open
        </span>
      </div>
      <h3 className="font-heading mt-4 text-lg font-semibold text-ink group-hover:text-primary">
        {title}
      </h3>
      {subtitle ? (
        <p className="mt-0.5 text-xs font-medium uppercase tracking-wide text-slate-500">
          {subtitle}
        </p>
      ) : null}
      <p className="mt-3 line-clamp-3 flex-1 text-sm leading-relaxed text-ink/70">
        {description}
      </p>
    </Link>
  );
}
