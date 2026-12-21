"use client";

import * as React from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  ArrowLeftRight,
  ArrowUpRight,
  Check,
  Copy,
  Download,
  Heart,
  Image as ImageIcon,
  Maximize2,
  MoreHorizontal,
  Pause,
  Play,
  Volume2,
  X,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { VIDEO_DETAILS_SAMPLE } from "@/components/openstudio/data";
import { cn } from "@/lib/utils";

export interface DetailsOverlayProps {
  mode?: "modal" | "page";
}

export function DetailsOverlay({ mode = "page" }: DetailsOverlayProps) {
  const router = useRouter();
  const [playing, setPlaying] = React.useState(true);
  const [copied, setCopied] = React.useState(false);
  const [liked, setLiked] = React.useState(false);

  const handleClose = React.useCallback(() => {
    if (mode === "modal") {
      router.back();
    } else {
      router.push("/video/history");
    }
  }, [mode, router]);

  React.useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") handleClose();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [handleClose]);

  React.useEffect(() => {
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = previousOverflow;
    };
  }, []);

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
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Video details"
      className="fixed inset-0 z-50 flex flex-col overflow-y-auto lg:flex-row"
    >
      {/* Dimmed backdrop over the current view */}
      <button
        type="button"
        aria-label="Close details"
        tabIndex={-1}
        onClick={handleClose}
        className="absolute inset-0 cursor-default bg-[#060708]/85"
      />

      {/* Left Video Player */}
      <div className="pointer-events-none relative flex flex-1 shrink-0 items-center justify-center p-4 py-8 lg:p-10">
        <div
          className="pointer-events-auto relative aspect-video w-full overflow-hidden rounded-[14px]"
          style={{
            width: "min(100%, calc((100dvh - 80px) * 16 / 9))",
            background:
              "linear-gradient(180deg, #f2ba8b 0%, #e89d77 11%, #e18769 20%, #d9705a 28%, #b36164 37%, #8f516b 46%, #6d416e 55%, #513862 63%, #363055 72%, #1b2647 81%, #151e38 90%, #080b16 100%)",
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
            <Volume2 className="size-4 opacity-90 shrink-0" />
            <Maximize2 className="size-4 opacity-90 shrink-0" />
          </div>
        </div>
      </div>

      {/* Right Detail Rail */}
      <aside className="relative flex w-full shrink-0 flex-col gap-4 border-t border-line bg-panel p-4 lg:h-full lg:w-[348px] lg:overflow-y-auto lg:border-t-0 lg:border-l">
        {/* Author Header */}
        <div className="flex items-center gap-3">
          <span className="size-9 shrink-0 rounded-full bg-accent" />
          <div className="min-w-0">
            <div className="truncate text-[14px] font-semibold text-ink">
              {VIDEO_DETAILS_SAMPLE.author}
            </div>
            <div className="text-[13px] text-faint">
              {VIDEO_DETAILS_SAMPLE.role}
            </div>
          </div>
          <button
            type="button"
            onClick={handleClose}
            aria-label="Close details"
            className="ml-auto flex size-9 items-center justify-center rounded-[9px] text-body hover:bg-surface-raised hover:text-ink transition-colors cursor-pointer"
          >
            <X className="size-[18px]" />
          </button>
        </div>

        {/* Prompt Card */}
        <div className="rounded-[12px] border border-line bg-surface p-4">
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
        <div className="rounded-[12px] border border-line bg-surface py-1">
          {specs.map((row, idx) => (
            <React.Fragment key={row.k}>
              {idx > 0 && <Separator className="bg-line" />}
              <div className="flex items-center justify-between px-4 py-2.5 text-[14px]">
                <span className="text-body">{row.k}</span>
                <span className="font-semibold text-ink">{row.v}</span>
              </div>
            </React.Fragment>
          ))}
        </div>

        {/* Actions */}
        <div className="mt-auto flex flex-col gap-2 pt-4">
          <div className="flex gap-2.5">
            <Button
              asChild
              variant="primary"
              size="action"
              className="h-11 flex-1 shadow-[0_3px_0_0_#85a402]"
            >
              <Link href="/video/create">
                <ArrowLeftRight className="size-4" />
                Recreate
              </Link>
            </Button>
            <Button asChild variant="secondary" size="action" className="h-11 flex-1">
              <Link href="/video/presets">
                <ImageIcon className="size-4" />
                Reference
              </Link>
            </Button>
          </div>

          <div className="flex gap-2.5">
            <Button variant="secondary" size="action" className="h-11 flex-1">
              <Download className="size-4" />
              Download
            </Button>
            <Button
              variant="secondary"
              size="icon"
              aria-label={liked ? "Unlike video" : "Like video"}
              onClick={() => setLiked((prev) => !prev)}
              className={cn("size-11", liked && "text-accent")}
            >
              <Heart className={cn("size-4", liked && "fill-current")} />
            </Button>
            <Button variant="secondary" size="icon" aria-label="Share video" className="size-11">
              <ArrowUpRight className="size-4" />
            </Button>
            <Button variant="secondary" size="icon" aria-label="More options" className="size-11">
              <MoreHorizontal className="size-4" />
            </Button>
          </div>
        </div>
      </aside>
    </div>
  );
}
