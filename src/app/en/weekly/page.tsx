import Link from "next/link";
import { PageShell } from "@/components/sites/aihot-news/site-chrome";
import { getWeeklies } from "@/lib/aihot-data";

export const metadata = {
  title: "AI Weekly · AIHOT",
  description: "Weekly report index from the AIHOT open API.",
};

export default function WeeklyPage() {
  const weeklies = getWeeklies();
  const latest = weeklies[0];
  return (
    <PageShell
      eyebrow="AIHOT · weekly"
      title="AI Weekly"
      description="The week's headline and available issues."
    >
      {latest?.headline ? (
        <div className="mb-6 rounded-panel border border-line bg-surface p-6">
          <p className="text-ui-caption text-accent">Latest · {latest.week}</p>
          <h2 className="mt-2 text-ui-title-fluid font-bold text-ink">{latest.headline}</h2>
          <Link href={`/en/weekly/${latest.week}`} className="mt-3 inline-block text-ui-caption font-semibold text-accent hover:underline">
            Read this week →
          </Link>
        </div>
      ) : null}
      <div className="divide-y divide-line rounded-panel border border-line bg-surface">
        {weeklies.map((item) => (
          <div key={item.week} className="flex flex-wrap items-center gap-x-4 gap-y-1 p-4 text-ui-body-sm">
            <Link href={`/en/weekly/${item.week}`} className="font-semibold text-accent hover:underline">
              {item.week}
            </Link>
            <span className="text-ink-2">{item.periodStart} — {item.periodEnd}</span>
            <span className="text-ink-3">{item.headline}</span>
          </div>
        ))}
      </div>
    </PageShell>
  );
}
