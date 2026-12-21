"use client";

import * as React from "react";
import Link from "next/link";
import { BookOpen, History, Maximize2 } from "lucide-react";
import { CreatePanel } from "@/components/openstudio/create-panel";
import { GeneratingCard } from "@/components/openstudio/generating-card";
import { VideoThumb } from "@/components/openstudio/video-thumb";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Slider } from "@/components/ui/slider";
import { HISTORY_PROMPT } from "@/components/openstudio/data";
import { cn } from "@/lib/utils";

export function HistoryClient() {
  const [viewMode, setViewMode] = React.useState<"list" | "grid">("list");
  const [scale, setScale] = React.useState<number[]>([100]);
  const [isGenerating, setIsGenerating] = React.useState(true);

  const thumbHeight = Math.round(220 + ((scale[0] ?? 100) / 100) * 102);

  return (
    <div className="mt-1.5 flex flex-col gap-4 px-4 pb-4 lg:grid lg:grid-cols-[340px_1fr] lg:items-start">
      <CreatePanel initialPrompt={HISTORY_PROMPT} />

      <main className="min-h-[790px] rounded-[14px] border border-line bg-panel px-[18px] py-4">
        {/* Panel header */}
        <div className="flex flex-wrap items-center gap-2">
          <Button asChild variant="soft" size="default">
            <Link href="/video/history">
              <History className="size-3.5" />
              History
            </Link>
          </Button>
          <Button asChild variant="ghost" size="default">
            <Link href="/video/create">
              <BookOpen className="size-3.5" />
              How it works
            </Link>
          </Button>

          <div className="flex-1 min-w-0" />

          <div className="hidden sm:flex items-center gap-2 text-faint">
            <Maximize2 className="size-3.5" />
            <Slider
              value={scale}
              onValueChange={setScale}
              min={40}
              max={100}
              step={5}
              aria-label="Preview size"
              className="w-[110px] [&_[data-slot=slider-track]]:h-1 [&_[data-slot=slider-track]]:bg-surface-raised [&_[data-slot=slider-range]]:bg-surface-raised [&_[data-slot=slider-thumb]]:size-3 [&_[data-slot=slider-thumb]]:border-0 [&_[data-slot=slider-thumb]]:bg-ink"
            />
          </div>

          <Button
            variant={viewMode === "list" ? "soft" : "ghost"}
            size="default"
            onClick={() => setViewMode("list")}
          >
            List
          </Button>
          <Button
            variant={viewMode === "grid" ? "soft" : "ghost"}
            size="default"
            onClick={() => setViewMode("grid")}
          >
            Grid
          </Button>
        </div>

        {/* History content */}
        {viewMode === "list" ? (
          <div className="mt-4 grid grid-cols-1 gap-[18px] xl:grid-cols-[1fr_178px]">
            <div className="flex flex-col gap-4">
              {isGenerating && (
                <GeneratingCard
                  percent={42}
                  onCancel={() => setIsGenerating(false)}
                />
              )}
              <div style={{ height: `${thumbHeight}px` }}>
                <VideoThumb tone="sunset" href="/video/details" />
              </div>
            </div>

            <aside className="flex flex-row flex-wrap justify-between gap-4 xl:flex-col xl:justify-start">
              {isGenerating && (
                <div className="flex flex-col items-start gap-2">
                  <span className="inline-flex items-center gap-1.5 text-[13px] font-semibold text-accent">
                    <span className="size-2 rounded-full bg-accent" />
                    In progress
                  </span>
                  <span className="text-[14px] font-semibold text-ink">
                    Aurora 2.0
                  </span>
                  <div className="flex flex-wrap gap-1.5">
                    <Badge variant="ghost">1080p</Badge>
                    <Badge variant="ghost">8.0s</Badge>
                    <Badge variant="ghost">16:9</Badge>
                  </div>
                </div>
              )}

              {isGenerating && (
                <div className="hidden xl:flex xl:flex-1 xl:items-end xl:pb-[120px]">
                  <span className="text-[13px] text-faint">Just now</span>
                </div>
              )}

              <div className="flex flex-col items-start gap-2">
                <span className="text-[14px] font-semibold text-ink">
                  Drift 1.5
                </span>
                <div className="flex flex-wrap gap-1.5">
                  <Badge variant="ghost">720p</Badge>
                  <Badge variant="ghost">7.0s</Badge>
                  <Badge variant="ghost">16:9</Badge>
                </div>
                <span className="text-[13px] text-faint">Nov 26, 2026</span>
              </div>
            </aside>
          </div>
        ) : (
          <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2">
            {isGenerating && (
              <GeneratingCard
                percent={42}
                onCancel={() => setIsGenerating(false)}
              />
            )}
            <div className={cn("h-[280px]")}>
              <VideoThumb tone="sunset" href="/video/details" />
            </div>
            <div className="h-[280px]">
              <VideoThumb tone="ocean" href="/video/details" />
            </div>
            <div className="h-[280px]">
              <VideoThumb tone="violet" href="/video/details" />
            </div>
          </div>
        )}
      </main>
    </div>
  );
}
