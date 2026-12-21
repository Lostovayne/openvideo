import { TopNav } from "@/components/openstudio/top-nav";
import { HistoryClient } from "@/components/openstudio/history-client";
import { DetailsOverlay } from "@/components/openstudio/details-client";

export default function VideoDetailsPage() {
  return (
    <div className="min-h-screen bg-ground text-ink font-sans">
      <TopNav active="video" />
      <HistoryClient />
      <DetailsOverlay mode="page" />
    </div>
  );
}
