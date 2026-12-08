import { notFound } from "next/navigation";
import { PageShell } from "@/components/sites/aihot-news/site-chrome";
import { MarkdownDoc } from "@/components/sites/aihot-news/markdown-doc";
import { PeriodIndexDoc } from "@/components/sites/aihot-news/report-index-doc";
import { getWeeklyMarkdown, getWeeklies } from "@/lib/aihot-data";
import { sitemapExists, sourceUrl } from "@/lib/aihot-sitemap";

export function generateStaticParams() {
  return getWeeklies().map((item) => ({ week: item.week || "" })).filter((x) => x.week);
}

export const dynamicParams = true;

export async function generateMetadata({ params }: { params: Promise<{ week: string }> }) {
  const { week } = await params;
  const item = getWeeklies().find((x) => x.week === week);
  return { title: `${item?.headline || "AI Weekly"} · ${week} · AIHOT` };
}

export default async function WeeklyIssuePage({ params }: { params: Promise<{ week: string }> }) {
  const { week } = await params;
  const item = getWeeklies().find((x) => x.week === week);
  if (!item && !sitemapExists("weekly", week)) notFound();
  const markdown = getWeeklyMarkdown(week);

  if (!item) {
    return (
      <PageShell eyebrow="AIHOT · weekly report" title={`AI Weekly · ${week}`} description="This issue exists in the source archive but is not in the API snapshot.">
        <div className="rounded-panel border border-line bg-surface p-6 text-ui-body text-ink-2">
          <a href={sourceUrl(`/en/weekly/${week}`)} target="_blank" rel="noopener noreferrer" className="text-accent underline">
            View on aihot.news ↗
          </a>
        </div>
      </PageShell>
    );
  }

  return (
    <PageShell
      eyebrow="AIHOT · weekly report"
      title={item.headline || `AI Weekly · ${week}`}
      description={`${item.periodStart || ""} — ${item.periodEnd || ""}`}
    >
      {markdown ? <MarkdownDoc content={markdown} /> : (
        <div className="rounded-panel border border-line bg-surface p-6 text-ui-body text-ink-2">
          The markdown for this issue was not included in the snapshot. Original:{" "}
          <a href={`https://aihot.news/en/weekly/${week}`} className="text-accent underline">aihot.news/en/weekly/{week}</a>
        </div>
      )}
    </PageShell>
  );
}
