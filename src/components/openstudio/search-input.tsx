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
        "relative flex h-10 min-w-[200px] items-center rounded-[10px] border border-line bg-surface text-faint focus-within:border-accent/60 transition-colors",
        className,
      )}
    >
      <Search className="pointer-events-none absolute left-3 size-3.5 text-faint" />
      <Input
        value={value}
        onChange={(e) => onChange?.(e.target.value)}
        placeholder={placeholder}
        className="h-full w-full border-0 bg-transparent pl-9 pr-11 text-[14px] text-ink placeholder:text-faint shadow-none focus-visible:ring-0 focus-visible:ring-offset-0"
      />
      {showClear ? (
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
        <kbd className="pointer-events-none absolute right-2.5 rounded-[6px] border border-line bg-surface-raised px-1.5 py-0.5 font-sans text-[11px] text-body leading-none">
          {shortcut}
        </kbd>
      ) : null}
    </div>
  );
}
