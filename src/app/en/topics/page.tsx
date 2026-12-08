import Link from "next/link";
import { PageShell } from "@/components/sites/aihot-news/site-chrome";
import { categoryLabels, getAllItems, keywordTopics } from "@/lib/aihot-data";

export const metadata = {
  title: "Topics · AIHOT",
  description: "Browse AI news by category and recurring topic.",
};

export default function TopicsPage() {
  const items = getAllItems();
  return (
    <PageShell
      eyebrow="AIHOT · topics"
      title="Topics"
      description="Categories and keyword topics across the current edition."
    >
      <section>
        <h2 className="mb-3 text-ui-heading font-bold text-ink">Categories</h2>
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {Object.entries(categoryLabels).map(([slug, label]) => {
            const count = items.filter((item) => item.category === slug).length;
            return (
              <Link
                key={slug}
                href={`/en/topics/${slug}`}
                className="rounded-panel border border-line bg-surface p-4 transition-colors hover:border-accent"
              >
                <p className="text-ui-heading font-bold text-ink">{label}</p>
                <p className="mt-1 text-ui-caption text-ink-4">{count} items</p>
              </Link>
            );
          })}
        </div>
      </section>
      <section className="mt-10">
        <h2 className="mb-3 text-ui-heading font-bold text-ink">Keyword topics</h2>
        <div className="flex flex-wrap gap-2">
          {keywordTopics.map((topic) => (
            <Link
              key={topic}
              href={`/en/topics/${topic}`}
              className="rounded-full border border-line bg-surface px-4 py-2 text-ui-body-sm text-ink-2 hover:border-accent hover:text-accent"
            >
              {topic}
            </Link>
          ))}
        </div>
      </section>
    </PageShell>
  );
}
