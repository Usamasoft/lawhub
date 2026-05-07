import type { ReactNode } from "react";

const basePad = "px-4 sm:px-6 lg:px-8";

type Props = {
  children: ReactNode;
  className?: string;
  /** Reading-width prose pages (blog, legal text) */
  narrow?: boolean;
};

/**
 * Site-wide horizontal container: capped width, centered, consistent padding.
 */
export function Container({ children, className = "", narrow = false }: Props) {
  return (
    <div
      className={[
        "mx-auto w-full",
        narrow ? "max-w-4xl" : "max-w-7xl",
        basePad,
        className,
      ]
        .filter(Boolean)
        .join(" ")}
    >
      {children}
    </div>
  );
}

export { basePad };
