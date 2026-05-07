import Link from "next/link";
import {
  navCountries,
  navProcesses,
  navRights,
} from "@/components/nav/nav-data";
import { AD_FOOTER_SLOT } from "@/components/ads/ad-config";
import { Container } from "@/components/layout/Container";

const footerDisclaimer =
  "This website provides informational content only and is not legal advice.";

export function Footer() {
  return (
    <footer className="mt-auto border-t border-border bg-white">
      <Container className="py-12 md:py-14 lg:py-16">
        <div className="mb-10 flex min-h-[72px] items-center justify-center rounded-2xl border border-dashed border-border bg-surface px-4 text-center text-xs text-slate-500 md:mb-12">
          {AD_FOOTER_SLOT}
        </div>

        <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 sm:gap-x-8 lg:grid-cols-4 lg:gap-x-10 lg:gap-y-4 xl:gap-x-12">
          <div className="sm:col-span-2 lg:col-span-1">
            <p className="font-heading text-lg font-semibold text-primary">
              Global Rights &amp; Legal Knowledge Hub
            </p>
            <p className="mt-3 max-w-sm text-sm leading-relaxed text-ink/70">
              A premium, reader-first platform for simplified legal orientation
              across major jurisdictions. Always verify locally; consult counsel
              for your situation.
            </p>
          </div>
          <div>
            <p className="font-heading text-sm font-semibold text-ink">
              Countries
            </p>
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
          <div className="sm:col-span-2 lg:col-span-1">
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
            <p className="font-heading mt-8 text-sm font-semibold text-ink">
              Company
            </p>
            <ul className="mt-3 space-y-2.5 text-sm text-ink/75">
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
        </div>

        <div className="mt-12 flex flex-col gap-6 border-t border-border pt-10 md:flex-row md:items-start md:justify-between lg:mt-14">
          <p className="max-w-xl text-xs leading-relaxed text-slate-500 md:max-w-lg">
            {footerDisclaimer}
          </p>
        </div>

        <p className="mt-8 text-xs text-slate-400">
          © {new Date().getFullYear()} Global Rights &amp; Legal Knowledge Hub.
          Content may be incomplete or outdated; verify with official sources.
        </p>
      </Container>
    </footer>
  );
}
