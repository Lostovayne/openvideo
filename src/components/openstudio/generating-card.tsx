"use client";

import * as React from "react";
import { Progress } from "@/components/ui/progress";
import { Button } from "@/components/ui/button";

export interface GeneratingCardProps {
  percent?: number;
  onCancel?: () => void;
}

export function GeneratingCard({
  percent = 42,
  onCancel,
}: GeneratingCardProps) {
  return (
    <div
      className="relative flex flex-col items-center justify-center gap-3.5 rounded-[14px] border border-line px-6 py-12 text-center"
      style={{
        background:
          "radial-gradient(600px 400px at 50% 45%, var(--color-accent-soft), transparent 70%), var(--color-panel)",
      }}
    >
      <span
        className="size-11 rounded-full border-[3px] border-line border-t-accent animate-spin"
        style={{ animationDuration: "1.6s" }}
        aria-hidden="true"
      />
      <h2 className="font-display text-[21px] font-bold uppercase tracking-[0.02em] text-ink leading-[1.05]">
        GENERATING YOUR VIDEO
      </h2>
      <p className="font-sans text-[14px] text-body">
        Usually takes 1–2 minutes. You can keep creating.
      </p>
      <Progress
        value={percent}
        className="h-1 w-full max-w-[420px] bg-surface-raised [&>div]:bg-accent"
      />
      <span className="font-sans text-[14px] font-semibold text-ink tabular-nums">
        {percent}%
      </span>
      <Button variant="soft" size="default" onClick={onCancel}>
        Cancel
      </Button>
    </div>
  );
}
