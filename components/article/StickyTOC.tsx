"use client";

export type TocItem = { id: string; label: string };

export function StickyTOC({ items }: { items: TocItem[] }) {
  if (!items.length) return null;
  return (
    <div className="rounded-2xl border border-border bg-white p-5 shadow-card">
      <p className="font-heading text-sm font-semibold text-ink">On this page</p>
      <ul className="mt-4 space-y-2 text-sm">
        {items.map((it) => (
          <li key={it.id}>
            <a
              href={`#${it.id}`}
              className="block rounded-lg px-2 py-1.5 text-ink/75 transition hover:bg-surface hover:text-primary"
            >
              {it.label}
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
}
