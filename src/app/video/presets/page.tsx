import * as React from "react";
import { TopNav } from "@/components/openstudio/top-nav";
import { PresetPickerClient } from "@/components/openstudio/preset-picker-client";

export default function VideoPresetsPage() {
  return (
    <div className="min-h-screen bg-ground text-ink font-sans">
      <TopNav active="video" />
      <React.Suspense
        fallback={
          <div className="px-4 py-8 text-[14px] text-faint">Loading presets…</div>
        }
      >
        <PresetPickerClient />
      </React.Suspense>
    </div>
  );
}
