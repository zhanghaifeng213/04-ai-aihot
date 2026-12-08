import Link from "next/link";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";

const localHref = (href?: string) => {
  if (!href) return href;
  const match = href.match(/^https:\/\/aihot\.news(\/en\/[^?#]*)/);
  if (match) return match[1];
  return href;
};

export function MarkdownDoc({ content }: { content: string }) {
  return (
    <div className="markdown-doc rounded-panel border border-line bg-surface px-5 py-6 text-ui-body leading-relaxed text-prose-ink sm:px-8">
      <ReactMarkdown
        remarkPlugins={[remarkGfm]}
        components={{
          a: ({ href, children, ...props }) => {
            const resolved = localHref(href);
            if (resolved?.startsWith("/en/")) {
              return (
                <Link href={resolved} className="text-accent underline underline-offset-2">
                  {children}
                </Link>
              );
            }
            return (
              <a
                href={resolved}
                target={resolved?.startsWith("http") ? "_blank" : undefined}
                rel={resolved?.startsWith("http") ? "noopener noreferrer" : undefined}
                className="text-accent underline underline-offset-2"
                {...props}
              >
                {children}
              </a>
            );
          },
          h1: ({ children }) => (
            <h1 className="mb-4 text-[30px] font-black leading-tight text-ink">{children}</h1>
          ),
          h2: ({ children }) => (
            <h2 className="mb-3 mt-8 text-ui-title-fluid font-bold text-ink">{children}</h2>
          ),
          h3: ({ children }) => (
            <h3 className="mb-2 mt-6 text-ui-heading font-bold text-ink">{children}</h3>
          ),
          p: ({ children }) => <p className="mb-4">{children}</p>,
          ul: ({ children }) => <ul className="mb-4 list-disc space-y-1 pl-5">{children}</ul>,
          ol: ({ children }) => <ol className="mb-4 list-decimal space-y-1 pl-5">{children}</ol>,
          li: ({ children }) => <li>{children}</li>,
          table: ({ children }) => (
            <div className="mb-5 overflow-x-auto">
              <table className="w-full border-collapse text-ui-caption">{children}</table>
            </div>
          ),
          th: ({ children }) => (
            <th className="border-b border-line-strong px-2 py-2 text-left font-semibold text-ink">
              {children}
            </th>
          ),
          td: ({ children }) => (
            <td className="border-b border-line px-2 py-2 align-top">{children}</td>
          ),
          blockquote: ({ children }) => (
            <blockquote className="mb-4 border-l-2 border-accent pl-4 text-ink-2">
              {children}
            </blockquote>
          ),
          code: ({ children }) => (
            <code className="rounded bg-code-bg px-1 py-0.5 font-mono text-[0.9em]">{children}</code>
          ),
        }}
      >
        {content}
      </ReactMarkdown>
    </div>
  );
}
