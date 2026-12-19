import * as React from "react";
import Link from "next/link";
import type { LucideIcon } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";

export interface ToolCardProps {
  hot?: boolean;
  icon: LucideIcon;
  title: string;
  desc: string;
  href: string;
}

export function ToolCard({ hot = false, icon: Icon, title, desc, href }: ToolCardProps) {
  return (
    <Link
      href={href}
      className={cn(
        "relative flex flex-col gap-1.5 rounded-[14px] border bg-panel p-[18px] text-left transition-colors hover:bg-surface/80",
        hot ? "border-accent" : "border-line hover:border-body/40",
      )}
    >
      {hot && (
        <Badge
          variant="lime"
          size="sm"
          className="absolute top-[14px] right-[14px] px-2 text-[11px] font-bold tracking-[0.02em]"
        >
          NEW
        </Badge>
      )}
      <Icon className="size-5 text-ink mb-0.5" strokeWidth={1.75} />
      <h3 className="font-sans text-[16px] font-semibold text-ink leading-snug">
        {title}
      </h3>
      <p className="font-sans text-[13px] text-faint leading-[1.45]">{desc}</p>
    </Link>
  );
}
