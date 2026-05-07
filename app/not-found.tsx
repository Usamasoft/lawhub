import Link from "next/link";

export default function NotFound() {
  return (
    <div className="mx-auto max-w-xl px-4 py-24 text-center">
      <h1 className="font-serif text-3xl text-primary font-semibold">Page not found</h1>
      <p className="mt-4 text-ink/80">
        The page may have moved. Start from the homepage or use the site navigation.
      </p>
      <Link
        href="/"
        className="mt-8 inline-block rounded-md bg-primary px-5 py-2.5 text-white text-sm font-medium hover:opacity-95"
      >
        Go home
      </Link>
    </div>
  );
}
