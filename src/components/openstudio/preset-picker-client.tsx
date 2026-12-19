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
    <div className="mt-1.5 flex flex-col gap-4 px-4 pb-4 lg:grid lg:grid-cols-[340px_1fr] lg:items-start">
      <CreatePanel
        presetName={activePreset.label.toUpperCase()}
        presetTone={activePreset.tone}
        modelName={selectedModel}
      />

      <main className="min-h-[790px] rounded-[14px] border border-line bg-panel px-[18px] py-4">
        <div className="flex flex-wrap items-center gap-3.5">
          {MODEL_TABS.map((model) => {
            const isActive = selectedModel === model.name;
            return (
              <button
                key={model.name}
                type="button"
                onClick={() => setSelectedModel(model.name)}
                className={cn(
                  "inline-flex items-center gap-[7px] text-[14px] font-medium transition-colors cursor-pointer",
                  isActive ? "text-ink" : "text-body hover:text-ink",
                )}
              >
                {model.name}
                {model.isNew && (
                  <Badge variant="lime" size="sm" className="h-[22px] px-2">
                    NEW
                  </Badge>
                )}
              </button>
            );
          })}

          <div className="flex-1 min-w-0" />

          <SearchInput
            placeholder="Search presets"
            value={query}
            onChange={setQuery}
            showClear
            className="w-full sm:w-[216px]"
          />
        </div>

        <section className="mt-4 grid grid-cols-2 gap-3.5 sm:grid-cols-3 md:grid-cols-4 xl:grid-cols-5">
          {filteredPresets.map((preset) => (
            <div key={preset.tone} className="h-[238px]">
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
