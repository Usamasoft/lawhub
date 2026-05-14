"use client";

import Link from "next/link";
import { useMemo, useState, useRef, useEffect } from "react";
import Fuse from "fuse.js";

export type SearchDoc = {
  title: string;
  description: string;
  href: string;
  category: string;
  text: string;
};

type Props = {
  docs: SearchDoc[];
  variant?: "default" | "hero";
};

function escapeRegExp(s: string) {
  return s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

function Highlight({
  text,
  query,
}: {
  text: string;
  query: string;
}) {
  const q = query.trim();
  if (!q) return <>{text}</>;
  const parts = text.split(new RegExp(`(${escapeRegExp(q)})`, "gi"));
  return (
    <>
      {parts.map((part, i) =>
        part.toLowerCase() === q.toLowerCase() ? (
          <mark
            key={i}
            className="rounded bg-accent/25 px-0.5 font-medium text-ink"
          >
            {part}
          </mark>
        ) : (
          <span key={i}>{part}</span>
        ),
      )}
    </>
  );
}

export function SiteSearch({ docs, variant = "default" }: Props) {
  const [q, setQ] = useState("");
  const [open, setOpen] = useState(false);
  const wrapRef = useRef<HTMLDivElement>(null);

  const fuse = useMemo(
    () =>
      new Fuse(docs, {
        keys: ["title", "description", "text", "category"],
        threshold: 0.38,
        ignoreLocation: true,
      }),
    [docs],
  );

  const results = useMemo(() => {
    const t = q.trim();
    if (!t) return docs.slice(0, 8);
    return fuse.search(t).slice(0, 10).map((r) => r.item);
  }, [docs, fuse, q]);

  useEffect(() => {
    if (typeof window === "undefined") return;
    const fromUrl = new URLSearchParams(window.location.search).get("q");
    if (fromUrl) {
      setQ(fromUrl);
      setOpen(true);
    }
  }, []);

  useEffect(() => {
    const handler = (e: MouseEvent) => {
      if (wrapRef.current && !wrapRef.current.contains(e.target as Node)) {
        setOpen(false);
      }
    };
    document.addEventListener("click", handler);
    return () => document.removeEventListener("click", handler);
  }, []);

  const hero = variant === "hero";

  if (!docs.length) {
    return (
      <div
        className={`rounded-2xl border border-dashed border-border bg-white/80 p-6 text-center text-sm text-slate-500 ${hero ? "shadow-card" : ""}`}
      >
        Search index is unavailable. Run{" "}
        <code className="rounded bg-surface px-1">npm run build</code> locally to
        generate it.
      </div>
    );
  }

  return (
    <div ref={wrapRef} className={`relative ${hero ? "w-full max-w-xl" : ""}`}>
      <label
        htmlFor="site-search"
        className={`block font-medium text-ink ${hero ? "sr-only" : "mb-2 text-sm"}`}
      >
        Search guides and articles
      </label>
      <input
        id="site-search"
        type="search"
        value={q}
        onChange={(e) => {
          setQ(e.target.value);
          setOpen(true);
        }}
        onFocus={() => setOpen(true)}
        placeholder="Search rights, countries, court process…"
        autoComplete="off"
        className={
          hero
            ? "min-h-14 w-full rounded-2xl border border-border bg-white px-5 py-3.5 text-base shadow-card outline-none ring-primary/0 transition focus:border-primary/40 focus:ring-4 focus:ring-primary/15"
            : "w-full min-h-11 rounded-xl border border-border bg-white px-4 py-2.5 text-sm outline-none ring-primary/0 transition focus:border-primary/40 focus:ring-2 focus:ring-primary/15"
        }
      />
      {open ? (
        <div
          className="absolute left-0 right-0 top-full z-50 mt-2 max-h-[min(70vh,380px)] overflow-y-auto rounded-2xl border border-border bg-white py-2 shadow-card-hover ring-1 ring-black/5"
          role="region"
          aria-label="Search suggestions"
        >
          {results.length === 0 ? (
            <p className="px-4 py-6 text-center text-sm text-slate-500">
              No matches. Try different words.
            </p>
          ) : (
            <ul className="divide-y divide-border/80">
              {results.map((r) => (
                <li key={r.href}>
                  <Link
                    href={r.href}
                    className="block px-4 py-3 transition hover:bg-surface"
                    onClick={() => setOpen(false)}
                  >
                    <span className="font-semibold text-primary">
                      <Highlight text={r.title} query={q} />
                    </span>
                    <p className="mt-0.5 line-clamp-2 text-sm text-ink/65">
                      <Highlight text={r.description} query={q} />
                    </p>
                    <span className="mt-1.5 inline-block rounded-full bg-surface px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wide text-slate-500">
                      {r.category}
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          )}
        </div>
      ) : null}
    </div>
  );
}
