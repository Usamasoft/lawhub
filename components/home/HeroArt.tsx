/** Inline SVG hero — scales cleanly, no external image request. */
export function HeroArt() {
  return (
    <div
      className="relative mx-auto w-full max-w-md select-none lg:max-w-lg xl:max-w-xl"
      aria-hidden
    >
      <div className="absolute -inset-4 rounded-3xl bg-gradient-to-br from-primary/10 via-accent/10 to-transparent blur-2xl" />
      <svg
        viewBox="0 0 400 320"
        className="relative w-full drop-shadow-lg"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <rect
          x="48"
          y="56"
          width="304"
          height="208"
          rx="20"
          className="fill-white stroke-primary/20"
          strokeWidth="2"
        />
        <rect
          x="72"
          y="88"
          width="120"
          height="12"
          rx="4"
          className="fill-primary/80"
        />
        <rect x="72" y="112" width="256" height="8" rx="4" className="fill-ink/20" />
        <rect x="72" y="132" width="220" height="8" rx="4" className="fill-ink/15" />
        <rect x="72" y="152" width="240" height="8" rx="4" className="fill-ink/15" />
        <rect
          x="72"
          y="188"
          width="96"
          height="36"
          rx="10"
          className="fill-accent/90"
        />
        <circle cx="320" cy="96" r="36" className="fill-accent/15 stroke-accent/40" strokeWidth="2" />
        <path
          d="M296 96l16 16 24-28"
          className="stroke-accent stroke-[3]"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <rect x="72" y="232" width="176" height="10" rx="4" className="fill-primary/10" />
      </svg>
    </div>
  );
}
