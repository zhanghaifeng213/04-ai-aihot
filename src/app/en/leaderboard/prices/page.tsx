import { PageShell } from "@/components/sites/aihot-news/site-chrome";
import { MarkdownDoc } from "@/components/sites/aihot-news/markdown-doc";
import { getMarkdown } from "@/lib/aihot-data";

export const metadata = {
  title: "API prices · AIHOT",
  description: "Model API price comparison from the AIHOT leaderboard.",
};

export default function PricesPage() {
  return (
    <PageShell eyebrow="AIHOT · leaderboard" title="API prices" description="API price comparison across tracked models.">
      <MarkdownDoc content={getMarkdown("leaderboard-prices.md") || "# API prices"} />
    </PageShell>
  );
}
