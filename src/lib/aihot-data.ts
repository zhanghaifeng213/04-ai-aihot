import fs from "node:fs";
import path from "node:path";

const DATA_DIR = path.join(process.cwd(), "src", "data", "aihot");

export type AihotItem = {
  id: string;
  title: string;
  originalTitle?: string;
  summary?: string;
  reason?: string;
  category?: string;
  publishedAt?: string;
  discoveredAt?: string;
  source?: { name?: string; url?: string };
  links?: { aihot?: string; original?: string };
  attribution?: { name?: string; url?: string };
  selected?: boolean;
  score?: number;
};

export type ReportIndexItem = {
  date?: string;
  week?: string;
  month?: string;
  leadTitle?: string;
  headline?: string;
  leadParagraph?: string;
  periodStart?: string;
  periodEnd?: string;
  generatedAt?: string;
  links?: { aihot?: string };
};

export type HotTopic = {
  rank: number;
  id: string;
  storyPublicId?: string;
  title: string;
  source?: { name?: string };
  sourceCount?: number;
  signalCount?: number;
  participantCount?: number;
  sourceNames?: string[];
  latestAt?: string;
  links?: { aihot?: string; original?: string; story?: string };
};

export type Story = {
  publicId: string;
  title: string;
  status?: string;
  sourceCount?: number;
  reportCount?: number;
  digest?: string;
  latestAt?: string;
  latest?: string;
  links?: Record<string, string | undefined>;
  reports?: unknown[];
  storyline?: unknown[];
  related?: unknown[];
};

function readJson<T>(file: string): T {
  return JSON.parse(fs.readFileSync(path.join(DATA_DIR, file), "utf8")) as T;
}

function readText(file: string): string | null {
  const full = path.join(DATA_DIR, file);
  return fs.existsSync(full) ? fs.readFileSync(full, "utf8") : null;
}

export function getSelectedItems(): AihotItem[] {
  return readJson<AihotItem[]>("selected.json");
}

export function getRecentItems(): AihotItem[] {
  return readJson<AihotItem[]>("all-items.json");
}

export function getAllItems(): AihotItem[] {
  const map = new Map<string, AihotItem>();
  for (const item of [...getSelectedItems(), ...getRecentItems(), ...getStoryItems(), ...getRssItems()]) {
    map.set(item.id, { ...map.get(item.id), ...item });
  }
  return [...map.values()].sort((a, b) =>
    (b.publishedAt || b.discoveredAt || "").localeCompare(a.publishedAt || a.discoveredAt || ""),
  );
}

export function getStoryItems(): AihotItem[] {
  const file = path.join(DATA_DIR, "story-items.json");
  if (!fs.existsSync(file)) return [];
  return readJson<AihotItem[]>("story-items.json");
}

export function getRssItems(): AihotItem[] {
  const file = path.join(DATA_DIR, "rss-items.json");
  if (!fs.existsSync(file)) return [];
  return readJson<AihotItem[]>("rss-items.json");
}

export function getItem(id: string): AihotItem | undefined {
  return getAllItems().find((item) => item.id === id);
}

export function getDailies(): ReportIndexItem[] {
  return readJson<{ items: ReportIndexItem[] }>("dailies.json").items;
}

export function getWeeklies(): ReportIndexItem[] {
  return readJson<{ items: ReportIndexItem[] }>("weeklies.json").items;
}

export function getMonthlies(): ReportIndexItem[] {
  return readJson<{ items: ReportIndexItem[] }>("monthlies.json").items;
}

export function getHotTopics(): HotTopic[] {
  return readJson<{ items: HotTopic[] }>("hot-topics.json").items;
}

export function getStories(): Story[] {
  return readJson<{ story: Story }[]>("stories.json").map((entry) => entry.story);
}

export function getStorySyncProgress() {
  const file = path.join(DATA_DIR, "story-sync-progress.json");
  if (!fs.existsSync(file)) return null;
  return readJson<{ batches: unknown[]; syncedIds: string[] }>("story-sync-progress.json");
}

export function getStory(publicId: string): Story | undefined {
  return getStories().find((story) => story.publicId === publicId);
}

export function getDailyMarkdown(date: string): string | null {
  return readText(`daily-${date}.md`);
}

export function getWeeklyMarkdown(week: string): string | null {
  return readText(`weekly-${week}.md`);
}

export function getMonthlyMarkdown(month: string): string | null {
  return readText(`monthly-${month}.md`);
}

export function getMarkdown(file: string): string | null {
  return readText(file);
}

export function getResetData(kind: string): Record<string, unknown> | null {
  const file = `${kind}-resets.json`;
  if (!fs.existsSync(path.join(DATA_DIR, file))) return null;
  return readJson<Record<string, unknown>>(file);
}

export type LeaderboardRow = {
  rank: number;
  name: string;
  slug: string;
  vendor: string;
  score: string;
  released: string;
  price: string;
};

export function getLeaderboardRows(): LeaderboardRow[] {
  const markdown = readText("leaderboard.md") || "";
  const rows: LeaderboardRow[] = [];
  for (const line of markdown.split("\n")) {
    const ranked = line.match(
      /^\|\s*(\d+)\s*\|\s*\[([^\]]+)\]\([^)]*\/leaderboard\/([^)]+)\)\s*\|\s*([^|]+)\|\s*([^|]+)\|\s*([^|]+)\|\s*([^|]+)\|/,
    );
    if (ranked) {
      rows.push({
        rank: Number(ranked[1]),
        name: ranked[2].trim(),
        slug: ranked[3].trim(),
        vendor: ranked[4].trim(),
        score: ranked[5].trim(),
        released: ranked[6].trim(),
        price: ranked[7].trim(),
      });
      continue;
    }
    const unranked = line.match(
      /^\|\s*\[([^\]]+)\]\([^)]*\/leaderboard\/([^)]+)\)\s*\|\s*([^|]+)\|\s*([^|]+)\|\s*([^|]+)\|/,
    );
    if (unranked) {
      rows.push({
        rank: 0,
        name: unranked[1].trim(),
        slug: unranked[2].trim(),
        vendor: unranked[3].trim(),
        score: unranked[4].trim(),
        released: "—",
        price: unranked[5].trim(),
      });
    }
  }
  return rows;
}

export const keywordTopics = [
  "openai",
  "anthropic",
  "google",
  "deepseek",
  "nvidia",
  "coding",
  "security",
];

export const categoryLabels: Record<string, string> = {
  "ai-models": "AI models",
  "ai-products": "AI products",
  industry: "Industry",
  paper: "Papers",
  tip: "Tips",
  opinion: "Opinions",
};
