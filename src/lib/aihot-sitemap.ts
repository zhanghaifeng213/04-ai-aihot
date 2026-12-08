import sitemapRoutes from "@/data/aihot/sitemap-routes.json";

export type SitemapGroups = Record<string, string[]>;
const groups = sitemapRoutes as SitemapGroups;

export type SitemapRouteInfo = {
  group: string;
  path: string;
  slug: string;
  exists: boolean;
};

export function findSitemapRoute(path: string): SitemapRouteInfo | null {
  for (const [group, paths] of Object.entries(groups)) {
    if (paths.includes(path)) {
      return { group, path, slug: path.split("/").pop() || "", exists: true };
    }
  }
  return null;
}

export function sitemapExists(group: string, slug: string): boolean {
  const paths = groups[group] || [];
  return paths.includes(`/en/${group}/${slug}`) || paths.some((p) => p.endsWith(`/${slug}`));
}

export function getSitemapSlugs(group: string): string[] {
  return (groups[group] || []).map((path) => path.split("/").pop() || "").filter(Boolean);
}

export function getAllSitemapPaths(): string[] {
  return Object.values(groups).flat();
}

export const sitemapCounts = Object.fromEntries(
  Object.entries(groups).map(([key, value]) => [key, value.length]),
);

export function sourceUrl(path: string): string {
  return `https://aihot.news${path}`;
}
