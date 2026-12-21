import Link from "next/link";
import { AudioWaveform, ChevronRight, Image, Scissors, Video } from "lucide-react";
import { TopNav } from "@/components/openstudio/top-nav";
import { ToolCard } from "@/components/openstudio/tool-card";
import { PresetCard } from "@/components/openstudio/preset-card";
import { Button } from "@/components/ui/button";
import { TRENDING_PRESETS } from "@/components/openstudio/data";

const HERO_ITEMS = [
  {
    gradient:
      "linear-gradient(135deg, #1b2f8f 0%, #5b2a8f 45%, #e83e7d 78%, #f5a23e 100%)",
    title: "Aurora 2.0 is here",
    desc: "Cinematic 1080p video with native audio, from a single prompt",
    cta: true,
  },
  {
    gradient: "linear-gradient(180deg, #f7c489, #e07b39 55%, #7a2430)",
    title: "Start and end frames",
    desc: "Pin the first and last shot, and let the model direct what happens between",
    cta: false,
  },
  {
    gradient: "linear-gradient(160deg, #bfe8ec, #4d9aa8 55%, #0d3542)",
    title: "250+ camera presets",
    desc: "Dolly zooms, FPV drones and bullet time, applied in one click",
    cta: false,
  },
];

const TOOLS = [
  {
    icon: Video,
    title: "Create Video",
    desc: "Turn a prompt or image into video",
    hot: true,
    href: "/video/create",
  },
  {
    icon: Scissors,
    title: "Edit Video",
    desc: "Restyle, extend or swap elements",
    hot: false,
    href: "/video/create",
  },
  {
    icon: Image,
    title: "Image",
    desc: "Generate stills to use as frames",
    hot: false,
    href: "/video/presets",
  },
  {
    icon: AudioWaveform,
    title: "Audio",
    desc: "Add voice, music and sound effects",
    hot: false,
    href: "/video/history",
  },
];

export default function ExplorePage() {
  return (
    <div className="min-h-screen bg-ground text-ink font-sans">
      <TopNav active="explore" />

      <main className="px-4 pb-5">
        {/* Hero */}
        <section className="mt-2 grid grid-cols-1 gap-4 md:grid-cols-3">
          {HERO_ITEMS.map((item) => (
            <div key={item.title}>
              <div
                className="relative h-[258px] overflow-hidden rounded-[14px]"
                style={{ background: item.gradient }}
              >
                {item.cta && (
                  <Button
                    asChild
                    variant="primary"
                    size="default"
                    className="absolute bottom-4 left-[17px] h-[35px] rounded-[10px] px-4 text-[14px] font-bold"
                  >
                    <Link href="/video">Try now</Link>
                  </Button>
                )}
              </div>
              <div className="mt-3.5">
                <h2 className="font-display text-[16px] font-bold uppercase leading-[1.05] text-ink tracking-[0.02em]">
                  {item.title}
                </h2>
                <p className="mt-1 text-[13px] text-body">{item.desc}</p>
              </div>
            </div>
          ))}
        </section>

        {/* Tools */}
        <section
          id="tools"
          className="mt-7 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4"
        >
          {TOOLS.map((tool) => (
            <ToolCard key={tool.title} {...tool} />
          ))}
        </section>

        {/* Trending presets */}
        <section className="mt-[30px]">
          <div className="mb-3.5 flex items-center justify-between">
            <h2 className="font-display text-[21px] font-bold uppercase leading-[1.05] text-ink tracking-[0.02em]">
              Trending presets
            </h2>
            <Link
              href="/video/presets"
              className="inline-flex items-center gap-1 text-[13px] text-body hover:text-ink transition-colors"
            >
              View all
              <ChevronRight className="size-3.5" />
            </Link>
          </div>
          <div className="grid grid-cols-2 gap-x-2.5 gap-y-4 sm:grid-cols-3 lg:grid-cols-6">
            {TRENDING_PRESETS.map((preset) => (
              <Link
                key={preset.tone}
                href={`/video/presets?preset=${preset.tone}`}
                className="block h-[290px]"
              >
                <PresetCard tone={preset.tone} label={preset.label} />
              </Link>
            ))}
          </div>
        </section>
      </main>
    </div>
  );
}
