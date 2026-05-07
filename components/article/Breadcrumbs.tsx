import Link from "next/link";

export type Crumb = { href?: string; label: string };

export function Breadcrumbs({ items }: { items: Crumb[] }) {
  return (
    <nav aria-label="Breadcrumb" className="mb-6 text-sm text-ink/60">
      <ol className="flex flex-wrap items-center gap-x-2 gap-y-1">
        {items.map((c, i) => (
          <li key={`${c.label}-${i}`} className="flex items-center gap-2">
            {i > 0 ? (
              <span className="text-border select-none" aria-hidden>
                /
              </span>
            ) : null}
            {c.href ? (
              <Link
                href={c.href}
                className="font-medium text-primary/90 transition hover:text-primary hover:underline underline-offset-2"
              >
                {c.label}
              </Link>
            ) : (
              <span className="font-semibold text-ink/80">{c.label}</span>
            )}
          </li>
        ))}
      </ol>
    </nav>
  );
}
