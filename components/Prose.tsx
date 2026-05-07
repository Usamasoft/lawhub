import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";

type Props = { markdown: string; className?: string };

export function Prose({ markdown, className = "" }: Props) {
  return (
    <div
      className={`prose prose-slate max-w-none prose-headings:font-heading prose-h2:text-primary prose-h3:text-ink prose-a:text-primary prose-a:no-underline hover:prose-a:underline prose-strong:text-ink prose-li:leading-relaxed ${className}`}
    >
      <ReactMarkdown remarkPlugins={[remarkGfm]}>{markdown}</ReactMarkdown>
    </div>
  );
}
