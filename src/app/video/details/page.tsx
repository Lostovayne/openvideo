import { TopNav } from "@/components/openstudio/top-nav";
import { DetailsClient } from "@/components/openstudio/details-client";

export default function VideoDetailsPage() {
  return (
    <div className="min-h-screen bg-ground text-ink font-sans">
      <TopNav active="video" />
      <DetailsClient />
    </div>
  );
}
