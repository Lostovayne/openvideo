"use client";

import * as React from "react";
import { Search, X } from "lucide-react";
import { Input } from "@/components/ui/input";
import { cn } from "@/lib/utils";

export interface SearchInputProps {
  placeholder?: string;
  shortcut?: string;
  value?: string;
  onChange?: (value: string) => void;
  onClear?: () => void;
  className?: string;
  showClear?: boolean;
}

export function SearchInput({
  placeholder = "Search",
  shortcut,
  value,
  onChange,
  onClear,
  className,
  showClear = false,
}: SearchInputProps) {
  return (
    <div
      className={cn(
        "relative flex h-9 min-w-[200px] items-center rounded-[10px] border border-line bg-surface text-faint focus-within:border-accent/60 transition-colors",
        className,
      )}
    >
      <Search className="pointer-events-none absolute left-3 size-4 text-faint" />
      <Input
        value={value}
        onChange={(e) => onChange?.(e.target.value)}
        placeholder={placeholder}
        className={cn(
          "h-full w-full border-0 bg-transparent pl-9 text-[14px] text-ink placeholder:text-[#7d8087] shadow-none focus-visible:ring-0 focus-visible:ring-offset-0",
          showClear && value ? "pr-10" : shortcut ? "pr-[62px]" : "pr-3",
        )}
      />
      {showClear && value ? (
        <button
          type="button"
          onClick={() => {
            onChange?.("");
            onClear?.();
          }}
          aria-label="Clear search"
          className="absolute right-2.5 flex size-[22px] items-center justify-center rounded-[6px] border border-line bg-surface-raised text-body hover:text-ink transition-colors cursor-pointer"
        >
          <X className="size-3" />
        </button>
      ) : shortcut ? (
        <span className="pointer-events-none absolute right-[9px] flex items-center gap-[3px]">
          {Array.from(shortcut).map((key, index) => (
            <kbd
              key={`${key}-${index}`}
              className="flex size-5 items-center justify-center rounded-[5px] bg-surface-raised font-sans text-[11px] leading-none text-body"
            >
              {key}
            </kbd>
          ))}
        </span>
      ) : null}
    </div>
  );
}
