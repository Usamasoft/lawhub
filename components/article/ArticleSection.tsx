import { slugifyHeading } from "@/lib/slugify";

export function ArticleSection({
  title,
  id: idProp,
  children,
}: {
  title: string;
  id?: string;
  children: React.ReactNode;
}) {
  const id = idProp ?? slugifyHeading(title);
  return (
    <section id={id} className="mb-12 scroll-mt-32">
      <h2 className="font-heading border-b border-border pb-3 text-xl font-semibold text-primary sm:text-2xl">
        {title}
      </h2>
      <div className="mt-4 text-[1.05rem] leading-[1.7] text-ink/85 whitespace-pre-wrap sm:text-[1.0625rem]">
        {children}
      </div>
    </section>
  );
}
