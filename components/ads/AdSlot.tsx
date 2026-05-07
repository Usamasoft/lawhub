import { AD_IN_CONTENT_SLOT, AD_SIDEBAR_SLOT } from "@/components/ads/ad-config";

type Props = { variant?: "sidebar" | "in-content" };

export function AdSlot({ variant = "in-content" }: Props) {
  const copy =
    variant === "sidebar" ? AD_SIDEBAR_SLOT : AD_IN_CONTENT_SLOT;
  return (
    <aside
      className="my-8 flex min-h-[100px] items-center justify-center rounded-2xl border border-dashed border-border bg-white px-4 py-8 text-center text-xs text-slate-500 shadow-sm"
      data-ad-region={variant}
      aria-label="Advertisement placeholder"
    >
      {copy}
    </aside>
  );
}
