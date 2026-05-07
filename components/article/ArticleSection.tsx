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
    <section id={id} className="mb-10 scroll-mt-32 md:mb-12">
      <h2 className="font-heading border-b border-border pb-3 text-xl font-semibold text-primary sm:text-2xl md:text-[1.65rem] md:leading-snug">
        {title}
      </h2>
      <div className="mt-4 text-base leading-[1.7] text-ink/85 whitespace-pre-wrap md:text-lg md:leading-[1.75]">
        {children}
      </div>
    </section>
  );
}
