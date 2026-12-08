import { notFound } from "next/navigation";
import { PageShell } from "@/components/sites/aihot-news/site-chrome";
import { MarkdownDoc } from "@/components/sites/aihot-news/markdown-doc";
import { getMonthlies, getMonthlyMarkdown } from "@/lib/aihot-data";
import { sitemapExists, sourceUrl } from "@/lib/aihot-sitemap";

export function generateStaticParams() {
  return getMonthlies().map((item) => ({ month: item.month || "" })).filter((x) => x.month);
}

export const dynamicParams = true;

export async function generateMetadata({ params }: { params: Promise<{ month: string }> }) {
  const { month } = await params;
  const item = getMonthlies().find((x) => x.month === month);
  return { title: `${item?.headline || "AI Monthly"} · ${month} · AIHOT` };
}

export default async function MonthlyIssuePage({ params }: { params: Promise<{ month: string }> }) {
  const { month } = await params;
  const item = getMonthlies().find((x) => x.month === month);
  if (!item && !sitemapExists("monthly", month)) notFound();
  const markdown = getMonthlyMarkdown(month);

  if (!item) {
    return (
      <PageShell eyebrow="AIHOT · monthly report" title={`AI Monthly · ${month}`} description="This issue exists in the source archive but is not in the API snapshot.">
        <div className="rounded-panel border border-line bg-surface p-6 text-ui-body text-ink-2">
          <a href={sourceUrl(`/en/monthly/${month}`)} target="_blank" rel="noopener noreferrer" className="text-accent underline">
            View on aihot.news ↗
          </a>
        </div>
      </PageShell>
    );
  }

  return (
    <PageShell
      eyebrow="AIHOT · monthly report"
      title={item.headline || `AI Monthly · ${month}`}
      description={`${item.periodStart || ""} — ${item.periodEnd || ""}`}
    >
      {markdown ? <MarkdownDoc content={markdown} /> : (
        <div className="rounded-panel border border-line bg-surface p-6 text-ui-body text-ink-2">
          The markdown for this issue was not included in the snapshot. Original:{" "}
          <a href={`https://aihot.news/en/monthly/${month}`} className="text-accent underline">aihot.news/en/monthly/{month}</a>
        </div>
      )}
    </PageShell>
  );
}
