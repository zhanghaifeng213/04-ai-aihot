import { notFound } from "next/navigation";
import { PageShell } from "@/components/sites/aihot-news/site-chrome";
import { getStory, getStories } from "@/lib/aihot-data";
import { MarkdownDoc } from "@/components/sites/aihot-news/markdown-doc";
import { sitemapExists, sourceUrl } from "@/lib/aihot-sitemap";

export function generateStaticParams() {
  return getStories().map((story) => ({ publicId: story.publicId }));
}

export const dynamicParams = true;

export async function generateMetadata({ params }: { params: Promise<{ publicId: string }> }) {
  const { publicId } = await params;
  const story = getStory(publicId);
  return { title: `${story?.title || "Story"} · AIHOT` };
}

export default async function StoryPage({ params }: { params: Promise<{ publicId: string }> }) {
  const { publicId } = await params;
  const story = getStory(publicId);
  if (!story && !sitemapExists("story", publicId)) notFound();

  if (!story) {
    return (
      <PageShell eyebrow="AIHOT · story" title="Story in the source archive" description="This story exists on the source site but its body is not in the local API snapshot.">
        <div className="rounded-panel border border-line bg-surface p-6 text-ui-body leading-relaxed text-ink-2">
          <p className="font-mono text-ui-caption text-ink-4">{publicId}</p>
          <p className="mt-3">The full story can be fetched from the public API in a later batch. For now, open the original page.</p>
          <a href={sourceUrl(`/en/story/${publicId}`)} target="_blank" rel="noopener noreferrer" className="mt-4 inline-block text-ui-caption font-semibold text-accent hover:underline">
            View on aihot.news ↗
          </a>
        </div>
      </PageShell>
    );
  }

  return (
    <PageShell
      eyebrow="AIHOT · story"
      title={story.title}
      description={story.latest}
    >
      <div className="rounded-panel border border-line bg-surface p-6 text-ui-body leading-relaxed text-ink-2">
        <div className="mb-4 flex flex-wrap gap-4 text-ui-caption text-ink-4">
          {story.sourceCount ? <span>{story.sourceCount} sources</span> : null}
          {story.reportCount ? <span>{story.reportCount} reports</span> : null}
          {story.latestAt ? <span>Latest {story.latestAt}</span> : null}
        </div>
        {story.digest ? (
          <MarkdownDoc content={story.digest} />
        ) : (
          <p className="text-ink-3">No digest in the snapshot.</p>
        )}
        <div className="mt-6 flex flex-wrap gap-3 border-t border-line pt-4">
          {Object.entries(story.links || {}).map(([key, href]) => href ? (
            <a key={key} href={href} target="_blank" rel="noopener noreferrer" className="text-ui-caption font-semibold text-accent hover:underline">
              {key} ↗
            </a>
          ) : null)}
        </div>
      </div>
    </PageShell>
  );
}
