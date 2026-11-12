"use client";

import { Check, Copy } from "lucide-react";
import { useEffect, useState } from "react";
import { iconButtonClass } from "@/lib/button";

type CopyState = "idle" | "copied" | "failed";

/** Copies `value` and reports the real outcome — success is never assumed. */
export function CopyButton({ value, label }: { value: string; label: string }) {
  const [state, setState] = useState<CopyState>("idle");

  useEffect(() => {
    if (state === "idle") return;
    const timer = window.setTimeout(() => setState("idle"), 2400);
    return () => window.clearTimeout(timer);
  }, [state]);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(value);
      setState("copied");
    } catch {
      setState("failed");
    }
  };

  return (
    <>
      <button type="button" onClick={copy} className={iconButtonClass} aria-label={`Copy ${label}`} title={`Copy ${label}`}>
        {state === "copied" ? (
          <Check className="size-4 text-tone-done" aria-hidden="true" />
        ) : (
          <Copy className="size-4" aria-hidden="true" />
        )}
      </button>
      <span role="status" className="sr-only">
        {state === "copied" ? `${label} copied to clipboard` : ""}
        {state === "failed" ? `Could not copy. Please select the ${label} and copy it manually.` : ""}
      </span>
    </>
  );
}
