"use client";

import * as React from "react";
import Link from "next/link";
import { Download, Heart, Play } from "lucide-react";
import { cn } from "@/lib/utils";

const VIDEO_TONES = {
  sunset: "linear-gradient(180deg, #f2b183, #e0684e 55%, #6d3a63)",
  ocean: "linear-gradient(180deg, #9fd4e8, #3d7ea6 60%, #123a52)",
  violet: "linear-gradient(180deg, #c4a5f5, #6d4bc4 60%, #241040)",
  gold: "linear-gradient(180deg, #f7e3ac, #d9a84e 60%, #6e4d16)",
} as const;

export interface VideoThumbProps {
  tone?: keyof typeof VIDEO_TONES;
  href?: string;
  className?: string;
}

export function VideoThumb({
  tone = "sunset",
  href = "/video/details",
  className,
}: VideoThumbProps) {
  const [liked, setLiked] = React.useState(false);

  return (
    <div
      className={cn(
        "group relative h-full min-h-[200px] w-full overflow-hidden rounded-[14px]",
        className,
      )}
      style={{ background: VIDEO_TONES[tone] }}
    >
      <Link href={href} className="absolute inset-0" aria-label="Open video details">
        <span className="absolute bottom-[18px] left-1/2 -translate-x-1/2 flex size-[52px] items-center justify-center rounded-full bg-[#0a0a0b]/55 text-white transition-transform group-hover:scale-105">
          <Play className="size-4 fill-white translate-x-[1px]" />
        </span>
      </Link>

      <button
        type="button"
        onClick={() => setLiked((prev) => !prev)}
        aria-label={liked ? "Unlike video" : "Like video"}
        className={cn(
          "absolute top-3.5 right-[58px] flex size-9 items-center justify-center rounded-[10px] bg-[#0a0a0b]/45 text-white hover:bg-[#0a0a0b]/65 transition-colors cursor-pointer",
          liked && "text-accent",
        )}
      >
        <Heart className={cn("size-4", liked && "fill-current")} />
      </button>

      <button
        type="button"
        aria-label="Download video"
        className="absolute top-3.5 right-3.5 flex size-9 items-center justify-center rounded-[10px] bg-[#0a0a0b]/45 text-white hover:bg-[#0a0a0b]/65 transition-colors cursor-pointer"
      >
        <Download className="size-4" />
      </button>
    </div>
  );
}
