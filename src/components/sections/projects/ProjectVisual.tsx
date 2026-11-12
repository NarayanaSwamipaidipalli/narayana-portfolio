import Image from "next/image";
import type { Project } from "@/content/projects";
import { cn } from "@/lib/cn";

type ProjectVisualProps = {
  project: Project;
  className?: string;
  accent?: "blue" | "violet";
  /** "bare" drops the device frame — used by the compact card where space is tight. */
  variant?: "framed" | "bare";
};

/**
 * Project artwork. When `project.image` is set, the real screenshot is shown
 * inside the device frame. Until then this renders an honest, clearly
 * labelled placeholder — never an invented screenshot.
 */
export function ProjectVisual({ project, className, accent = "blue", variant = "framed" }: ProjectVisualProps) {
  const Icon = project.icon;
  const isPhone = project.frame === "phone";

  const placeholder = (
    <div className="flex h-full flex-col items-center justify-center gap-3 px-3 text-center">
      <span className="grid size-12 shrink-0 place-items-center rounded-2xl bg-[linear-gradient(135deg,#2563eb,#7c3aed)] text-white shadow-[0_12px_28px_-10px_var(--glow-blue)]">
        <Icon className="size-6" aria-hidden="true" />
      </span>
      {/* The name only appears when the frame is wide enough to hold it on one or two lines. */}
      <span className="hidden text-sm font-semibold tracking-tight text-fg @min-[11rem]:block">{project.name}</span>
      <span className="font-mono text-[0.6875rem] leading-relaxed tracking-wide text-fg-muted">
        Screenshot coming soon
      </span>
    </div>
  );

  const content = project.image ? (
    <Image
      src={project.image.src}
      alt={project.image.alt}
      width={project.image.width}
      height={project.image.height}
      sizes={isPhone ? "(min-width: 64rem) 260px, 45vw" : "(min-width: 64rem) 440px, 85vw"}
      className="size-full object-cover object-top"
    />
  ) : (
    placeholder
  );

  const frameMotion =
    "transition-transform duration-500 ease-out-expo group-hover:-translate-y-1.5 motion-reduce:transform-none";

  return (
    <div
      className={cn(
        "relative isolate grid place-items-center overflow-hidden rounded-2xl border border-line bg-bg-soft",
        className,
      )}
    >
      <div aria-hidden="true" className="bg-grid absolute inset-0 -z-10 opacity-70" />
      <div
        aria-hidden="true"
        className={cn(
          "absolute -z-10 size-[130%] opacity-60 transition-opacity duration-500 group-hover:opacity-90",
          accent === "blue"
            ? "bg-[radial-gradient(closest-side,var(--glow-blue),transparent)]"
            : "bg-[radial-gradient(closest-side,var(--glow-violet),transparent)]",
        )}
      />

      {variant === "bare" ? (
        <div className="@container size-full">{content}</div>
      ) : isPhone ? (
        <div
          className={cn(
            "@container card-shadow relative aspect-[9/18.5] h-[86%] max-h-[33rem] overflow-hidden rounded-[1.75rem] border border-line-strong bg-surface-solid",
            frameMotion,
          )}
        >
          <span
            aria-hidden="true"
            className="absolute top-2.5 left-1/2 z-10 h-1.5 w-[28%] max-w-14 -translate-x-1/2 rounded-full bg-line-strong"
          />
          {content}
        </div>
      ) : (
        <div
          className={cn(
            "@container card-shadow relative flex aspect-[16/10.5] w-[86%] max-w-[34rem] flex-col overflow-hidden rounded-xl border border-line-strong bg-surface-solid",
            frameMotion,
          )}
        >
          <div aria-hidden="true" className="flex shrink-0 items-center gap-1.5 border-b border-line px-3 py-2.5">
            <span className="size-2 rounded-full bg-line-strong" />
            <span className="size-2 rounded-full bg-line-strong" />
            <span className="size-2 rounded-full bg-line-strong" />
            <span className="ml-2 h-4 flex-1 rounded-md bg-surface-2" />
          </div>
          <div className="min-h-0 flex-1">{content}</div>
        </div>
      )}
    </div>
  );
}
