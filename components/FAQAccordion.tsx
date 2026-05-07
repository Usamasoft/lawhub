"use client";

import { useState } from "react";

export type Faq = { question: string; answer: string };

export function FAQAccordion({ faqs }: { faqs: Faq[] }) {
  const [open, setOpen] = useState<number | null>(0);
  if (!faqs.length) return null;
  return (
    <div className="divide-y divide-slate-200 rounded-lg border border-slate-200 bg-white">
      {faqs.map((f, i) => {
        const isOpen = open === i;
        return (
          <div key={i}>
            <button
              type="button"
              className="flex w-full items-center justify-between gap-4 px-4 py-3 text-left font-medium text-ink hover:bg-surface"
              aria-expanded={isOpen}
              onClick={() => setOpen(isOpen ? null : i)}
            >
              <span>{f.question}</span>
              <span className="text-primary shrink-0" aria-hidden>
                {isOpen ? "−" : "+"}
              </span>
            </button>
            {isOpen ? (
              <div className="px-4 pb-4 text-sm text-ink/85 leading-relaxed whitespace-pre-wrap">
                {f.answer}
              </div>
            ) : null}
          </div>
        );
      })}
    </div>
  );
}
