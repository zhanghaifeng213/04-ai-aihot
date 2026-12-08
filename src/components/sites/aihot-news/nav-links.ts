// Observed navigation destinations. Out-of-scope routes stay on the source site.
export type NavLink = { label: string; href: string };

export const navLinks: NavLink[] = [
  {
    "label": "Top Picks",
    "href": "/en"
  },
  {
    "label": "All AI News",
    "href": "/en/all"
  },
  {
    "label": "Trending",
    "href": "/en/hot"
  },
  {
    "label": "AI Daily",
    "href": "/en/daily"
  },
  {
    "label": "Topics",
    "href": "/en/topics"
  },
  {
    "label": "Saved",
    "href": "/en/starred"
  },
  {
    "label": "Leaderboard",
    "href": "/en/leaderboard"
  },
  {
    "label": "Reset tracker",
    "href": "/en/resets"
  },
  {
    "label": "For Agents",
    "href": "/en/agent"
  },
  {
    "label": "About",
    "href": "/en/about"
  },
  {
    "label": "Changelog",
    "href": "/en/changelog"
  },
  {
    "label": "Feedback",
    "href": "/en/feedback"
  }
];
