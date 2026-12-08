import type { Metadata } from "next";
import { DailyMarkup } from "@/components/sites/aihot-news/DailyMarkup";
import { InteractiveShell } from "@/components/sites/aihot-news/InteractiveShell";

export const metadata: Metadata = {
  title: "AI Daily: Today's AI News (Dec 7) · AIHOT",
  description:
    "AI news, Dec 7: Clay Mathematics Institute calls Anthropic mathematician's Riemann hypothesis proof historically significant but withholds $1 million prize for now.",
  alternates: {
    canonical: "https://aihot.news/en/daily",
    languages: {
      "zh-CN": "https://aihot.news/daily",
      en: "https://aihot.news/en/daily",
    },
  },
  openGraph: {
    siteName: "AIHOT",
    title: "AI Daily: Today's AI News (Dec 7)",
    description:
      "AI news, Dec 7: Clay Mathematics Institute calls Anthropic mathematician's Riemann hypothesis proof historically significant but withholds $1 million prize for now.",
    url: "https://aihot.news/en/daily",
    locale: "en_US",
    images: [{ url: "https://aihot.news/og/en/pages/daily.png", width: 1200, height: 630 }],
  },
};

export default function DailyPage() {
  return (
    <InteractiveShell>
      <DailyMarkup />
    </InteractiveShell>
  );
}
