import { PageShell } from "@/components/sites/aihot-news/site-chrome";
import { ItemList } from "@/components/sites/aihot-news/item-list";
import { getAllItems } from "@/lib/aihot-data";

export const metadata = {
  title: "All AI News · AIHOT",
  description: "The latest AI news from the AIHOT English edition.",
};

export default function AllNewsPage() {
  const items = getAllItems();
  return (
    <PageShell
      eyebrow="AIHOT · News"
      title="All AI news"
      description={`${items.length} stories in the current edition. Showing the 100 most recent.`}
    >
      <ItemList items={items.slice(0, 100)} />
    </PageShell>
  );
}
