import { Prose } from "@/components/Prose";
import {
  EXTENDED_REFERENCE_HEADING,
  EXTENDED_REFERENCE_ID,
} from "@/lib/seo/seo-longform-markdown";

type Props = {
  markdown: string;
  heading?: string;
};

export function SeoLongFormSection({
  markdown,
  heading = EXTENDED_REFERENCE_HEADING,
}: Props) {
  const id = EXTENDED_REFERENCE_ID;
  const headingId = `${id}-title`;

  return (
    <section
      id={id}
      aria-labelledby={headingId}
      className="scroll-mt-32 mt-16 border-t border-border pt-12"
    >
      <h2
        id={headingId}
        className="font-heading border-b border-border pb-3 text-xl font-semibold text-primary sm:text-2xl"
      >
        {heading}
      </h2>
      <p className="mt-4 text-sm leading-relaxed text-slate-600">
        Supplementary long-read for definitions, methodology, and hub-wide
        orientation. It does not replace counsel or official sources.
      </p>
      <div className="mt-8 rounded-2xl border border-border/80 bg-slate-50/90 p-6 md:p-8">
        <Prose markdown={markdown} className="prose-lg" />
      </div>
    </section>
  );
}
