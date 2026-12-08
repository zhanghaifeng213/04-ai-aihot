import Link from "next/link";
import { PageShell } from "@/components/sites/aihot-news/site-chrome";
import { getMonthlies } from "@/lib/aihot-data";

export const metadata = {
  title: "AI Monthly · AIHOT",
  description: "Monthly report index from the AIHOT open API.",
};

export default function MonthlyPage() {
  const monthlies = getMonthlies();
  const latest = monthlies[0];
  return (
    <PageShell
      eyebrow="AIHOT · monthly"
      title="AI Monthly"
      description="The month's headline and available issues."
    >
      {latest?.headline ? (
        <div className="mb-6 rounded-panel border border-line bg-surface p-6">
          <p className="text-ui-caption text-accent">Latest · {latest.month}</p>
          <h2 className="mt-2 text-ui-title-fluid font-bold text-ink">{latest.headline}</h2>
          <Link href={`/en/monthly/${latest.month}`} className="mt-3 inline-block text-ui-caption font-semibold text-accent hover:underline">
            Read this month →
          </Link>
        </div>
      ) : null}
      <div className="divide-y divide-line rounded-panel border border-line bg-surface">
        {monthlies.map((item) => (
          <div key={item.month} className="flex flex-wrap items-center gap-x-4 gap-y-1 p-4 text-ui-body-sm">
            <Link href={`/en/monthly/${item.month}`} className="font-semibold text-accent hover:underline">
              {item.month}
            </Link>
            <span className="text-ink-2">{item.periodStart} — {item.periodEnd}</span>
            <span className="text-ink-3">{item.headline}</span>
          </div>
        ))}
      </div>
    </PageShell>
  );
}
