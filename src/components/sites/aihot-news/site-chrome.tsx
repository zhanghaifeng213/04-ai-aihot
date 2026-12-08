"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import type { ReactNode } from "react";

type NavItem = {
  label: string;
  href: string;
  icon: string;
  external?: boolean;
};

const navGroups: { label?: string; items: NavItem[] }[] = [
  {
    label: "News",
    items: [
      { label: "Top Picks", href: "/en", icon: "grid" },
      { label: "All AI News", href: "/en/all", icon: "list" },
      { label: "Trending", href: "/en/hot", icon: "trend" },
      { label: "AI Daily", href: "/en/daily", icon: "news" },
      { label: "Topics", href: "/en/topics", icon: "topics" },
      { label: "Saved", href: "https://aihot.news/en/starred", icon: "bookmark", external: true },
    ],
  },
  {
    label: "Models",
    items: [
      { label: "Leaderboard", href: "/en/leaderboard", icon: "chart" },
      { label: "Reset tracker", href: "/en/codex-reset", icon: "reset" },
    ],
  },
  {
    items: [
      { label: "For Agents", href: "/en/agent", icon: "spark" },
      { label: "About", href: "/en/about", icon: "info" },
      { label: "Changelog", href: "/en/changelog", icon: "clock" },
      { label: "Feedback", href: "https://aihot.news/en/feedback", icon: "mail", external: true },
    ],
  },
];

const mobileItems: NavItem[] = [
  { label: "Top", href: "/en", icon: "grid" },
  { label: "All", href: "/en/all", icon: "list" },
  { label: "Hot", href: "/en/hot", icon: "trend" },
  { label: "Daily", href: "/en/daily", icon: "news" },
  { label: "More", href: "/en/topics", icon: "topics" },
];

const iconPaths: Record<string, ReactNode> = {
  grid: (
    <>
      <rect x="3" y="3" width="7" height="7" rx="1.5" />
      <rect x="14" y="3" width="7" height="7" rx="1.5" />
      <rect x="3" y="14" width="7" height="7" rx="1.5" />
      <rect x="14" y="14" width="7" height="7" rx="1.5" />
    </>
  ),
  list: (
    <>
      <path d="M8 6h13M8 12h13M8 18h13" />
      <path d="M3.5 6h.01M3.5 12h.01M3.5 18h.01" />
    </>
  ),
  trend: <path d="M3 17l6-6 4 4 8-8M15 7h6v6" />,
  news: (
    <>
      <rect x="4" y="4" width="16" height="16" rx="2" />
      <path d="M8 8h8M8 12h8M8 16h5" />
    </>
  ),
  topics: (
    <>
      <circle cx="7" cy="7" r="2.5" />
      <circle cx="17" cy="7" r="2.5" />
      <circle cx="12" cy="17" r="2.5" />
      <path d="M8.7 8.8l2.1 6M15.3 8.8l-2.1 6" />
    </>
  ),
  bookmark: <path d="M7 4h10v16l-5-3.5L7 20V4z" />,
  chart: (
    <>
      <path d="M4 20V10M10 20V4M16 20v-7M22 20H2" />
    </>
  ),
  reset: (
    <>
      <path d="M4 12a8 8 0 1 0 2.3-5.7" />
      <path d="M4 4v4h4" />
    </>
  ),
  spark: (
    <>
      <path d="M12 3l1.9 5.6L19.5 10l-5.6 1.9L12 17.5l-1.9-5.6L4.5 10l5.6-1.4L12 3z" />
      <path d="M18 16l.8 2.2L21 19l-2.2.8L18 22l-.8-2.2L15 19l2.2-.8L18 16z" />
    </>
  ),
  info: (
    <>
      <circle cx="12" cy="12" r="9" />
      <path d="M12 11v5M12 8h.01" />
    </>
  ),
  clock: (
    <>
      <circle cx="12" cy="12" r="9" />
      <path d="M12 7v5l3 2" />
    </>
  ),
  mail: (
    <>
      <rect x="3" y="5" width="18" height="14" rx="2" />
      <path d="M4 7l8 6 8-6" />
    </>
  ),
};

function NavIcon({ name }: { name: string }) {
  return (
    <span className="flex w-[22px] shrink-0 justify-center text-ink-4">
      <svg
        width="17"
        height="17"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.7"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        {iconPaths[name] ?? iconPaths.grid}
      </svg>
    </span>
  );
}

