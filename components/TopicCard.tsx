import Link from "next/link";

type Props = { title: string; href: string; hint?: string };

export function TopicCard({ title, href, hint }: Props) {
  return (
    <Link
      href={href}
      className="rounded-lg border border-slate-200 bg-white p-4 hover:border-primary/40 transition-colors"
    >
      <h3 className="font-medium text-primary">{title}</h3>
      {hint ? <p className="mt-1 text-sm text-ink/75">{hint}</p> : null}
    </Link>
  );
}
