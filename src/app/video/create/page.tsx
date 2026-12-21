import { Suspense } from "react";
import { TopNav } from "@/components/openstudio/top-nav";
import { PresetPickerClient } from "@/components/openstudio/preset-picker-client";

export default function VideoCreatePage() {
  return (
    <div className="min-h-screen bg-ground text-ink font-sans">
      <TopNav active="video" />
      <Suspense>
        <PresetPickerClient />
      </Suspense>
    </div>
  );
}