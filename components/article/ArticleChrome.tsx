"use client";

import { ReadingProgress } from "@/components/article/ReadingProgress";
import { StickyTOC, type TocItem } from "@/components/article/StickyTOC";
import { AdSlot } from "@/components/ads/AdSlot";

export function ArticleChrome({
  tocItems,
  sidebarNote,
  children,
}: {
  tocItems: TocItem[];
  sidebarNote?: React.ReactNode;
  children: React.ReactNode;
}) {
  return (
    <>
      <ReadingProgress />
      <div className="mx-auto flex max-w-7xl flex-col gap-10 px-4 py-8 md:py-10 lg:flex-row lg:gap-12">
        <aside className="order-1 w-full shrink-0 space-y-6 lg:order-2 lg:w-72 lg:sticky lg:top-28 lg:self-start">
          {tocItems.length ? <StickyTOC items={tocItems} /> : null}
          {sidebarNote}
          <AdSlot variant="sidebar" />
        </aside>
        <div className="order-2 min-w-0 flex-1 lg:order-1 lg:max-w-3xl">
          {children}
        </div>
      </div>
    </>
  );
}
