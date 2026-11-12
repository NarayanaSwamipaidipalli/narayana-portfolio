"use client";

import dynamic from "next/dynamic";
import { ArrowUpRight, Images } from "lucide-react";
import { useState } from "react";
import { ResponsiveImage } from "@/components/ui/ResponsiveImage";
import { media, type Screenshot } from "@/content/media";
import { cn } from "@/lib/cn";

// Load the preview code only after someone opens a screenshot.
const ScreenshotPreview = dynamic(() => import("./ScreenshotPreview"), { ssr: false });

type Props = { name: string; screenshots: Screenshot[]; frame: "phone" | "browser"; className?: string };

export function ProjectGallery({ name, screenshots, frame, className }: Props) {
  const [selected, setSelected] = useState<number | null>(null);
  const phone = frame === "phone";

  return (
    <div className={cn("min-w-0 self-center", className)} data-gallery={frame}>
      <div className="mb-5 flex items-center justify-between gap-3">
        <p className="eyebrow flex items-center gap-2 text-fg-muted">
          <Images className="size-4" aria-hidden="true" />
          Inside the app
        </p>
        <span className="font-mono text-xs text-fg-muted">{String(screenshots.length).padStart(2, "0")} views</span>
      </div>
      <div className={cn(
        "-m-1 p-1",
        phone
          ? "grid auto-cols-[min(60vw,12rem)] grid-flow-col gap-4 overflow-x-auto pb-4 snap-x snap-mandatory sm:auto-cols-auto sm:grid-flow-row sm:grid-cols-3 sm:gap-3 sm:overflow-visible"
          : "grid grid-cols-1 gap-4 sm:grid-cols-2",
      )}>
        {screenshots.map((shot, index) => (
          <figure key={shot.asset} className="min-w-0 snap-center">
            <a
              href={media[shot.asset].variants.at(-1)!.src}
              onClick={(event) => { event.preventDefault(); setSelected(index); }}
              aria-label={`View ${name}: ${shot.label} fullscreen`}
              aria-haspopup="dialog"
              className={cn(
                "group/shot relative block overflow-hidden border border-line-strong bg-surface-solid shadow-xl transition-transform duration-300 hover:-translate-y-1 motion-reduce:transform-none",
                phone ? "rounded-[1.5rem] border-[5px] border-slate-800 pt-4 pb-1" : "rounded-xl",
              )}
            >
              {phone ? (
                <span aria-hidden="true" className="absolute top-1.5 left-1/2 h-1 w-8 -translate-x-1/2 rounded-full bg-slate-600" />
              ) : (
                <span aria-hidden="true" className="flex h-6 items-center gap-1 border-b border-line bg-bg-soft px-2.5">
                  {[0, 1, 2].map((dot) => <span key={dot} className="size-1 rounded-full bg-fg-muted/50" />)}
                  <span className="ml-auto font-mono text-[0.5rem] text-fg-muted">{shot.label}</span>
                </span>
              )}
              <ResponsiveImage
                asset={shot.asset}
                alt={shot.alt}
                sizes={phone ? "(min-width: 1024px) 140px, (min-width: 640px) 28vw, 192px" : "(min-width: 1024px) 220px, (min-width: 640px) 42vw, 85vw"}
                className="block h-auto w-full"
              />
              <span aria-hidden="true" className="absolute right-2 bottom-2 grid size-7 place-items-center rounded-full bg-slate-950/85 text-white opacity-0 transition-opacity group-hover/shot:opacity-100 group-focus-visible/shot:opacity-100 pointer-coarse:opacity-100">
                <ArrowUpRight className="size-3.5" />
              </span>
            </a>
            <figcaption className="mt-3 text-center text-xs font-medium text-fg-soft">{shot.label}</figcaption>
          </figure>
        ))}
      </div>
      <p className="mt-5 text-xs/5 text-fg-muted">Select a screenshot to explore. Personal details concealed.</p>
      {selected !== null && (
        <ScreenshotPreview
          name={name}
          screenshots={screenshots}
          selected={selected}
          onSelect={setSelected}
          onClose={() => setSelected(null)}
        />
      )}
    </div>
  );
}
