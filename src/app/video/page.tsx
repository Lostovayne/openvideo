import Link from "next/link";
import { BookOpen, History, LayoutGrid, Play } from "lucide-react";
import { TopNav } from "@/components/openstudio/top-nav";
import { CreatePanel } from "@/components/openstudio/create-panel";
import { Button } from "@/components/ui/button";

export default function VideoCreatePage() {
  return (
    <div className="min-h-screen bg-ground text-ink font-sans">
      <TopNav active="video" />

      <div className="mt-1.5 flex flex-col gap-4 px-4 pb-4 lg:grid lg:grid-cols-[340px_1fr] lg:items-start">
        <CreatePanel />

        <main className="min-h-[790px] rounded-[14px] border border-line bg-panel px-[22px] py-[18px]">
          <div className="flex flex-wrap items-center gap-2">
            <Button asChild variant="ghost" size="default">
              <Link href="/video/history">
                <History className="size-3.5" />
                History
              </Link>
            </Button>
            <Button asChild variant="soft" size="default">
              <Link href="/video">
                <BookOpen className="size-3.5" />
                How it works
              </Link>
            </Button>
          </div>

          <h1 className="mt-14 font-display text-[36px] sm:text-[46px] font-bold uppercase leading-[1.05] text-ink tracking-[0.01em]">
            Make videos in one click
          </h1>
          <p className="mt-2.5 text-[14px] text-body">
            250+ presets for camera control, framing, and high-quality VFX – or use the general preset for manual control.
          </p>

          <section className="mt-10 grid grid-cols-1 gap-7 md:grid-cols-3">
            {/* Step 1 */}
            <div>
              <div className="relative flex h-[290px] flex-col items-center justify-center gap-2.5 overflow-hidden rounded-[14px] border border-dashed border-line bg-surface text-center">
                <LayoutGrid className="size-[26px] text-body" strokeWidth={1.6} />
                <span className="font-display text-[16px] font-bold uppercase tracking-[0.02em] text-ink">
                  UPLOAD IMAGE
                </span>
                <span className="text-[13px] text-faint">
                  or paste from clipboard
                </span>
                <span
                  aria-hidden="true"
                  className="absolute -bottom-[26px] left-6 h-[86px] w-[150px] -rotate-6 rounded-[10px] border-2 border-accent"
                  style={{
                    background: "linear-gradient(135deg, #e83e7d, #7a4be8)",
                  }}
                />
              </div>
              <h3 className="mt-4 font-display text-[16px] font-bold uppercase text-ink tracking-[0.02em]">
                Add image
              </h3>
              <p className="mt-1.5 text-[14px] leading-[1.5] text-body">
                Upload or generate an image to start your animation
              </p>
            </div>

            {/* Step 2 */}
            <div>
              <Link
                href="/video/presets"
                className="flex h-[290px] items-center justify-center rounded-[14px] bg-surface hover:bg-surface-raised/60 transition-colors"
              >
                <div className="flex items-center gap-3.5">
                  <span
                    className="h-[170px] w-[96px] rounded-[12px]"
                    style={{
                      background: "linear-gradient(180deg, #3a3f47, #17181d)",
                    }}
                  />
                  <span
                    className="h-[205px] w-[96px] rounded-[12px] border-2 border-accent"
                    style={{
                      background: "linear-gradient(180deg, #b9d9a8, #39543a)",
                    }}
                  />
                  <span
                    className="h-[170px] w-[96px] rounded-[12px]"
                    style={{
                      background: "linear-gradient(180deg, #3a3f47, #17181d)",
                    }}
                  />
                </div>
              </Link>
              <h3 className="mt-4 font-display text-[16px] font-bold uppercase text-ink tracking-[0.02em]">
                Choose preset
              </h3>
              <p className="mt-1.5 text-[14px] leading-[1.5] text-body">
                Pick a preset to control your image movement
              </p>
            </div>

            {/* Step 3 */}
            <div>
              <Link
                href="/video/details"
                className="group flex h-[290px] items-center justify-center rounded-[14px] bg-surface hover:bg-surface-raised/60 transition-colors"
              >
                <div
                  className="flex h-[190px] w-[82%] items-center justify-center rounded-[14px] border-2 border-ink"
                  style={{
                    background:
                      "linear-gradient(135deg, #e83e5b, #f5a23e 65%, #2a3a8f)",
                  }}
                >
                  <span className="flex size-[54px] items-center justify-center rounded-full bg-[#0a0a0b]/55 text-white transition-transform group-hover:scale-105">
                    <Play className="size-4 fill-white translate-x-[1px]" />
                  </span>
                </div>
              </Link>
              <h3 className="mt-4 font-display text-[16px] font-bold uppercase text-ink tracking-[0.02em]">
                Get video
              </h3>
              <p className="mt-1.5 text-[14px] leading-[1.5] text-body">
                Click generate to create your final animated video!
              </p>
            </div>
          </section>
        </main>
      </div>
    </div>
  );
}
