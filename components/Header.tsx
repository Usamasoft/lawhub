import Link from "next/link";
import { AD_HEADER_SLOT } from "@/components/ads/ad-config";

export function Header() {
  return (
    <header className="border-b border-slate-200 bg-white/90 backdrop-blur supports-[backdrop-filter]:bg-white/80">
      <div className="mx-auto max-w-6xl px-4 py-4 flex flex-col gap-4">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
          <Link href="/" className="font-serif text-xl md:text-2xl text-primary font-semibold leading-tight hover:underline">
            Global Rights &amp; Legal Knowledge Hub
          </Link>
          <nav className="flex flex-wrap gap-x-4 gap-y-2 text-sm font-medium text-ink/90">
            <Link href="/" className="hover:text-primary">
              Home
            </Link>
            <Link href="/blog" className="hover:text-primary">
              Blog
            </Link>
            <Link href="/disclaimer" className="hover:text-primary">
              Disclaimer
            </Link>
            <Link href="/privacy" className="hover:text-primary">
              Privacy
            </Link>
            <Link href="/contact" className="hover:text-primary">
              Contact
            </Link>
          </nav>
        </div>
        <div className="min-h-[50px] flex items-center justify-center rounded border border-dashed border-slate-200 bg-surface text-xs text-slate-500">
          {AD_HEADER_SLOT}
        </div>
      </div>
    </header>
  );
}
