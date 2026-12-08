import { PageShell } from "./site-chrome";
import { getResetData } from "@/lib/aihot-data";

type ResetEvent = { date?: string; kind?: string; title?: string; status?: string; note?: string };
type ResetActivity = { at?: string; title?: string; detail?: string };

export function ResetPage({
  kind,
  title,
  description,
}: {
  kind: string;
  title: string;
  description: string;
}) {
  const data = getResetData(kind);
  const events = (data?.events as ResetEvent[] | undefined) || [];
  const activities = (data?.activities as ResetActivity[] | undefined) || [];
  const monitor = (data?.monitor as Record<string, unknown> | undefined) || {};

  return (
    <PageShell eyebrow="AIHOT · reset tracker" title={title} description={description}>
      <div className="mb-6 grid gap-3 sm:grid-cols-3">
        <div className="rounded-panel border border-line bg-surface p-5">
          <p className="text-ui-caption uppercase text-ink-4">Today</p>
          <p className="mt-1 text-ui-heading font-bold text-ink">{String(data?.today || "—")}</p>
        </div>
        <div className="rounded-panel border border-line bg-surface p-5">
          <p className="text-ui-caption uppercase text-ink-4">Checked at</p>
          <p className="mt-1 text-ui-body-sm text-ink">{String(data?.checkedAt || "—")}</p>
        </div>
        <div className="rounded-panel border border-line bg-surface p-5">
          <p className="text-ui-caption uppercase text-ink-4">Monitor</p>
          <p className="mt-1 text-ui-heading font-bold text-ink">{String(monitor.status || "—")}</p>
        </div>
      </div>

      <section className="rounded-panel border border-line bg-surface p-5">
        <h2 className="text-ui-heading font-bold text-ink">Upcoming resets</h2>
        <div className="mt-3 divide-y divide-line">
          {events.length ? events.map((event, index) => (
            <div key={index} className="py-3 text-ui-body-sm">
              <p className="font-semibold text-ink">{event.title || event.kind || event.date}</p>
              <p className="mt-0.5 text-ink-2">{event.date || ""} {event.status ? `· ${event.status}` : ""}</p>
              {event.note ? <p className="mt-1 text-ink-3">{event.note}</p> : null}
            </div>
          )) : <p className="py-3 text-ui-body-sm text-ink-2">No events in the snapshot.</p>}
        </div>
      </section>

      <section className="mt-6 rounded-panel border border-line bg-surface p-5">
        <h2 className="text-ui-heading font-bold text-ink">Recent activity</h2>
        <div className="mt-3 divide-y divide-line">
          {activities.length ? activities.map((activity, index) => (
            <div key={index} className="py-3 text-ui-body-sm">
              <p className="font-semibold text-ink">{activity.title}</p>
              <p className="mt-0.5 text-ink-3">{activity.at || ""}</p>
              {activity.detail ? <p className="mt-1 text-ink-2">{activity.detail}</p> : null}
            </div>
          )) : <p className="py-3 text-ui-body-sm text-ink-2">No activity in the snapshot.</p>}
        </div>
      </section>
    </PageShell>
  );
}
