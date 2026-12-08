import type { Metadata } from "next";
import { AgentMarkup } from "@/components/sites/aihot-news/AgentMarkup";

export const metadata: Metadata = {
  title: "For Agents · AIHOT",
  description: "Cloned agent documentation page.",
};

export default function AgentPage() {
  return <AgentMarkup />;
}
