"use client";

import * as React from "react";
import Link from "next/link";
import {
  ChevronRight,
  Clock,
  Diamond,
  Image as ImageIcon,
  Pencil,
  RectangleHorizontal,
  Sparkles,
  Volume2,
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
      ? "radial-gradient(75% 95% at 96% 62%, rgba(160,122,86,0.9) 0%, rgba(120,88,62,0.5) 38%, rgba(80,60,45,0) 72%), radial-gradient(70% 85% at 45% 0%, rgba(55,86,110,0.55) 0%, rgba(30,40,50,0) 70%), linear-gradient(160deg, #1b2530 0%, #161b21 55%, #1b1a1c 100%)"
      : PRESET_GRADIENTS[presetTone];

  return (
    <aside className="flex w-full lg:w-[322px] shrink-0 self-start flex-col gap-2.5 font-sans">
      {/* Create / Edit Video Tabs */}
      <div className="flex h-9 items-center gap-5 px-0.5">
        <button
          type="button"
          onClick={() => setTab("create")}
          className={cn(
            "text-[16px] font-semibold transition-colors cursor-pointer",
            tab === "create" ? "text-ink" : "text-[#92949b] hover:text-ink",
          )}
        >
          Create Video
        </button>
        <button
          type="button"
          onClick={() => setTab("edit")}
          className={cn(
            "text-[16px] font-semibold transition-colors cursor-pointer",
            tab === "edit" ? "text-ink" : "text-[#92949b] hover:text-ink",
          )}
        >
          Edit Video
        </button>
      </div>

      {/* Selected Preset Card */}
      <div
        className="relative flex h-[120px] flex-col justify-end rounded-[12px] border border-[#2b2d33] p-4 overflow-hidden"
        style={{ background: presetBg }}
      >
        <Link
          href="/video/create"
          className="absolute top-3.5 right-3.5 inline-flex h-[30px] items-center gap-1.5 rounded-[9px] bg-[#141518]/80 px-3 text-[13px] font-medium text-ink hover:bg-[#141518] transition-colors"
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
      <div className="grid grid-cols-2 gap-2.5">
        {(["Start frame", "End frame"] as const).map((label) => (
          <button
            key={label}
            type="button"
            className="relative flex h-[122px] flex-col items-center rounded-[12px] border border-dashed border-[#383a41] bg-[#1b1c20] px-2 pt-[30px] text-[14px] text-body hover:border-body/40 hover:bg-[#202126] transition-colors cursor-pointer"
          >
            <span className="absolute top-3 right-3 text-[11px] text-faint">
              Optional
            </span>
            <span className="flex size-[30px] items-center justify-center rounded-[8px] bg-[#26282d] text-[#9a9da4]">
              <ImageIcon className="size-[15px]" />
            </span>
            <span className="mt-2.5">{label}</span>
          </button>
        ))}
      </div>

      {/* Prompt Card */}
      <div className="flex h-[177px] flex-col rounded-[12px] border border-line bg-surface p-3">
        <label
          htmlFor="openstudio-prompt"
          className="mb-1.5 block text-[13px] leading-[18px] text-[#8f9198]"
        >
          Prompt
        </label>
        <Textarea
          id="openstudio-prompt"
          value={prompt}
          onChange={(e) => setPrompt(e.target.value)}
          placeholder={CREATE_PROMPT_PLACEHOLDER}
          rows={3}
          className="min-h-0 flex-1 resize-none border-0 bg-transparent p-0 text-[14px] leading-[1.55] text-ink placeholder:text-[#7d8087] shadow-none focus-visible:ring-0 focus-visible:ring-offset-0"
        />
        <div className="mt-auto flex flex-wrap gap-[7px]">
          <button
            type="button"
            onClick={() => setEnhanceOn((prev) => !prev)}
            className="cursor-pointer"
          >
            <Badge
              variant="ghost"
              className={cn(
                "h-[30px] gap-1.5 rounded-[9px] px-2.5 text-[13px] font-semibold text-ink",
                !enhanceOn && "opacity-60",
              )}
            >
              <Sparkles className={enhanceOn ? "text-accent" : "text-body"} />
              {enhanceOn ? "Enhance on" : "Enhance off"}
            </Badge>
          </button>
          <Badge
            variant="ghost"
            className="h-[30px] gap-1.5 rounded-[9px] px-2.5 text-[13px] font-semibold text-ink"
          >
            <Volume2 />
            {enhanceOn ? "On" : "Off"}
          </Badge>
          <Badge
            variant="ghost"
            className="h-[30px] gap-1.5 rounded-[9px] px-2.5 text-[13px] font-semibold text-ink"
          >
            @ Elements
          </Badge>
        </div>
      </div>

      {/* Model Row */}
      <button
        type="button"
        onClick={onModelClick}
        className="w-full rounded-[12px] border border-line bg-surface px-3.5 py-[9px] text-left hover:bg-surface-raised/50 transition-colors cursor-pointer"
      >
        <span className="block text-[12px] leading-[15px] text-[#8f9198]">Model</span>
        <span className="mt-1 flex items-center justify-between text-[15px] font-semibold leading-[19px] text-ink">
          {modelName}
          <ChevronRight className="size-4 text-body" />
        </span>
      </button>

      {/* Settings Badges */}
      <div className="grid grid-cols-3 gap-2">
        <Badge
          variant="ghost"
          className="h-10 w-full justify-start gap-1.5 rounded-[10px] bg-surface px-3.5 text-[14px] font-medium text-ink"
        >
          <Clock className="text-body" />
          8s
        </Badge>
        <Badge
          variant="ghost"
          className="h-10 w-full justify-start gap-1.5 rounded-[10px] bg-surface px-3.5 text-[14px] font-medium text-ink"
        >
          <RectangleHorizontal className="text-body" />
          16:9
        </Badge>
        <Badge
          variant="ghost"
          className="h-10 w-full justify-start gap-1.5 rounded-[10px] bg-surface px-3.5 text-[14px] font-medium text-ink"
        >
          <Diamond className="text-body" />
          1080p
        </Badge>
      </div>

      {/* Primary Generate Button */}
      <Button
        asChild
        variant="primary"
        size="lg"
        className="mt-0 w-full h-12 gap-1.5 rounded-[12px] text-[16px] font-bold shadow-[0_3px_0_0_#8fb000] active:translate-y-[2px] active:shadow-[0_1px_0_0_#8fb000]"
      >
        <Link href="/video/history">
          Generate
          <Sparkles className="size-4 fill-current" />
          30
        </Link>
      </Button>
    </aside>
  );
}
