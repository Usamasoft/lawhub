import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";

type Props = { markdown: string; className?: string };

export function Prose({ markdown, className = "" }: Props) {
  return (
    <div
      className={`prose prose-slate max-w-none prose-headings:font-serif prose-a:text-primary prose-strong:text-ink ${className}`}
    >
      <ReactMarkdown remarkPlugins={[remarkGfm]}>{markdown}</ReactMarkdown>
    </div>
  );
}
