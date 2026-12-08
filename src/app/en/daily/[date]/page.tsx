import { notFound } from "next/navigation";
import { PageShell } from "@/components/sites/aihot-news/site-chrome";
import { MarkdownDoc } from "@/components/sites/aihot-news/markdown-doc";
import { DailyIndexDoc } from "@/components/sites/aihot-news/report-index-doc";
import { getDailies, getDailyMarkdown } from "@/lib/aihot-data";
import { sitemapExists, sourceUrl } from "@/lib/aihot-sitemap";

export function generateStaticParams() {
  return getDailies().map((daily) => ({ date: daily.date || "" })).filter((x) => x.date);
}

export const dynamicParams = true;

export async function generateMetadata({ params }: { params: Promise<{ date: string }> }) {
  const { date } = await params;
  const daily = getDailies().find((item) => item.date === date);
  return { title: `${daily?.leadTitle || "AI Daily"} · ${date} · AIHOT` };
}

export default async function DailyIssuePage({ params }: { params: Promise<{ date: string }> }) {
  const { date } = await params;
  const daily = getDailies().find((item) => item.date === date);
  if (!daily && !sitemapExists("daily", date)) notFound();
  const markdown = getDailyMarkdown(date);

  if (!daily) {
    return (
      <PageShell eyebrow="AIHOT · daily briefing" title={`AI Daily · ${date}`} description="This issue exists in the source archive but is not in the API snapshot.">
        <div className="rounded-panel border border-line bg-surface p-6 text-ui-body text-ink-2">
          <p>The daily index exposes the 30 most recent issues. Older issues can be fetched one by one from the API in later batches.</p>
          <a href={sourceUrl(`/en/daily/${date}`)} target="_blank" rel="noopener noreferrer" className="mt-4 inline-block text-ui-caption font-semibold text-accent hover:underline">
            View on aihot.news ↗
          </a>
        </div>
      </PageShell>
    );
  }

  return (
    <PageShell
      eyebrow="AIHOT · daily briefing"
      title={daily.leadTitle || `AI Daily · ${date}`}
      description={daily.leadParagraph}
    >
      {markdown ? <MarkdownDoc content={markdown} /> : <DailyIndexDoc date={date} item={daily} />}
    </PageShell>
  );
}
