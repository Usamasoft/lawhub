import Link from "next/link";
import {
  navCountries,
  navProcesses,
  navRights,
} from "@/components/nav/nav-data";
import { AD_FOOTER_SLOT } from "@/components/ads/ad-config";

const footerDisclaimer =
  "This website provides informational content only and is not legal advice.";

export function Footer() {
  return (
    <footer className="mt-auto border-t border-border bg-white">
      <div className="mx-auto max-w-7xl px-4 py-14">
        <div className="mb-10 flex min-h-[72px] items-center justify-center rounded-2xl border border-dashed border-border bg-surface px-4 text-center text-xs text-slate-500">
          {AD_FOOTER_SLOT}
        </div>

        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-5">
          <div className="lg:col-span-2">
            <p className="font-heading text-lg font-semibold text-primary">
              Global Rights &amp; Legal Knowledge Hub
            </p>
            <p className="mt-3 max-w-md text-sm leading-relaxed text-ink/70">
              A premium, reader-first platform for simplified legal orientation
              across major jurisdictions. Always verify locally; consult counsel
              for your situation.
            </p>
          </div>
          <div>
            <p className="font-heading text-sm font-semibold text-ink">Countries</p>
            <ul className="mt-4 space-y-2.5 text-sm text-ink/75">
              {navCountries.map((c) => (
                <li key={c.href}>
                  <Link
                    href={c.href}
                    className="transition hover:text-primary hover:underline underline-offset-2"
                  >
                    {c.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <p className="font-heading text-sm font-semibold text-ink">Rights</p>
            <ul className="mt-4 space-y-2.5 text-sm text-ink/75">
              {navRights.map((c) => (
                <li key={c.href}>
                  <Link
                    href={c.href}
                    className="transition hover:text-primary hover:underline underline-offset-2"
                  >
                    {c.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <p className="font-heading text-sm font-semibold text-ink">
              Legal guides
            </p>
            <ul className="mt-4 space-y-2.5 text-sm text-ink/75">
              {navProcesses.map((c) => (
                <li key={c.href}>
                  <Link
                    href={c.href}
                    className="transition hover:text-primary hover:underline underline-offset-2"
                  >
                    {c.label}
                  </Link>
                </li>
              ))}
              <li>
                <Link
                  href="/cases/illustrative-arrest-timeline"
                  className="transition hover:text-primary hover:underline underline-offset-2"
                >
                  Case explainers
                </Link>
              </li>
              <li>
                <Link
                  href="/blog"
                  className="transition hover:text-primary hover:underline underline-offset-2"
                >
                  Blog
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-6 border-t border-border pt-10 md:flex-row md:items-start md:justify-between">
          <div>
            <p className="font-heading text-sm font-semibold text-ink">Company</p>
            <ul className="mt-3 flex flex-wrap gap-x-6 gap-y-2 text-sm text-ink/75">
              <li>
                <Link
                  href="/about"
                  className="hover:text-primary hover:underline underline-offset-2"
                >
                  About
                </Link>
              </li>
              <li>
                <Link
                  href="/contact"
                  className="hover:text-primary hover:underline underline-offset-2"
                >
                  Contact
                </Link>
              </li>
              <li>
                <Link
                  href="/privacy"
                  className="hover:text-primary hover:underline underline-offset-2"
                >
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link
                  href="/disclaimer"
                  className="hover:text-primary hover:underline underline-offset-2"
                >
                  Disclaimer
                </Link>
              </li>
            </ul>
          </div>
          <p className="max-w-lg text-xs leading-relaxed text-slate-500 md:text-right">
            {footerDisclaimer}
          </p>
        </div>

        <p className="mt-8 text-xs text-slate-400">
          © {new Date().getFullYear()} Global Rights &amp; Legal Knowledge Hub.
          Content may be incomplete or outdated; verify with official sources.
        </p>
      </div>
    </footer>
  );
}
