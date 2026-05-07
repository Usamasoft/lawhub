"use client";

import { useState } from "react";

export type Faq = { question: string; answer: string };

export function FAQAccordion({ faqs }: { faqs: Faq[] }) {
  const [open, setOpen] = useState<number | null>(0);
  if (!faqs.length) return null;
  return (
    <div className="divide-y divide-border overflow-hidden rounded-2xl border border-border bg-white shadow-sm">
      {faqs.map((f, i) => {
        const isOpen = open === i;
        return (
          <div key={i}>
            <button
              type="button"
              className="flex w-full min-h-[3.25rem] items-center justify-between gap-4 px-4 py-3 text-left text-base font-semibold text-ink transition hover:bg-surface/80"
              aria-expanded={isOpen}
              onClick={() => setOpen(isOpen ? null : i)}
            >
              <span>{f.question}</span>
              <span
                className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary"
                aria-hidden
              >
                {isOpen ? "−" : "+"}
              </span>
            </button>
            {isOpen ? (
              <div className="border-t border-border/80 bg-surface/40 px-4 pb-4 pt-2 text-sm leading-relaxed text-ink/85 whitespace-pre-wrap">
                {f.answer}
              </div>
            ) : null}
          </div>
        );
      })}
    </div>
  );
}
