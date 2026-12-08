import { notFound } from "next/navigation";
import { PageShell } from "@/components/sites/aihot-news/site-chrome";
import { MarkdownDoc } from "@/components/sites/aihot-news/markdown-doc";
import { getMarkdown } from "@/lib/aihot-data";

const categories = ["coding", "reasoning", "professional", "knowledge"];

export function generateStaticParams() {
  return categories.map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  return { title: `${slug} leaderboard · AIHOT` };
}

export default async function CategoryPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  if (!categories.includes(slug)) notFound();
  const content = slug === "coding"
    ? getMarkdown("leaderboard-coding.md") || ""
    : `${getMarkdown("leaderboard.md") || ""}\n\n> This category page reuses the overall ranking; a dedicated markdown snapshot was not fetched to stay within the API rate limit.`;

  return (
    <PageShell eyebrow="AIHOT · category leaderboard" title={`${slug[0].toUpperCase()}${slug.slice(1)} models`}>
      <MarkdownDoc content={content} />
    </PageShell>
  );
}
