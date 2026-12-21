"use client";

import * as React from "react";
import { useSearchParams } from "next/navigation";
import { CreatePanel } from "@/components/openstudio/create-panel";
import { PresetCard } from "@/components/openstudio/preset-card";
import { SearchInput } from "@/components/openstudio/search-input";
import { Badge } from "@/components/ui/badge";
import {
  ALL_PRESETS,
  MODEL_TABS,
  type PresetTone,
} from "@/components/openstudio/data";
import { X } from "lucide-react";
import { cn } from "@/lib/utils";

export function PresetPickerClient() {
  const searchParams = useSearchParams();
  const initialTone = (searchParams.get("preset") as PresetTone) || "general";
  const matchedPreset =
    ALL_PRESETS.find((p) => p.tone === initialTone) ?? ALL_PRESETS[0];

  const [selectedModel, setSelectedModel] = React.useState("Aurora 2.0");
  const [selectedTone, setSelectedTone] = React.useState<PresetTone>(
    matchedPreset.tone,
  );
  const [query, setQuery] = React.useState("");

  const activePreset =
    ALL_PRESETS.find((p) => p.tone === selectedTone) ?? ALL_PRESETS[0];

  const filteredPresets = ALL_PRESETS.filter((preset) => {
    const matchesModel = preset.models.includes(selectedModel);
    const matchesQuery =
      query.trim() === "" ||
      preset.label.toLowerCase().includes(query.trim().toLowerCase());
    return matchesModel && matchesQuery;
  });

  return (
    <div className="mt-1 flex flex-col gap-4 px-4 pb-4 lg:grid lg:h-[calc(100dvh-64px)] lg:grid-cols-[322px_1fr] lg:items-stretch lg:gap-3">
      <CreatePanel
        presetName={activePreset.label.toUpperCase()}
        presetTone={activePreset.tone}
        modelName={selectedModel}
      />

      <main className="flex min-h-[600px] flex-col overflow-hidden rounded-[14px] border border-line bg-panel px-[18px] pt-3 pb-0 lg:h-full lg:min-h-0">
        <div className="flex shrink-0 flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-x-[26px] gap-y-2">
            {MODEL_TABS.map((model) => {
              const isActive = selectedModel === model.name;
              return (
                <button
                  key={model.name}
                  type="button"
                  onClick={() => setSelectedModel(model.name)}
                  className={cn(
                    "inline-flex items-center gap-2.5 text-[14px] transition-colors cursor-pointer",
                    isActive
                      ? "font-semibold text-ink"
                      : "font-medium text-[#92949b] hover:text-ink",
                  )}
                >
                  {model.name}
                  {model.isNew && (
                    <Badge
                      variant="lime"
                      className="h-[18px] rounded-[6px] px-[7px] text-[10px] leading-none"
                    >
                      NEW
                    </Badge>
                  )}
                </button>
              );
            })}
          </div>

          <div className="flex items-center gap-2">
            <SearchInput
              placeholder="Search presets"
              value={query}
              onChange={setQuery}
              showClear
              className="w-full rounded-[10px] border-transparent bg-[#1b1c20] sm:w-[201px]"
            />
            <button
              type="button"
              aria-label="Close"
              className="flex size-9 shrink-0 items-center justify-center rounded-[10px] bg-[#1b1c20] text-ink hover:bg-[#25262b] transition-colors"
            >
              <X className="size-4" />
            </button>
          </div>
        </div>

        <section className="mt-4 grid min-h-0 flex-1 grid-cols-2 content-start gap-x-[10px] gap-y-[10px] overflow-y-auto [scrollbar-color:#2e3138_transparent] [scrollbar-width:thin] [&::-webkit-scrollbar]:w-1.5 [&::-webkit-scrollbar-thumb]:rounded-full [&::-webkit-scrollbar-thumb]:bg-[#2e3138] [&::-webkit-scrollbar-track]:bg-transparent sm:grid-cols-3 md:grid-cols-4 xl:grid-cols-5">
          {filteredPresets.map((preset) => (
            <div key={preset.tone} className="h-[274px]">
              <PresetCard
                tone={preset.tone}
                label={preset.label}
                selected={selectedTone === preset.tone}
                onClick={() => setSelectedTone(preset.tone)}
              />
            </div>
          ))}
        </section>

        {filteredPresets.length === 0 && (
          <div className="flex h-[240px] items-center justify-center text-[14px] text-faint">
            No presets match &ldquo;{query}&rdquo;.
          </div>
        )}
      </main>
    </div>
  );
}
