"use client";

import * as React from "react";
import Link from "next/link";
import {
  Check,
  Copy,
  Download,
  Heart,
  LayoutGrid,
  Maximize2,
  MoreHorizontal,
  Music,
  Pause,
  Play,
  Repeat2,
  Share2,
  X,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { VIDEO_DETAILS_SAMPLE } from "@/components/openstudio/data";
import { cn } from "@/lib/utils";

export function DetailsClient() {
  const [playing, setPlaying] = React.useState(true);
  const [copied, setCopied] = React.useState(false);
  const [liked, setLiked] = React.useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(VIDEO_DETAILS_SAMPLE.prompt);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    }
  };

  const specs = [
    { k: "Model", v: VIDEO_DETAILS_SAMPLE.model },
    { k: "Preset", v: VIDEO_DETAILS_SAMPLE.preset },
    { k: "Duration", v: VIDEO_DETAILS_SAMPLE.duration },
    { k: "Resolution", v: VIDEO_DETAILS_SAMPLE.resolution },
    { k: "Created", v: VIDEO_DETAILS_SAMPLE.created },
  ];

  return (
    <main className="grid min-h-[calc(100vh-56px)] grid-cols-1 border-t border-line lg:grid-cols-[1fr_348px]">
      {/* Left Video Player */}
      <div className="flex p-4 lg:py-[22px] lg:pl-[22px] lg:pr-[18px]">
        <div
          className="relative min-h-[420px] flex-1 overflow-hidden rounded-[14px] lg:min-h-[790px]"
          style={{
            background:
              "linear-gradient(180deg, #f6b17e 0%, #e0654a 32%, #9a4a6e 58%, #232f5c 82%, #131b38 100%)",
          }}
        >
          <div
            className="absolute inset-x-0 bottom-0 flex items-center gap-4 px-5 py-4 text-[13px] text-white"
            style={{
              background:
                "linear-gradient(180deg, transparent, rgba(5,5,10,0.55))",
            }}
          >
            <button
              type="button"
              onClick={() => setPlaying((prev) => !prev)}
              aria-label={playing ? "Pause video" : "Play video"}
              className="flex size-7 items-center justify-center rounded-md hover:bg-white/10 transition-colors cursor-pointer"
            >
              {playing ? (
                <Pause className="size-4 fill-white" />
              ) : (
                <Play className="size-4 fill-white translate-x-[1px]" />
              )}
            </button>
            <span className="tabular-nums whitespace-nowrap">
              {VIDEO_DETAILS_SAMPLE.timeLabel}
            </span>
            <div className="h-1 flex-1 overflow-hidden rounded-full bg-white/30">
              <div
                className="h-full rounded-full bg-white"
                style={{ width: `${VIDEO_DETAILS_SAMPLE.progress}%` }}
              />
            </div>
            <Music className="size-4 opacity-90 shrink-0" />
            <Maximize2 className="size-4 opacity-90 shrink-0" />
          </div>
        </div>
      </div>

      {/* Right Detail Rail */}
      <aside className="flex flex-col gap-3.5 border-t border-line bg-ground p-[18px] lg:border-t-0 lg:border-l">
        {/* Author Header */}
        <div className="flex items-center gap-3">
          <span className="size-10 shrink-0 rounded-full bg-accent" />
          <div className="min-w-0">
            <div className="truncate text-[14px] font-semibold text-ink">
              {VIDEO_DETAILS_SAMPLE.author}
            </div>
            <div className="text-[13px] text-faint">
              {VIDEO_DETAILS_SAMPLE.role}
            </div>
          </div>
          <Link
            href="/video/history"
            aria-label="Close details"
            className="ml-auto flex size-9 items-center justify-center rounded-[9px] text-body hover:bg-surface-raised hover:text-ink transition-colors"
          >
            <X className="size-[18px]" />
          </Link>
        </div>

        {/* Prompt Card */}
        <div className="rounded-[12px] border border-line bg-panel p-4">
          <div className="mb-2.5 flex items-center justify-between">
            <span className="text-[11px] font-semibold tracking-[0.08em] text-faint uppercase">
              Prompt
            </span>
            <button
              type="button"
              onClick={handleCopy}
              className="inline-flex items-center gap-1.5 text-[13px] text-body hover:text-ink transition-colors cursor-pointer"
            >
              {copied ? (
                <>
                  <Check className="size-3.5 text-accent" />
                  <span className="text-accent">Copied</span>
                </>
              ) : (
                <>
                  <Copy className="size-3.5" />
                  Copy
                </>
              )}
            </button>
          </div>
          <p className="text-[14px] leading-[1.5] text-ink">
            {VIDEO_DETAILS_SAMPLE.prompt}
          </p>
        </div>

        {/* Specs Card */}
        <div className="rounded-[12px] border border-line bg-panel py-1">
          {specs.map((row, idx) => (
            <React.Fragment key={row.k}>
              {idx > 0 && <Separator className="bg-line" />}
              <div className="flex items-center justify-between px-4 py-3 text-[14px]">
                <span className="text-body">{row.k}</span>
                <span className="font-semibold text-ink">{row.v}</span>
              </div>
            </React.Fragment>
          ))}
        </div>

        {/* Actions */}
        <div className="mt-auto flex flex-col gap-2.5 pt-4">
          <div className="flex gap-2.5">
            <Button asChild variant="primary" size="action" className="flex-1">
              <Link href="/video">
                <Repeat2 className="size-4" />
                Recreate
              </Link>
            </Button>
            <Button asChild variant="soft" size="action" className="flex-1">
              <Link href="/video/presets">
                <LayoutGrid className="size-4" />
                Reference
              </Link>
            </Button>
          </div>

          <div className="flex gap-2.5">
            <Button variant="soft" size="action" className="flex-1">
              <Download className="size-4" />
              Download
            </Button>
            <Button
              variant="soft"
              size="icon"
              aria-label={liked ? "Unlike video" : "Like video"}
              onClick={() => setLiked((prev) => !prev)}
              className={cn(liked && "text-accent")}
            >
              <Heart className={cn("size-4", liked && "fill-current")} />
            </Button>
            <Button variant="soft" size="icon" aria-label="Share video">
              <Share2 className="size-4" />
            </Button>
            <Button variant="soft" size="icon" aria-label="More options">
              <MoreHorizontal className="size-4" />
            </Button>
          </div>
        </div>
      </aside>
    </main>
  );
}
