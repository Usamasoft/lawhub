import { AD_IN_CONTENT_SLOT, AD_SIDEBAR_SLOT } from "@/components/ads/ad-config";

type Props = { variant?: "sidebar" | "in-content" };

export function AdSlot({ variant = "in-content" }: Props) {
  const copy =
    variant === "sidebar" ? AD_SIDEBAR_SLOT : AD_IN_CONTENT_SLOT;
  return (
    <aside
      className="my-8 min-h-[120px] rounded border border-dashed border-slate-200 bg-surface flex items-center justify-center text-center text-xs text-slate-500 px-4"
      data-ad-region={variant}
      aria-label="Advertisement placeholder"
    >
      {copy}
    </aside>
  );
}
