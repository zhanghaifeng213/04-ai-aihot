"use client";

import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import { navLinks } from "./nav-links";

const resolveHref = (href: string) =>
  href === "/en/daily" ? href : `https://aihot.news${href}`;

const issueSections = [
  { label: "Lead story", href: "#main" },
  { label: "Today's highlights", href: "#s-highlights" },
  { label: "01 Industry news", href: "#s-industry" },
  { label: "02 Tips & opinions", href: "#s-tip" },
  { label: "03 Briefs", href: "#s-flash" },
];

export function InteractiveShell({ children }: { children: React.ReactNode }) {
  const [panel, setPanel] = useState<"issue" | "more" | null>(null);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 360);
    const onClick = (event: MouseEvent) => {
      const target = event.target as HTMLElement;
      if (target.closest('button[aria-label="Back to top"]')) {
        window.scrollTo({ top: 0, behavior: "smooth" });
        return;
      }
      if (target.closest('button[aria-label="In this issue"]')) {
        setPanel((current) => (current === "issue" ? null : "issue"));
        return;
      }
      const labelled = target.closest("button");
      if (labelled?.textContent?.trim() === "In this issue") {
        setPanel((current) => (current === "issue" ? null : "issue"));
        return;
      }
      if (labelled?.textContent?.trim() === "More") {
        setPanel((current) => (current === "more" ? null : "more"));
        return;
      }
      if (target.closest("[data-close-panel]")) setPanel(null);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    document.addEventListener("click", onClick);
    return () => {
      window.removeEventListener("scroll", onScroll);
      document.removeEventListener("click", onClick);
    };
  }, []);

  useEffect(() => {
    const button = document.querySelector<HTMLElement>(
      'button[aria-label="Back to top"]',
    );
    if (!button) return;
    button.classList.toggle("pointer-events-none", !scrolled);
    button.classList.toggle("opacity-0", !scrolled);
    button.classList.toggle("translate-y-2", !scrolled);
  }, [scrolled]);

  const panelContent = panel === "issue"
    ? issueSections
    : panel === "more"
      ? navLinks.slice(4)
      : [];

  return (
    <>
      {children}
      {panel && createPortal(
        <div
          data-close-panel
          className="fixed inset-0 z-[80] flex items-end justify-center bg-ink/30 backdrop-blur-[2px]"
          onClick={(event) => {
            if (event.target === event.currentTarget) setPanel(null);
          }}
        >
          <div className="max-h-[70dvh] w-full max-w-[640px] overflow-y-auto rounded-t-[18px] bg-surface px-5 pb-8 pt-5 shadow-pop">
            <div className="mb-4 flex items-center justify-between">
              <p className="text-ui-label font-semibold text-ink">
                {panel === "issue" ? "In this issue" : "More"}
              </p>
              <button
                type="button"
                data-close-panel
                className="grid size-8 place-items-center rounded-full border border-line text-ink-2 hover:bg-bg-sunk"
                aria-label="Close"
              >
                ×
              </button>
            </div>
            <nav className="flex flex-col gap-1">
              {panelContent.map((item) => (
                <a
                  key={`${item.label}-${item.href}`}
                  href={panel === "issue" ? item.href : resolveHref(item.href)}
                  className="rounded-control px-3 py-2.5 text-ui-body text-ink-2 hover:bg-bg-sunk hover:text-ink"
                  onClick={() => setPanel(null)}
                >
                  {item.label}
                </a>
              ))}
            </nav>
          </div>
        </div>,
        document.body,
      )}
    </>
  );
}
