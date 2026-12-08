import { notFound } from "next/navigation";
import { PageShell } from "@/components/sites/aihot-news/site-chrome";
import { getLeaderboardRows } from "@/lib/aihot-data";
import { findSitemapRoute, sourceUrl } from "@/lib/aihot-sitemap";

export function generateStaticParams() {
  return getLeaderboardRows().map((row) => ({ segments: [row.slug] }));
}

export const dynamicParams = true;

type Params = { params: Promise<{ segments: string[] }> };

export async function generateMetadata({ params }: Params) {
  const { segments } = await params;
  const model = segments.join("/");
  const row = getLeaderboardRows().find((item) => item.slug === model);
  return { title: `${row?.name || model} · AIHOT` };
}

export default async function LeaderboardSegmentPage({ params }: Params) {
  const { segments } = await params;
  const model = segments.join("/");
  const path = `/en/leaderboard/${model}`;
  const route = findSitemapRoute(path);
  const row = getLeaderboardRows().find((item) => item.slug === model);
  if (!row && !route) notFound();

  if (!row) {
    return (
      <PageShell
        eyebrow="AIHOT · leaderboard"
        title={model}
        description="This leaderboard page exists in the source archive but its data is not in the snapshot."
      >
        <div className="rounded-panel border border-line bg-surface p-6 text-ui-body text-ink-2">
          <p>Only the overall table, price table, coding category and 86 model rows were captured.</p>
          <a href={sourceUrl(path)} target="_blank" rel="noopener noreferrer" className="mt-4 inline-block text-accent underline">
            View on aihot.news ↗
          </a>
        </div>
      </PageShell>
    );
  }

  return (
    <PageShell
      eyebrow={row.rank > 0 ? `AIHOT · leaderboard · rank ${row.rank}` : "AIHOT · leaderboard · unranked"}
      title={row.name}
      description={`${row.vendor} · AIHOT score ${row.score}`}
    >
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {[
          { label: "Rank", value: String(row.rank) },
          { label: "Vendor", value: row.vendor },
          { label: "AIHOT score", value: row.score },
          { label: "Released", value: row.released },
        ].map((cell) => (
          <div key={cell.label} className="rounded-panel border border-line bg-surface p-5">
            <p className="text-ui-caption uppercase tracking-wide text-ink-4">{cell.label}</p>
            <p className="mt-1 text-ui-heading font-bold text-ink">{cell.value}</p>
          </div>
        ))}
      </div>
      <div className="mt-6 rounded-panel border border-line bg-surface p-5">
        <p className="text-ui-caption uppercase tracking-wide text-ink-4">Official API price / 1M tokens</p>
        <p className="mt-1 text-ui-body-lg text-ink">{row.price}</p>
      </div>
      <p className="mt-6 text-ui-body-sm text-ink-3">
        Detail page reconstructed from the public leaderboard table. Original:{" "}
        <a href={sourceUrl(path)} className="text-accent underline">aihot.news{path}</a>
      </p>
    </PageShell>
  );
}