function BrandLogo() {
  return (
    <svg viewBox="100 95 1160 250" style={{ height: 26, width: "auto" }} role="img" aria-label="AIHOT">
      <g fill="currentColor">
        <path d="M 444.730469 326.542969 L 407.675781 326.542969 L 407.675781 112.832031 L 444.730469 112.832031 Z" />
        <path d="M 326.886719 326.542969 L 285.859375 326.542969 L 202.414062 112.832031 L 238.078125 112.832031 Z" />
        <path d="M 113.621094 326.542969 L 154.652344 326.542969 L 238.09375 112.832031 L 202.429688 112.832031 Z" />
        <path d="M 1182.023438 326.53125 L 1144.96875 326.53125 L 1144.96875 112.816406 L 1182.023438 112.816406 Z" />
        <path d="M 1245.460938 149.507812 L 1081.53125 149.507812 L 1081.53125 112.453125 L 1245.460938 112.453125 Z" />
        <path d="M 731.628906 200.464844 L 731.628906 237.519531 L 539.964844 237.519531 L 539.964844 200.464844 Z" />
        <path d="M 731.628906 325.847656 L 693.761719 325.847656 L 694.574219 112.132812 L 731.628906 112.132812 Z" />
        <path d="M 576.628906 325.847656 L 539.574219 325.847656 L 539.574219 112.132812 L 576.628906 112.132812 Z" />
      </g>
      <g className="text-accent" fill="currentColor">
        <path d="M 1013.851562 167.84375 C 1042.09375 223.269531 1020.054688 291.09375 964.632812 319.335938 C 909.207031 347.578125 841.378906 325.542969 813.136719 270.117188 C 784.894531 214.691406 806.929688 146.867188 862.355469 118.625 C 894.484375 102.253906 932.503906 102.253906 964.632812 118.625 L 947.675781 151.894531 C 910.628906 133.019531 865.292969 147.75 846.414062 184.796875 C 827.539062 221.84375 842.269531 267.183594 879.320312 286.058594 C 916.367188 304.933594 961.703125 290.203125 980.578125 253.15625 C 991.519531 231.683594 991.519531 206.269531 980.578125 184.792969 Z" />
        <path d="M 932.308594 179.636719 L 952.933594 200.261719 L 932.308594 220.890625 L 911.683594 200.261719 Z" />
      </g>
    </svg>
  );
}

function navActive(pathname: string, href: string) {
  if (href === "/en") return pathname === "/en";
  return pathname === href || pathname.startsWith(`${href}/`);
}

function SidebarLink({ item, pathname }: { item: NavItem; pathname: string }) {
  const active = navActive(pathname, item.href);
  const className = [
    "flex h-10 items-center gap-2.5 rounded-control px-2.5 text-ui-body-sm transition-colors touch:h-11",
    active ? "bg-accent/10 font-semibold text-ink dark:bg-accent-soft" : "font-medium text-ink-3 hover:bg-bg-sunk hover:text-ink",
  ].join(" ");

  const content = (
    <>
      <NavIcon name={item.icon} />
      <span className="min-w-0 truncate">{item.label}</span>
    </>
  );

  if (item.external) {
    return (
      <a href={item.href} target="_blank" rel="noopener noreferrer" className={className}>
        {content}
      </a>
    );
  }

  return (
    <Link href={item.href} className={className}>
      {content}
    </Link>
  );
}

export function SiteHeader() {
  const pathname = usePathname();

  return (
    <aside className="scrollbar-thin sticky top-0 z-30 hidden h-dvh w-[180px] shrink-0 flex-col border-r border-line bg-sidebar px-3 pb-[max(14px,env(safe-area-inset-bottom))] pt-6 lg:flex wide:flex short:overflow-y-auto short:pt-3">
      <Link href="/en" className="mb-4 flex h-[50px] shrink-0 items-center px-1 text-ink" aria-label="AIHOT home">
        <BrandLogo />
      </Link>
      <nav className="scrollbar-thin -mx-1 flex-1 overflow-y-auto px-1 short:flex-none short:overflow-visible" aria-label="Main">
        {navGroups.map((group, groupIndex) => (
          <div key={group.label ?? `group-${groupIndex}`}>
            {group.label ? (
              <div className="px-2.5 pb-1 pt-3.5 text-ui-caption-sm text-ink-4">{group.label}</div>
            ) : (
              <div className="mx-2.5 mb-2 mt-3.5 border-t border-line" />
            )}
            <div className="flex flex-col gap-1">
              {group.items.map((item) => (
                <SidebarLink key={`${item.label}-${item.href}`} item={item} pathname={pathname} />
              ))}
            </div>
          </div>
        ))}
      </nav>
      <div className="mt-2 space-y-2.5 px-1 pt-1">
        <div className="mx-1 flex items-center gap-2">
          <a
            href="https://github.com/KKKKhazix/AIHOT"
            target="_blank"
            rel="noopener noreferrer"
            className="flex size-[34px] shrink-0 items-center justify-center rounded-full border border-line text-ink-3 transition-colors hover:bg-bg-sunk hover:text-ink touch:size-11"
            aria-label="AIHOT on GitHub"
          >
            <svg width="17" height="17" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
              <path d="M12 2a10 10 0 0 0-3.16 19.49c.5.09.68-.22.68-.48v-1.7c-2.78.6-3.37-1.34-3.37-1.34-.45-1.16-1.1-1.47-1.1-1.47-.9-.62.07-.6.07-.6 1 .07 1.53 1.03 1.53 1.03.9 1.53 2.34 1.09 2.91.83.09-.65.35-1.09.63-1.34-2.22-.25-4.56-1.11-4.56-4.94 0-1.09.39-1.98 1.03-2.68-.1-.25-.45-1.27.1-2.65 0 0 .84-.27 2.75 1.02a9.6 9.6 0 0 1 5 0c1.91-1.29 2.75-1.02 2.75-1.02.55 1.38.2 2.4.1 2.65.64.7 1.03 1.59 1.03 2.68 0 3.84-2.34 4.69-4.57 4.94.36.31.68.92.68 1.85v2.74c0 .27.18.58.69.48A10 10 0 0 0 12 2z" />
            </svg>
          </a>
        </div>
        <div className="-mx-1 flex flex-col items-center gap-1.5">
          <a
            href="https://beian.mps.gov.cn/#/query/webSearch?code=11010502063419"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 [text-autospace:no-autospace] whitespace-nowrap text-ui-micro-6 leading-[1.3] text-ink-4 hover:text-ink-3"
          >
            京公网安备11010502063419号
          </a>
          <a
            href="https://beian.miit.gov.cn/"
            target="_blank"
            rel="noopener noreferrer"
            className="[text-autospace:no-autospace] whitespace-nowrap text-ui-micro-6 leading-[1.3] text-ink-4 hover:text-ink-3"
          >
            京ICP备2026012723号-5
          </a>
        </div>
      </div>
    </aside>
  );
}

