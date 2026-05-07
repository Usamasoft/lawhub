"use client";

import Link from "next/link";
import { useCallback, useEffect, useState, type ReactNode } from "react";
import {
  navCountries,
  navProcesses,
  navRights,
} from "@/components/nav/nav-data";
import { AD_HEADER_SLOT } from "@/components/ads/ad-config";
import { Container } from "@/components/layout/Container";

function ChevronDown({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      width="16"
      height="16"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      aria-hidden
    >
      <path d="M6 9l6 6 6-6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function MenuIcon() {
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden>
      <path d="M4 6h16M4 12h16M4 18h16" strokeLinecap="round" />
    </svg>
  );
}

function CloseIcon() {
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden>
      <path d="M6 6l12 12M18 6L6 18" strokeLinecap="round" />
    </svg>
  );
}

const navLinkClass =
  "rounded-lg px-2.5 py-2 text-[13px] font-medium text-ink/80 transition-colors hover:bg-primary/5 hover:text-primary xl:px-3 xl:text-sm";

const dropdownPanel =
  "origin-top rounded-2xl border border-border bg-white p-2 shadow-xl ring-1 ring-black/5";

export function MainNav() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [openDropdown, setOpenDropdown] = useState<string | null>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (mobileOpen) document.body.style.overflow = "hidden";
    else document.body.style.overflow = "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  const closeMobile = useCallback(() => setMobileOpen(false), []);

  return (
    <>
      <header
        className={[
          "sticky top-0 z-40 w-full transition-all duration-300 ease-out",
          scrolled
            ? "border-b border-border bg-white/95 shadow-md shadow-slate-200/70 backdrop-blur-md"
            : "border-b border-transparent bg-white/80 backdrop-blur-sm",
        ].join(" ")}
      >
        <Container className="flex items-center gap-3 py-3 md:gap-4 md:py-3.5 lg:gap-6">
          <Link
            href="/"
            onClick={closeMobile}
            className="group min-w-0 max-w-[11rem] shrink-0 sm:max-w-[15rem] lg:max-w-[14rem] xl:max-w-xs"
          >
            <span className="block font-heading text-sm font-semibold leading-snug text-primary transition-colors group-hover:text-primary/90 sm:text-base lg:text-[0.95rem] xl:text-lg">
              Global Rights &amp; Legal Knowledge Hub
            </span>
            <span className="mt-0.5 hidden text-[11px] font-medium leading-tight text-ink/50 xl:block">
              Premium legal information platform
            </span>
          </Link>

          <nav
            className="hidden min-w-0 flex-1 items-center justify-center gap-0.5 lg:flex xl:gap-1"
            aria-label="Primary"
          >
            <Link href="/" className={navLinkClass}>
              Home
            </Link>

            <div className="group relative">
              <button
                type="button"
                className={`${navLinkClass} inline-flex items-center gap-0.5`}
                aria-haspopup="menu"
              >
                Countries <ChevronDown className="size-3.5 shrink-0 opacity-60" />
              </button>
              <div className="absolute left-1/2 top-full z-50 hidden w-56 -translate-x-1/2 pt-2 group-hover:block">
                <div className={dropdownPanel} role="menu">
                  {navCountries.map((item) => (
                    <Link
                      key={item.href}
                      href={item.href}
                      className="block rounded-xl px-3 py-2.5 text-sm font-medium text-ink/85 transition-colors hover:bg-surface hover:text-primary"
                      role="menuitem"
                    >
                      {item.label}
                      {"hint" in item && item.hint ? (
                        <span className="mt-0.5 block text-xs font-normal text-slate-500">
                          {item.hint}
                        </span>
                      ) : null}
                    </Link>
                  ))}
                </div>
              </div>
            </div>

            <div className="group relative">
              <button
                type="button"
                className={`${navLinkClass} inline-flex items-center gap-0.5`}
              >
                Rights <ChevronDown className="size-3.5 shrink-0 opacity-60" />
              </button>
              <div className="absolute left-1/2 top-full z-50 hidden w-56 -translate-x-1/2 pt-2 group-hover:block">
                <div className={dropdownPanel}>
                  {navRights.map((item) => (
                    <Link
                      key={item.href}
                      href={item.href}
                      className="block rounded-xl px-3 py-2.5 text-sm font-medium text-ink/85 transition-colors hover:bg-surface hover:text-primary"
                    >
                      {item.label}
                    </Link>
                  ))}
                </div>
              </div>
            </div>

            <div className="group relative">
              <button
                type="button"
                className={`${navLinkClass} inline-flex items-center gap-0.5`}
              >
                Processes <ChevronDown className="size-3.5 shrink-0 opacity-60" />
              </button>
              <div className="absolute left-1/2 top-full z-50 hidden w-60 -translate-x-1/2 pt-2 group-hover:block">
                <div className={dropdownPanel}>
                  {navProcesses.map((item) => (
                    <Link
                      key={item.href}
                      href={item.href}
                      className="block rounded-xl px-3 py-2.5 text-sm font-medium text-ink/85 transition-colors hover:bg-surface hover:text-primary"
                    >
                      {item.label}
                      {"hint" in item && item.hint ? (
                        <span className="mt-0.5 block text-xs font-normal text-slate-500">
                          {item.hint}
                        </span>
                      ) : null}
                    </Link>
                  ))}
                </div>
              </div>
            </div>

            <Link href="/cases/illustrative-arrest-timeline" className={navLinkClass}>
              Cases
            </Link>
            <Link href="/blog" className={navLinkClass}>
              Blog
            </Link>
            <Link href="/about" className={navLinkClass}>
              About
            </Link>
            <Link href="/contact" className={navLinkClass}>
              Contact
            </Link>
          </nav>

          <div className="ml-auto flex shrink-0 items-center gap-2">
            <div className="hidden items-center gap-2 lg:flex">
              <Link
                href="/#home-search"
                className="inline-flex min-h-10 items-center justify-center rounded-xl border border-border bg-white px-3 text-sm font-semibold text-ink shadow-sm transition hover:border-primary/35 hover:text-primary xl:min-h-11 xl:px-4"
              >
                Search
              </Link>
              <Link
                href="/rights/employee-rights"
                className="inline-flex min-h-10 items-center justify-center rounded-xl bg-primary px-3 text-sm font-semibold text-white shadow-lg shadow-primary/20 transition hover:bg-primary/95 xl:min-h-11 xl:px-4"
              >
                Explore Rights
              </Link>
            </div>

            <button
              type="button"
              className="inline-flex min-h-11 min-w-11 items-center justify-center rounded-xl border border-border bg-white lg:hidden"
              aria-expanded={mobileOpen}
              aria-controls="mobile-menu"
              onClick={() => setMobileOpen((v) => !v)}
            >
              <span className="sr-only">Open menu</span>
              {mobileOpen ? <CloseIcon /> : <MenuIcon />}
            </button>
          </div>
        </Container>

        {mobileOpen ? (
          <div
            id="mobile-menu"
            className="max-h-[min(85vh,700px)] overflow-y-auto border-t border-border bg-white lg:hidden"
          >
            <Container className="flex flex-col gap-4 py-4">
              <Link
                href="/"
                className="rounded-xl px-3 py-3 text-base font-medium text-ink"
                onClick={closeMobile}
              >
                Home
              </Link>

              <MobileAccordion
                title="Countries"
                openKey="c"
                active={openDropdown}
                setActive={setOpenDropdown}
              >
                {navCountries.map((item) => (
                  <Link
                    key={item.href}
                    href={item.href}
                    className="block rounded-lg py-2 pl-3 text-sm text-ink/85"
                    onClick={closeMobile}
                  >
                    {item.label}
                    {"hint" in item && item.hint ? (
                      <span className="block text-xs text-slate-500">{item.hint}</span>
                    ) : null}
                  </Link>
                ))}
              </MobileAccordion>

              <MobileAccordion
                title="Rights"
                openKey="r"
                active={openDropdown}
                setActive={setOpenDropdown}
              >
                {navRights.map((item) => (
                  <Link
                    key={item.href}
                    href={item.href}
                    className="block rounded-lg py-2 pl-3 text-sm"
                    onClick={closeMobile}
                  >
                    {item.label}
                  </Link>
                ))}
              </MobileAccordion>

              <MobileAccordion
                title="Legal Processes"
                openKey="p"
                active={openDropdown}
                setActive={setOpenDropdown}
              >
                {navProcesses.map((item) => (
                  <Link
                    key={item.href}
                    href={item.href}
                    className="block rounded-lg py-2 pl-3 text-sm"
                    onClick={closeMobile}
                  >
                    {item.label}
                    {"hint" in item && item.hint ? (
                      <span className="block text-xs text-slate-500">{item.hint}</span>
                    ) : null}
                  </Link>
                ))}
              </MobileAccordion>

              <Link
                href="/cases/illustrative-arrest-timeline"
                className="rounded-xl px-3 py-3 font-medium"
                onClick={closeMobile}
              >
                Cases
              </Link>
              <Link href="/blog" className="rounded-xl px-3 py-3 font-medium" onClick={closeMobile}>
                Blog
              </Link>
              <Link href="/about" className="rounded-xl px-3 py-3 font-medium" onClick={closeMobile}>
                About
              </Link>
              <Link href="/contact" className="rounded-xl px-3 py-3 font-medium" onClick={closeMobile}>
                Contact
              </Link>

              <div className="flex flex-col gap-2 border-t border-border pt-4">
                <Link
                  href="/#home-search"
                  className="inline-flex min-h-12 items-center justify-center rounded-xl border border-border font-semibold"
                  onClick={closeMobile}
                >
                  Search
                </Link>
                <Link
                  href="/rights/employee-rights"
                  className="inline-flex min-h-12 items-center justify-center rounded-xl bg-primary font-semibold text-white"
                  onClick={closeMobile}
                >
                  Explore Rights
                </Link>
              </div>
            </Container>
          </div>
        ) : null}
      </header>

      <div className="border-b border-border bg-surface/80">
        <Container className="py-2">
          <div className="flex min-h-[52px] items-center justify-center rounded-xl border border-dashed border-border bg-white/70 text-center text-xs text-slate-500">
            {AD_HEADER_SLOT}
          </div>
        </Container>
      </div>
    </>
  );
}

function MobileAccordion({
  title,
  openKey,
  active,
  setActive,
  children,
}: {
  title: string;
  openKey: string;
  active: string | null;
  setActive: (k: string | null) => void;
  children: ReactNode;
}) {
  const open = active === openKey;
  return (
    <div className="rounded-2xl border border-border bg-surface/50">
      <button
        type="button"
        className="flex w-full items-center justify-between px-3 py-3 text-left font-semibold text-ink"
        onClick={() => setActive(open ? null : openKey)}
        aria-expanded={open}
      >
        {title}
        <ChevronDown className={`transition-transform ${open ? "rotate-180" : ""}`} />
      </button>
      {open ? <div className="border-t border-border px-2 pb-3">{children}</div> : null}
    </div>
  );
}
