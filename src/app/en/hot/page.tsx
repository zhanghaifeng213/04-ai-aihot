import Link from "next/link";
import { PageShell } from "@/components/sites/aihot-news/site-chrome";
import { getHotTopics } from "@/lib/aihot-data";

export const metadata = {
  title: "Trending · AIHOT",
  description: "Current hot topics from the AIHOT open API.",
};

export default function HotPage() {
  const topics = getHotTopics();
  return (
    <PageShell
      eyebrow="AIHOT · trending"
      title="What is trending"
      description="Ranked hot topics with source counts and the latest report."
    >
      <div className="space-y-4">
        {topics.map((topic) => (
          <article key={topic.id} className="rounded-panel border border-line bg-surface p-5">
            <div className="flex items-center gap-3 text-ui-caption text-ink-4">
              <span className="text-[22px] font-black text-rank-1">{topic.rank}</span>
              {topic.sourceCount ? <span>{topic.sourceCount} sources</span> : null}
              {topic.signalCount ? <span>{topic.signalCount} signals</span> : null}
            </div>
            <h2 className="mt-1 text-ui-heading-plus font-bold leading-snug text-ink">
              {topic.links?.story ? (
                <Link href={topic.links.story.replace("https://aihot.news", "")} className="hover:text-accent">
                  {topic.title}
                </Link>
              ) : (
                topic.title
              )}
            </h2>
            {topic.sourceNames?.length ? (
              <p className="mt-2 text-ui-body-sm text-ink-2">{topic.sourceNames.join(" · ")}</p>
            ) : null}
          </article>
        ))}
      </div>
    </PageShell>
  );
}