function MobileNav() {
  const pathname = usePathname();

  return (
    <nav
      className="fixed inset-x-0 bottom-0 z-40 bg-surface/90 pb-[env(safe-area-inset-bottom)] pl-[env(safe-area-inset-left)] pr-[env(safe-area-inset-right)] shadow-[0_-1px_0_var(--line)] backdrop-blur-xl backdrop-saturate-150 lg:hidden"
      aria-label="Mobile"
    >
      <div className="mx-auto grid h-[50px] max-w-[640px] grid-cols-5">
        {mobileItems.map((item) => {
          const active = navActive(pathname, item.href);
          return (
            <Link
              key={item.href}
              href={item.href}
              aria-current={active ? "page" : undefined}
              className={`flex flex-col items-center justify-center gap-0.5 text-ui-caption-sm ${active ? "text-accent" : "text-ink-4"}`}
            >
              <NavIcon name={item.icon} />
              <span>{item.label}</span>
            </Link>
          );
        })}
      </div>
    </nav>
  );
}

export function SiteFooter() {
  return (
    <footer className="mt-12 border-t border-line pt-5 text-ui-caption text-ink-4">
      <p>AIHOT · AI news, top picks and daily briefing.</p>
    </footer>
  );
}

export function PageShell({
  children,
  eyebrow,
  title,
  description,
}: {
  children: ReactNode;
  eyebrow?: string;
  title: string;
  description?: string;
}) {
  return (
    <div className="flex min-h-dvh lg:pl-[env(safe-area-inset-left)] lg:pr-[env(safe-area-inset-right)]">
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:left-3 focus:top-3 focus:z-[70] focus:rounded-control focus:bg-surface focus:px-3 focus:py-2"
      >
        Skip to content
      </a>
      <SiteHeader />
      <main
        id="main"
        className="min-w-0 flex-1 pb-[calc(72px+env(safe-area-inset-bottom))] lg:px-5 lg:pb-[72px] lg:pt-6 wide:px-7"
      >
        <div className="mx-auto w-full max-w-[640px] pl-[var(--gutter-l)] pr-[var(--gutter-r)] lg:max-w-[var(--page-max-wide)] lg:px-0">
          <div className="lg:flex lg:min-h-dvh">
            <div className="min-w-0 flex-1 lg:px-10 lg:pb-16 lg:pt-9">
              <div className="w-full lg:max-w-[1160px]">
                {eyebrow ? (
                  <p className="mb-2 text-ui-caption-lg font-semibold uppercase tracking-[0.08em] text-accent">{eyebrow}</p>
                ) : null}
                <h1 className="text-ui-title-4 font-bold leading-tight tracking-tight text-ink">{title}</h1>
                {description ? (
                  <p className="mt-3 max-w-[760px] text-ui-body leading-[1.8] text-ink-2">{description}</p>
                ) : null}
                <div className="mt-8">{children}</div>
                <SiteFooter />
              </div>
            </div>
          </div>
        </div>
      </main>
      <MobileNav />
    </div>
  );
}
