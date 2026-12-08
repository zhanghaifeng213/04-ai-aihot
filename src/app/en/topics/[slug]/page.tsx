import { notFound } from "next/navigation";
import { PageShell } from "@/components/sites/aihot-news/site-chrome";
import { ItemList } from "@/components/sites/aihot-news/item-list";
import { categoryLabels, getAllItems, keywordTopics } from "@/lib/aihot-data";
import { getSitemapSlugs } from "@/lib/aihot-sitemap";

const slugs = [...new Set([...Object.keys(categoryLabels), ...keywordTopics, ...getSitemapSlugs("topic")])];

export function generateStaticParams() {
  return slugs.map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  return { title: `${categoryLabels[slug] || slug} · Topics · AIHOT` };
}

export default async function TopicPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  if (!slugs.includes(slug)) notFound();
  const keyword = slug.toLowerCase();
  const items = getAllItems().filter((item) => {
    if (item.category === slug) return true;
    const haystack = `${item.title} ${item.summary || ""} ${item.originalTitle || ""}`.toLowerCase();
    return haystack.includes(keyword);
  });

  return (
    <PageShell
      eyebrow="AIHOT · topic"
      title={categoryLabels[slug] || slug}
      description={`${items.length} matching stories.`}
    >
      <ItemList items={items.slice(0, 100)} />
    </PageShell>
  );
}
