import { PageShell } from "@/components/sites/aihot-news/site-chrome";
import { getDailies, getMonthlies, getWeeklies } from "@/lib/aihot-data";

export const metadata = {
  title: "Changelog · AIHOT",
  description: "Recent AIHOT reports.",
};

export default function ChangelogPage() {
  const dailies = getDailies().slice(0, 8);
  const weeklies = getWeeklies().slice(0, 6);
  const monthlies = getMonthlies().slice(0, 6);

  return (
    <PageShell
      eyebrow="AIHOT · changelog"
      title="Recent issues"
      description="Report issues available in the current edition."
    >
      <div className="grid gap-6 md:grid-cols-3">
        {[
          { title: "Daily", rows: dailies.map((x) => ({ label: x.date || "", href: `/en/daily/${x.date}`, text: x.leadTitle })) },
          { title: "Weekly", rows: weeklies.map((x) => ({ label: x.week || "", href: `/en/weekly/${x.week}`, text: x.headline })) },
          { title: "Monthly", rows: monthlies.map((x) => ({ label: x.month || "", href: `/en/monthly/${x.month}`, text: x.headline })) },
        ].map((group) => (
          <section key={group.title} className="rounded-panel border border-line bg-surface p-5">
            <h2 className="mb-3 text-ui-heading font-bold text-ink">{group.title}</h2>
            <ul className="space-y-3 text-ui-body-sm">
              {group.rows.map((row) => (
                <li key={row.href}>
                  <a href={row.href} className="font-semibold text-accent hover:underline">
                    {row.label}
                  </a>
                  <p className="mt-0.5 text-ink-2">{row.text}</p>
                </li>
              ))}
            </ul>
          </section>
        ))}
      </div>
    </PageShell>
  );
}
