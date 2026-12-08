import Link from "next/link";
import type { ReportIndexItem } from "@/lib/aihot-data";

function sourceHref(item: ReportIndexItem, fallback: string) {
  const href = item.links?.aihot?.replace("https://aihot.news", "");
  return href?.startsWith("/en/") ? href : fallback;
}

export function DailyIndexDoc({
  date,
  item,
}: {
  date: string;
  item: ReportIndexItem;
}) {
  return (
    <article className="mt-6 space-y-6">
      <header className="border-b border-line pb-5">
        <p className="text-ui-caption-lg font-semibold uppercase tracking-[0.08em] text-accent">AI Daily · {date}</p>
        <h2 className="mt-2 text-ui-title-4 font-bold leading-snug text-ink">
          {item.leadTitle || `AI Daily · ${date}`}
        </h2>
        {item.leadParagraph ? (
          <p className="mt-3 text-ui-body-lg leading-[1.8] text-ink-2">{item.leadParagraph}</p>
        ) : null}
      </header>
      <div className="rounded-panel border border-line bg-surface p-5">
        <p className="text-ui-body-sm leading-[1.8] text-ink-2">
          This issue is available in the API index. The full Markdown body is published by the source edition.
        </p>
        <Link href={sourceHref(item, `/en/daily/${date}`)} className="mt-3 inline-block text-ui-caption font-semibold text-accent hover:underline">
          Read the original issue ↗
        </Link>
      </div>
    </article>
  );
}

export function PeriodIndexDoc({
  kind,
  id,
  item,
}: {
  kind: "weekly" | "monthly";
  id: string;
  item: ReportIndexItem;
}) {
  const label = kind === "weekly" ? "AI Weekly" : "AI Monthly";
  return (
    <article className="mt-6 space-y-6">
      <header className="border-b border-line pb-5">
        <p className="text-ui-caption-lg font-semibold uppercase tracking-[0.08em] text-accent">{label} · {id}</p>
        <h2 className="mt-2 text-ui-title-4 font-bold leading-snug text-ink">
          {item.headline || `${label} · ${id}`}
        </h2>
        {item.periodStart || item.periodEnd ? (
          <p className="mt-3 text-ui-body-sm text-ink-3">{item.periodStart || ""} — {item.periodEnd || ""}</p>
        ) : null}
      </header>
      <div className="rounded-panel border border-line bg-surface p-5">
        <p className="text-ui-body-sm leading-[1.8] text-ink-2">
          This issue is available in the API index. The full Markdown body is published by the source edition.
        </p>
        <Link href={sourceHref(item, `/en/${kind}/${id}`)} className="mt-3 inline-block text-ui-caption font-semibold text-accent hover:underline">
          Read the original issue ↗
        </Link>
      </div>
    </article>
  );
}
