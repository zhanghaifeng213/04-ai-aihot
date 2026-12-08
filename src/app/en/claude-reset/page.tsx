import { ResetPage } from "@/components/sites/aihot-news/reset-page";

export const metadata = { title: "Claude reset tracker · AIHOT" };

export default function Page() {
  return <ResetPage kind="claude" title="Claude reset tracker" description="Reset activity and status updates." />;
}
