import { PageShell } from "@/components/sites/aihot-news/site-chrome";

export const metadata = {
  title: "About · AIHOT",
  description: "About section reconstructed from the public agent documentation.",
};

export default function AboutPage() {
  return (
    <PageShell
      eyebrow="AIHOT · about"
      title="About AIHOT"
      description="A local, standalone rebuild of the AIHOT English site."
    >
      <div className="space-y-4 rounded-panel border border-line bg-surface p-6 text-ui-body leading-relaxed text-ink-2">
        <p>
          AIHOT is an AI news site with editor-selected stories, all public activity, hot topics,
          daily/weekly/monthly reports and model reset monitors. This project rebuilds its English
          routes from the public open API.
        </p>
        <p>
          The source site does not allow programs to bulk-read its web pages; data here comes from
          the anonymous read-only API and RSS endpoints instead. The original interface remains at{" "}
          <a href="https://aihot.news/en" className="text-accent underline">
            aihot.news/en
          </a>
          .
        </p>
        <p>
          This copy is for personal, non-commercial and internal use. External commercial use,
          public mirroring or redistribution requires written authorization from AIHOT.
        </p>
      </div>
    </PageShell>
  );
}
