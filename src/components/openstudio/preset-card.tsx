import * as React from "react";
import { PRESET_GRADIENTS, type PresetTone } from "@/components/openstudio/data";
import { cn } from "@/lib/utils";

export interface PresetCardProps {
  tone?: PresetTone;
  selected?: boolean;
  label: string;
  className?: string;
  onClick?: () => void;
}

export function PresetCard({
  tone = "general",
  selected = false,
  label,
  className,
  onClick,
}: PresetCardProps) {
  const sharedClass = cn(
    "group relative block w-full h-full min-h-[200px] overflow-hidden rounded-[14px] text-left transition-transform duration-200 hover:scale-[1.01] cursor-pointer",
    className,
  );

  const style: React.CSSProperties = {
    background: PRESET_GRADIENTS[tone],
    boxShadow: selected ? "inset 0 0 0 2px var(--color-accent)" : undefined,
  };

  const inner = (
    <span
      className="absolute bottom-[15px] left-[14px] font-display text-[19px] font-bold uppercase tracking-[0.02em] text-white leading-none"
      style={{ textShadow: "0 1px 8px rgba(0,0,0,0.5)" }}
    >
      {label}
    </span>
  );

  if (onClick) {
    return (
      <button type="button" onClick={onClick} className={sharedClass} style={style}>
        {inner}
      </button>
    );
  }

  return (
    <div className={sharedClass} style={style}>
      {inner}
    </div>
  );
}
