import { TopNav } from "@/components/openstudio/top-nav";
import { HistoryClient } from "@/components/openstudio/history-client";

export default function VideoHistoryPage() {
  return (
    <div className="min-h-screen bg-ground text-ink font-sans">
      <TopNav active="video" />
      <HistoryClient />
    </div>
  );
}
