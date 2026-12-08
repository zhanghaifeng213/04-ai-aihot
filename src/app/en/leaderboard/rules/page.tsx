import { PageShell } from "@/components/sites/aihot-news/site-chrome";

export const metadata = {
  title: "Leaderboard rules · AIHOT",
  description: "Ranking methodology from the AIHOT leaderboard.",
};

export default function RulesPage() {
  return (
    <PageShell eyebrow="AIHOT · leaderboard" title="Ranking rules" description="How the AIHOT score is composed.">
      <div className="space-y-4 rounded-panel border border-line bg-surface p-6 text-ui-body leading-relaxed text-ink-2">
        <p>Only benchmark results measured by independent third parties count; vendor-reported scores are excluded.</p>
        <p>Weights across domains: coding 38%, research 19%, professional work 19%, knowledge 14%, human blind preference 10%.</p>
        <p>The AIHOT score maps different benchmark difficulties onto one scale: 50 is the reference model average, about one standard deviation per 15 points. A gap under 3 points is generally not meaningful.</p>
        <p>Full source text is available in the leaderboard page; this summary is reconstructed from the public markdown.</p>
      </div>
    </PageShell>
  );
}
