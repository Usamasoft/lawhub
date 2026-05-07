"use client";

import { ReadingProgress } from "@/components/article/ReadingProgress";
import { StickyTOC, type TocItem } from "@/components/article/StickyTOC";
import { AdSlot } from "@/components/ads/AdSlot";
import { Container } from "@/components/layout/Container";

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
      <Container className="flex flex-col gap-10 py-8 md:py-10 lg:flex-row lg:items-start lg:gap-10 xl:gap-14">
        <aside className="order-1 w-full shrink-0 space-y-6 lg:order-2 lg:w-72 lg:max-w-[18rem] lg:sticky lg:top-24 lg:self-start">
          {tocItems.length ? <StickyTOC items={tocItems} /> : null}
          {sidebarNote}
          <AdSlot variant="sidebar" />
        </aside>
        <div className="order-2 min-w-0 w-full lg:order-1 lg:max-w-4xl">
          {children}
        </div>
      </Container>
    </>
  );
}
