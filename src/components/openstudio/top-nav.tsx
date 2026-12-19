"use client";

import * as React from "react";
import Link from "next/link";
import { LayoutGrid, Menu, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { SearchInput } from "@/components/openstudio/search-input";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { cn } from "@/lib/utils";

export interface TopNavProps {
  active?: "explore" | "video" | "image" | "audio";
}

const NAV_ITEMS = [
  { id: "explore", label: "Explore", href: "/explore" },
  { id: "video", label: "Video", href: "/video" },
  { id: "image", label: "Image", href: "/explore#tools" },
  { id: "audio", label: "Audio", href: "/explore#tools" },
] as const;

export function TopNav({ active = "explore" }: TopNavProps) {
  const [mobileOpen, setMobileOpen] = React.useState(false);

  return (
    <header className="sticky top-0 z-40 bg-ground/95 backdrop-blur-sm">
      <div className="flex h-[56px] items-center justify-between gap-3 px-4">
        <div className="flex items-center gap-3 min-w-0">
          <Link
            href="/explore"
            className="flex items-center gap-2.5 shrink-0 mr-1 md:mr-2.5"
          >
            <span className="flex size-[30px] items-center justify-center rounded-[9px] bg-ink">
              <svg
                viewBox="0 0 24 24"
                width="18"
                height="18"
                fill="none"
                stroke="#0a0a0b"
                strokeWidth="2.4"
                aria-hidden="true"
              >
                <circle cx="12" cy="12" r="8" />
                <circle cx="12" cy="12" r="2.6" fill="#0a0a0b" />
              </svg>
            </span>
            <span className="font-sans text-[16px] font-semibold text-ink tracking-tight">
              OpenStudio
            </span>
          </Link>

          <nav className="hidden md:flex items-center gap-1" aria-label="Primary">
            {NAV_ITEMS.map((item) => {
              const isActive = active === item.id;
              return (
                <Link
                  key={item.id}
                  href={item.href}
                  className={cn(
                    "rounded-[9px] px-3.5 py-2 font-sans text-[14px] font-medium transition-colors",
                    isActive
                      ? "bg-surface-raised text-ink"
                      : "text-body hover:text-ink hover:bg-surface/70",
                  )}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>
        </div>

        <div className="flex items-center gap-3">
          <SearchInput
            placeholder="Search"
            shortcut="⌘K"
            className="hidden sm:flex w-[200px] lg:w-[216px]"
          />

          <Button asChild variant="soft" size="default" className="hidden sm:inline-flex">
            <Link href="/video/history">
              <LayoutGrid className="size-3.5" />
              Assets
            </Link>
          </Button>

          <Avatar
            className="size-[38px]"
            style={{
              boxShadow: "0 0 0 2px var(--color-ground), 0 0 0 3.5px var(--color-accent)",
            }}
          >
            <AvatarFallback>F</AvatarFallback>
          </Avatar>

          <Button
            variant="soft"
            size="icon"
            className="md:hidden size-9"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
          >
            {mobileOpen ? <X className="size-4" /> : <Menu className="size-4" />}
          </Button>
        </div>
      </div>

      {mobileOpen && (
        <div className="border-t border-line bg-panel px-4 py-3 md:hidden flex flex-col gap-3">
          <SearchInput placeholder="Search" shortcut="⌘K" className="w-full" />
          <nav className="flex flex-wrap gap-1.5" aria-label="Mobile">
            {NAV_ITEMS.map((item) => (
              <Link
                key={item.id}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className={cn(
                  "rounded-[9px] px-3.5 py-2 font-sans text-[14px] font-medium transition-colors",
                  active === item.id
                    ? "bg-surface-raised text-ink"
                    : "text-body hover:text-ink hover:bg-surface",
                )}
              >
                {item.label}
              </Link>
            ))}
            <Link
              href="/video/history"
              onClick={() => setMobileOpen(false)}
              className="inline-flex items-center gap-1.5 rounded-[9px] border border-line bg-surface px-3.5 py-2 text-[14px] font-medium text-ink"
            >
              <LayoutGrid className="size-3.5" />
              Assets
            </Link>
          </nav>
        </div>
      )}
    </header>
  );
}
