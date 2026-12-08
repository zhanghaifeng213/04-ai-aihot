import Link from "next/link";
import { categoryLabels, type AihotItem } from "@/lib/aihot-data";

const formatTime = (value?: string) => {
  if (!value) return "";
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return value;
  return new Intl.DateTimeFormat("en-US", {
    month: "short",
    day: "numeric",
    hour: "2-digit",
    minute: "2-digit",
    timeZone: "Asia/Shanghai",
  }).format(date);
};

export function ItemList({
  items,
  showReason = false,
}: {
  items: AihotItem[];
  showReason?: boolean;
}) {
  if (!items.length) {
    return <p className="rounded-panel border border-line bg-surface p-6 text-ui-body text-ink-2">No items in this snapshot.</p>;
  }

  return (
    <div className="divide-y divide-line">
      {items.map((item, index) => (
        <article key={item.id} className="py-5">
          <div className="mb-2 flex flex-wrap items-center gap-2 text-ui-caption text-ink-4">
            <span className="font-semibold text-accent">{String(index + 1).padStart(2, "0")}</span>
            {item.category ? (
              <span className="rounded-full bg-accent-softer px-2 py-0.5 text-accent-ink">
                {categoryLabels[item.category] || item.category}
              </span>
            ) : null}
            {item.source?.name ? <span>{item.source.name}</span> : null}
            {item.publishedAt ? <span>{formatTime(item.publishedAt)}</span> : null}
          </div>
          <h2 className="text-ui-heading-plus font-bold leading-snug text-ink">
            <Link href={`/en/items/${item.id}`} className="hover:text-accent">
              {item.title}
            </Link>
          </h2>
          {item.summary ? (
            <p className="mt-2 text-ui-body-sm leading-relaxed text-ink-2">{item.summary}</p>
          ) : null}
          {showReason && item.reason ? (
            <p className="mt-2 border-l-2 border-accent pl-3 text-ui-body-sm italic text-ink-3">
              {item.reason}
            </p>
          ) : null}
          {item.links?.original ? (
            <a
              href={item.links.original}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-2 inline-block text-ui-caption text-accent hover:underline"
            >
              Original source ↗
            </a>
          ) : null}
        </article>
      ))}
    </div>
  );
}
