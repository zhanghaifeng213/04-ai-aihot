import Link from "next/link";
import { PageShell } from "@/components/sites/aihot-news/site-chrome";
import { MarkdownDoc } from "@/components/sites/aihot-news/markdown-doc";
import { getLeaderboardRows, getMarkdown } from "@/lib/aihot-data";

export const metadata = {
  title: "Model leaderboard · AIHOT",
  description: "Model ranking and comparison from the AIHOT leaderboard.",
};

export default function LeaderboardPage() {
  const rows = getLeaderboardRows();
  const markdown = getMarkdown("leaderboard.md") || "";
  return (
    <PageShell
      eyebrow="AIHOT · leaderboard"
      title="Model leaderboard"
      description={`${rows.length} models in the current ranking.`}
    >
      <div className="mb-6 flex flex-wrap gap-2">
        <Link href="/en/leaderboard/prices" className="rounded-full border border-line px-4 py-2 text-ui-body-sm text-ink-2 hover:border-accent">API prices</Link>
        <Link href="/en/leaderboard/rules" className="rounded-full border border-line px-4 py-2 text-ui-body-sm text-ink-2 hover:border-accent">Rules</Link>
        <Link href="/en/leaderboard/category/coding" className="rounded-full border border-line px-4 py-2 text-ui-body-sm text-ink-2 hover:border-accent">Coding</Link>
      </div>
      <MarkdownDoc content={markdown} />
    </PageShell>
  );
}
