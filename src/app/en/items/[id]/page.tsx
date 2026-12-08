import { notFound } from "next/navigation";
import { PageShell } from "@/components/sites/aihot-news/site-chrome";
import { categoryLabels, getAllItems } from "@/lib/aihot-data";
import { sitemapExists, sourceUrl } from "@/lib/aihot-sitemap";

export async function generateMetadata({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const item = getAllItems().find((entry) => entry.id === id);
  return { title: `${item?.title || "Item"} · AIHOT` };
}

export default async function ItemPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const item = getAllItems().find((entry) => entry.id === id);
  if (!item && !sitemapExists("item", id)) notFound();

  if (!item) {
    return (
      <PageShell eyebrow="AIHOT · item" title="Item in the source archive" description="This page exists on the source site but its body is not available through the open API.">
        <div className="rounded-panel border border-line bg-surface p-6 text-ui-body leading-relaxed text-ink-2">
          <p className="font-mono text-ui-caption text-ink-4">{id}</p>
          <p className="mt-3">The source site does not expose a single-item API, and programmatic page reads are blocked. Open the original page below.</p>
          <a href={sourceUrl(`/en/items/${id}`)} target="_blank" rel="noopener noreferrer" className="mt-4 inline-block text-ui-caption font-semibold text-accent hover:underline">
            View on aihot.news ↗
          </a>
        </div>
      </PageShell>
    );
  }

  return (
    <PageShell
      eyebrow={item.category ? categoryLabels[item.category] || item.category : "AIHOT · item"}
      title={item.title}
      description={item.summary}
    >
      <div className="rounded-panel border border-line bg-surface p-6 text-ui-body leading-relaxed text-ink-2">
        {item.originalTitle ? (
          <p className="mb-4 text-ui-body-sm italic text-ink-3">{item.originalTitle}</p>
        ) : null}
        {item.reason ? (
          <div className="mb-4 border-l-2 border-accent pl-4">
            <p className="text-ui-caption font-semibold uppercase text-accent">Why it matters</p>
            <p className="mt-1">{item.reason}</p>
          </div>
        ) : null}
        <dl className="grid gap-3 border-t border-line pt-4 text-ui-body-sm sm:grid-cols-2">
          {item.source?.name ? (
            <div><dt className="text-ink-4">Source</dt><dd className="text-ink">{item.source.name}</dd></div>
          ) : null}
          {item.publishedAt ? (
            <div><dt className="text-ink-4">Published</dt><dd className="text-ink">{item.publishedAt}</dd></div>
          ) : null}
          {item.score !== undefined ? (
            <div><dt className="text-ink-4">Score</dt><dd className="text-ink">{item.score}</dd></div>
          ) : null}
        </dl>
        <div className="mt-5 flex flex-wrap gap-3">
          {item.links?.aihot ? (
            <a href={item.links.aihot} target="_blank" rel="noopener noreferrer" className="text-ui-caption font-semibold text-accent hover:underline">Original AIHOT page ↗</a>
          ) : null}
          {item.links?.original ? (
            <a href={item.links.original} target="_blank" rel="noopener noreferrer" className="text-ui-caption font-semibold text-accent hover:underline">Source article ↗</a>
          ) : null}
        </div>
      </div>
    </PageShell>
  );
}
