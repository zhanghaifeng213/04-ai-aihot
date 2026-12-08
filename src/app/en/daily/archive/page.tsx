import Link from "next/link";
import { PageShell } from "@/components/sites/aihot-news/site-chrome";
import { getDailies } from "@/lib/aihot-data";

export const metadata = {
  title: "Daily archive · AIHOT",
  description: "Daily issues available in the current edition.",
};

export default function DailyArchivePage() {
  const dailies = getDailies();
  return (
    <PageShell
      eyebrow="AIHOT · daily archive"
      title="Past daily issues"
      description={`${dailies.length} issues in the API index.`}
    >
      <div className="divide-y divide-line rounded-panel border border-line bg-surface">
        {dailies.map((daily) => (
          <article key={daily.date} className="p-4 sm:p-5">
            <div className="flex items-center gap-3 text-ui-caption text-ink-4">
              <span className="font-semibold text-accent">{daily.date}</span>
              {daily.generatedAt ? <span>Generated {daily.generatedAt.slice(0, 10)}</span> : null}
            </div>
            <h2 className="mt-1 text-ui-heading leading-snug text-ink">
              <Link href={`/en/daily/${daily.date}`} className="hover:text-accent">
                {daily.leadTitle || `AI Daily · ${daily.date}`}
              </Link>
            </h2>
            {daily.leadParagraph ? (
              <p className="mt-2 text-ui-body-sm text-ink-2">{daily.leadParagraph}</p>
            ) : null}
          </article>
        ))}
      </div>
    </PageShell>
  );
}
