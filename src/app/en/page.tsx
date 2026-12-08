import Link from "next/link";
import { PageShell } from "@/components/sites/aihot-news/site-chrome";
import { ItemList } from "@/components/sites/aihot-news/item-list";
import { getDailies, getHotTopics, getSelectedItems } from "@/lib/aihot-data";

export const metadata = {
  title: "AIHOT · AI news, top picks and daily briefing",
  description: "AI news, top picks and daily briefing from the AIHOT English edition.",
};

export default function HomePage() {
  const items = getSelectedItems().slice(0, 20);
  const topics = getHotTopics().slice(0, 5);
  const daily = getDailies()[0];

  return (
    <PageShell
      eyebrow="AIHOT · Top Picks"
      title="AI news, top picks and daily briefing"
      description="A quick read on the stories, tools and models shaping AI today."
    >
      <div className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_300px]">
        <section>
          <div className="mb-3 flex items-baseline justify-between">
            <h2 className="text-ui-heading-lg font-bold text-ink">Top picks</h2>
            <Link href="/en/all" className="text-ui-caption text-accent hover:underline">
              All news →
            </Link>
          </div>
          <ItemList items={items} />
        </section>
        <aside className="space-y-6">
          <div className="rounded-panel border border-line bg-surface p-5">
            <p className="text-ui-caption font-semibold uppercase tracking-wide text-accent">
              Latest briefing
            </p>
            <h2 className="mt-2 text-ui-heading font-bold leading-snug text-ink">
              {daily?.leadTitle || "AI Daily"}
            </h2>
            <p className="mt-2 text-ui-body-sm text-ink-2">{daily?.leadParagraph}</p>
            <Link
              href={daily?.date ? `/en/daily/${daily.date}` : "/en/daily"}
              className="mt-3 inline-block text-ui-caption font-semibold text-accent hover:underline"
            >
              Read the daily →
            </Link>
          </div>
          <div className="rounded-panel border border-line bg-surface p-5">
            <p className="text-ui-caption font-semibold uppercase tracking-wide text-accent">
              Trending now
            </p>
            <ol className="mt-3 space-y-3">
              {topics.map((topic) => (
                <li key={topic.id} className="text-ui-body-sm leading-snug">
                  <span className="mr-2 font-bold text-rank-1">{topic.rank}</span>
                  <Link href={topic.links?.story?.replace("https://aihot.news", "") || "/en/hot"} className="text-ink hover:text-accent">
                    {topic.title}
                  </Link>
                </li>
              ))}
            </ol>
            <Link href="/en/hot" className="mt-4 inline-block text-ui-caption text-accent hover:underline">
              More trending →
            </Link>
          </div>
        </aside>
      </div>
    </PageShell>
  );
}
