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
        "relative flex flex-col rounded-[14px] border bg-surface p-[17px] text-left transition-colors hover:bg-surface-raised/50",
        hot ? "border-accent" : "border-line hover:border-body/40",
      )}
    >
      {hot && (
        <Badge
          variant="lime"
          size="sm"
          className="absolute top-[18px] right-[18px] h-5 rounded-[8px] px-2 text-[11px] font-bold tracking-[0.02em]"
        >
          NEW
        </Badge>
      )}
      <Icon className="size-5 text-accent" strokeWidth={1.75} />
      <div className="mt-[22px]">
        <h3 className="font-sans text-[16px] font-semibold text-ink leading-[1.3]">
          {title}
        </h3>
        <p className="mt-0.5 font-sans text-[13px] text-faint leading-[1.4]">{desc}</p>
      </div>
    </Link>
  );
}
