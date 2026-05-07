import Link from "next/link";
import { DISCLAIMER_SHORT } from "@/components/Disclaimer";
import { AD_FOOTER_SLOT } from "@/components/ads/ad-config";

export function Footer() {
  return (
    <footer className="mt-auto border-t border-slate-200 bg-white">
      <div className="mx-auto max-w-6xl px-4 py-10 space-y-6">
        <div className="min-h-[60px] rounded border border-dashed border-slate-200 bg-surface flex items-center justify-center text-xs text-slate-500">
          {AD_FOOTER_SLOT}
        </div>
        <div className="grid md:grid-cols-2 gap-8 text-sm text-ink/80">
          <div>
            <p className="font-semibold text-primary mb-2">About this hub</p>
            <p className="leading-relaxed">{DISCLAIMER_SHORT}</p>
          </div>
          <div>
            <p className="font-semibold text-primary mb-2">Explore</p>
            <ul className="space-y-2">
              <li><Link className="hover:text-primary underline-offset-2 hover:underline" href="/">Country guides</Link></li>
              <li><Link className="hover:text-primary underline-offset-2 hover:underline" href="/blog">Legal blog</Link></li>
              <li><Link className="hover:text-primary underline-offset-2 hover:underline" href="/privacy">Privacy Policy</Link></li>
              <li><Link className="hover:text-primary underline-offset-2 hover:underline" href="/disclaimer">Full disclaimer</Link></li>
              <li><Link className="hover:text-primary underline-offset-2 hover:underline" href="/contact">Contact</Link></li>
            </ul>
          </div>
        </div>
        <p className="text-xs text-slate-500">
          © {new Date().getFullYear()} Global Rights &amp; Legal Knowledge Hub. Information may be incomplete or outdated; verify locally.
        </p>
      </div>
    </footer>
  );
}
