"use client";

import * as React from "react";
import Link from "next/link";
import {
  ChevronRight,
  Clock,
  Diamond,
  LayoutGrid,
  Pencil,
  RectangleHorizontal,
  Sparkles,
} from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import {
  CREATE_PROMPT_PLACEHOLDER,
  PRESET_GRADIENTS,
  type PresetTone,
} from "@/components/openstudio/data";
import { cn } from "@/lib/utils";

export interface CreatePanelProps {
  initialPrompt?: string;
  presetName?: string;
  presetTone?: PresetTone;
  modelName?: string;
  onModelClick?: () => void;
}

export function CreatePanel({
  initialPrompt,
  presetName = "GENERAL",
  presetTone = "general",
  modelName = "Aurora 2.0",
  onModelClick,
}: CreatePanelProps) {
  const [tab, setTab] = React.useState<"create" | "edit">("create");
  const [prompt, setPrompt] = React.useState(initialPrompt ?? "");
  const [enhanceOn, setEnhanceOn] = React.useState(true);

  const presetBg =
    presetTone === "general"
      ? "linear-gradient(140deg, #454b55, #17181d 60%, #4a3a22)"
      : PRESET_GRADIENTS[presetTone];

  return (
    <aside className="flex w-full lg:w-[340px] shrink-0 flex-col gap-3 font-sans">
      {/* Create / Edit Video Tabs */}
      <div className="flex items-center gap-[18px] px-0.5">
        <button
          type="button"
          onClick={() => setTab("create")}
          className={cn(
            "text-[16px] font-semibold transition-colors cursor-pointer",
            tab === "create" ? "text-ink" : "text-faint hover:text-body",
          )}
        >
          Create Video
        </button>
        <button
          type="button"
          onClick={() => setTab("edit")}
          className={cn(
            "text-[16px] font-semibold transition-colors cursor-pointer",
            tab === "edit" ? "text-ink" : "text-faint hover:text-body",
          )}
        >
          Edit Video
        </button>
      </div>

      {/* Selected Preset Card */}
      <div
        className="relative flex h-[96px] flex-col justify-end rounded-[12px] border border-line p-4 overflow-hidden"
        style={{ background: presetBg }}
      >
        <Link
          href="/video/presets"
          className="absolute top-3 right-3 inline-flex items-center gap-1.5 rounded-[9px] bg-[#0a0a0b]/60 px-3 py-1.5 text-[13px] font-medium text-ink hover:bg-[#0a0a0b]/80 transition-colors"
        >
          <Pencil className="size-3" />
          Change
        </Link>
        <span className="font-display text-[21px] font-bold uppercase leading-[1.05] text-accent tracking-[0.02em]">
          {presetName}
        </span>
        <span className="text-[13px] text-body mt-0.5">{modelName}</span>
      </div>

      {/* Start & End Frame Dropzones */}
      <div className="grid grid-cols-2 gap-3">
        {(["Start frame", "End frame"] as const).map((label) => (
          <button
            key={label}
            type="button"
            className="relative flex flex-col items-center gap-2 rounded-[12px] border border-dashed border-line bg-panel px-2 pt-5 pb-4 text-[13px] text-body hover:border-body/40 hover:bg-surface/60 transition-colors cursor-pointer"
          >
            <span className="absolute top-2.5 right-3 text-[11px] text-faint">
              Optional
            </span>
            <span className="flex size-[34px] items-center justify-center rounded-[9px] bg-surface-raised text-body">
              <LayoutGrid className="size-4" />
            </span>
            <span>{label}</span>
          </button>
        ))}
      </div>

      {/* Prompt Card */}
      <div className="rounded-[12px] border border-line bg-panel p-3.5">
        <label
          htmlFor="openstudio-prompt"
          className="mb-2 block text-[13px] text-faint"
        >
          Prompt
        </label>
        <Textarea
          id="openstudio-prompt"
          value={prompt}
          onChange={(e) => setPrompt(e.target.value)}
          placeholder={CREATE_PROMPT_PLACEHOLDER}
          rows={3}
          className="min-h-[68px] resize-none border-0 bg-transparent p-0 text-[14px] leading-[1.5] text-body placeholder:text-body/90 shadow-none focus-visible:ring-0 focus-visible:ring-offset-0"
        />
        <div className="mt-3 flex flex-wrap gap-2">
          <button
            type="button"
            onClick={() => setEnhanceOn((prev) => !prev)}
            className="cursor-pointer"
          >
            <Badge
              variant="ghost"
              className={cn(
                "h-6 px-2.5 text-[11px] font-semibold",
                enhanceOn ? "text-body" : "text-faint opacity-70",
              )}
            >
              <Sparkles className="size-3" />
              {enhanceOn ? "Enhance on" : "Enhance off"}
            </Badge>
          </button>
          <Badge variant="ghost" className="h-6 px-2.5 text-[11px] font-semibold">
            {enhanceOn ? "On" : "Off"}
          </Badge>
          <Badge variant="ghost" className="h-6 px-2.5 text-[11px] font-semibold">
            @ Elements
          </Badge>
        </div>
      </div>

      {/* Model Row */}
      <button
        type="button"
        onClick={onModelClick}
        className="w-full rounded-[12px] border border-line bg-panel p-3.5 text-left hover:bg-surface/60 transition-colors cursor-pointer"
      >
        <span className="mb-1.5 block text-[13px] text-faint">Model</span>
        <span className="flex items-center justify-between text-[14px] font-medium text-ink">
          {modelName}
          <ChevronRight className="size-4 text-body" />
        </span>
      </button>

      {/* Settings Badges */}
      <div className="flex flex-wrap gap-2">
        <Badge variant="ghost" size="setting" className="bg-surface-raised">
          <Clock className="size-3.5 text-body" />
          8s
        </Badge>
        <Badge variant="ghost" size="setting" className="bg-surface-raised">
          <RectangleHorizontal className="size-3.5 text-body" />
          16:9
        </Badge>
        <Badge variant="ghost" size="setting" className="bg-surface-raised">
          <Diamond className="size-3.5 text-body" />
          1080p
        </Badge>
      </div>

      {/* Primary Generate Button */}
      <Button asChild variant="primary" size="lg" className="w-full mt-0.5">
        <Link href="/video/history">
          Generate
          <Sparkles className="size-4 fill-current" />
          30
        </Link>
      </Button>
    </aside>
  );
}
