"use client";

import { useMemo, useState } from "react";
import Fuse from "fuse.js";
import Link from "next/link";

export type SearchDoc = {
  title: string;
  description: string;
  href: string;
  category: string;
  text: string;
};

type Props = { docs: SearchDoc[] };

export function SiteSearch({ docs }: Props) {
  const [q, setQ] = useState("");
  const fuse = useMemo(
    () =>
      new Fuse(docs, {
        keys: ["title", "description", "text", "category"],
        threshold: 0.35,
        ignoreLocation: true,
      }),
    [docs],
  );
  const results = useMemo(() => {
    const t = q.trim();
    if (!t) return docs.slice(0, 10);
    return fuse.search(t).slice(0, 12).map((r) => r.item);
  }, [docs, fuse, q]);

  return (
    <div className="rounded-lg border border-slate-200 bg-white p-4 shadow-sm">
      <label htmlFor="site-search" className="block text-sm font-medium text-ink mb-2">
        Search articles (on this device)
      </label>
      <input
        id="site-search"
        type="search"
        value={q}
        onChange={(e) => setQ(e.target.value)}
        placeholder="Try: tenant rights, arrest procedure, court system…"
        className="w-full rounded-md border border-slate-300 px-3 py-2 text-sm focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20"
        autoComplete="off"
      />
      <ul className="mt-3 divide-y divide-slate-100 max-h-72 overflow-y-auto">
        {results.map((r) => (
          <li key={r.href} className="py-2">
            <Link href={r.href} className="text-primary font-medium hover:underline">
              {r.title}
            </Link>
            <p className="text-xs text-slate-500 mt-0.5 line-clamp-2">{r.description}</p>
          </li>
        ))}
      </ul>
    </div>
  );
}
