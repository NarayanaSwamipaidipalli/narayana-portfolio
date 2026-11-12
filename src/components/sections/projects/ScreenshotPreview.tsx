"use client";

import { ArrowLeft, ArrowRight, X } from "lucide-react";
import { useEffect, useId, useRef } from "react";
import { createPortal } from "react-dom";
import { ResponsiveImage } from "@/components/ui/ResponsiveImage";
import type { Screenshot } from "@/content/media";
import { iconButtonClass } from "@/lib/button";

type Props = {
  name: string;
  screenshots: Screenshot[];
  selected: number;
  onSelect: (index: number) => void;
  onClose: () => void;
};

export default function ScreenshotPreview({ name, screenshots, selected, onSelect, onClose }: Props) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const titleId = useId();
  const hintId = useId();
  const shot = screenshots[selected];

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    const opener = document.activeElement as HTMLElement | null;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    dialog.showModal();
    return () => {
      dialog.close();
      document.body.style.overflow = previousOverflow;
      if (opener?.isConnected) opener.focus({ preventScroll: true });
    };
  }, []);

  const previous = () => onSelect((selected - 1 + screenshots.length) % screenshots.length);
  const next = () => onSelect((selected + 1) % screenshots.length);

  return createPortal(
    <dialog
      ref={dialogRef}
      aria-labelledby={titleId}
      aria-describedby={hintId}
      className="fixed inset-0 m-0 h-dvh max-h-none w-full max-w-none border-0 bg-bg/95 p-3 text-fg backdrop-blur-xl backdrop:bg-black/80 sm:p-6"
      onCancel={(event) => { event.preventDefault(); onClose(); }}
      onClick={(event) => { if (event.target === event.currentTarget) onClose(); }}
      onKeyDown={(event) => {
        if (event.key === "Tab") {
          const buttons = Array.from(event.currentTarget.querySelectorAll<HTMLButtonElement>("button"));
          const first = buttons[0];
          const last = buttons[buttons.length - 1];
          if (event.shiftKey && document.activeElement === first) {
            event.preventDefault(); last?.focus();
          } else if (!event.shiftKey && document.activeElement === last) {
            event.preventDefault(); first?.focus();
          }
        }
        if (event.key === "ArrowLeft") { event.preventDefault(); previous(); }
        if (event.key === "ArrowRight") { event.preventDefault(); next(); }
      }}
    >
      <div className="pointer-events-none mx-auto flex h-full max-w-[100rem] flex-col gap-3 sm:gap-4">
        <div className="pointer-events-auto flex shrink-0 items-center justify-between gap-3 rounded-2xl border border-line bg-surface-solid px-4 py-2">
          <div className="min-w-0">
            <h2 id={titleId} className="text-sm font-semibold text-fg sm:text-base">{name}</h2>
            <p id={hintId} className="text-xs/5 text-fg-muted">Arrow keys to browse · Escape to close</p>
          </div>
          <button type="button" autoFocus onClick={onClose} className={iconButtonClass} aria-label="Close screenshot preview">
            <X className="size-5" aria-hidden="true" />
          </button>
        </div>
        <figure className="flex min-h-0 flex-1 flex-col gap-3">
          <div className="flex min-h-0 flex-1 items-center justify-center">
            <ResponsiveImage
              key={shot.asset}
              asset={shot.asset}
              alt={shot.alt}
              sizes="100vw"
              eager
              className="pointer-events-auto block h-auto max-h-[calc(100dvh-12rem)] w-auto max-w-full rounded-lg object-contain shadow-2xl"
            />
          </div>
          <figcaption className="pointer-events-auto flex shrink-0 items-center justify-center gap-4 rounded-2xl bg-surface-solid px-3 py-2">
            <button type="button" onClick={previous} className={iconButtonClass} aria-label="Previous screenshot">
              <ArrowLeft className="size-5" aria-hidden="true" />
            </button>
            <p role="status" aria-live="polite" aria-atomic="true" className="min-w-0 text-center text-sm text-fg-soft">
              {shot.label}<span className="ml-2 font-mono text-xs text-fg-muted">{selected + 1} / {screenshots.length}</span>
            </p>
            <button type="button" onClick={next} className={iconButtonClass} aria-label="Next screenshot">
              <ArrowRight className="size-5" aria-hidden="true" />
            </button>
          </figcaption>
        </figure>
      </div>
    </dialog>,
    document.body,
  );
}
