"use client";

import { Pause, Play } from "lucide-react";
import { AnimatePresence } from "motion/react";
import * as m from "motion/react-m";
import { useEffect, useState } from "react";
import { site } from "@/content/site";
import { usePrefersReducedMotion } from "@/hooks/usePrefersReducedMotion";
import { duration, ease } from "@/lib/motion";

const INTERVAL_MS = 2600;
const roles = site.roles;

/**
 * Cycles through the three roles. Accessibility decisions:
 *  - Screen readers get the full, static list (the animation is aria-hidden).
 *  - Auto-updating content has a pause control (WCAG 2.2.2).
 *  - With reduced motion the roles are simply listed, no rotation at all.
 */
export function RoleRotator() {
  const reduceMotion = usePrefersReducedMotion();
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const running = !paused && !reduceMotion;

  useEffect(() => {
    if (!running) return;
    const timer = window.setInterval(() => setIndex((current) => (current + 1) % roles.length), INTERVAL_MS);
    return () => window.clearInterval(timer);
  }, [running]);

  const dot = (
    <span
      aria-hidden="true"
      className="size-2 shrink-0 rounded-full bg-[linear-gradient(135deg,var(--blue),var(--violet))]"
    />
  );

  if (reduceMotion) {
    return (
      <p className="inline-flex flex-wrap items-center gap-x-2.5 gap-y-1 rounded-2xl border border-line bg-surface px-4 py-2 font-mono text-[0.8125rem] text-fg-soft">
        {dot}
        {roles.join(" · ")}
      </p>
    );
  }

  return (
    <div className="inline-flex items-center rounded-full border border-line bg-surface py-0.5 pr-0.5 pl-4 backdrop-blur-md">
      <p className="flex items-center gap-2.5 font-mono text-[0.8125rem] text-fg-soft">
        {dot}
        <span className="sr-only">{roles.join(", ")}</span>
        <span aria-hidden="true" className="relative inline-grid overflow-hidden py-1">
          {/* Invisible copies reserve the widest label so nothing shifts. */}
          {roles.map((role) => (
            <span key={role} className="invisible col-start-1 row-start-1 whitespace-nowrap">
              {role}
            </span>
          ))}
          <AnimatePresence initial={false}>
            <m.span
              key={roles[index]}
              className="col-start-1 row-start-1 whitespace-nowrap"
              initial={{ y: "110%", opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: "-110%", opacity: 0 }}
              transition={{ duration: duration.base + 0.1, ease: ease.out }}
            >
              {roles[index]}
            </m.span>
          </AnimatePresence>
        </span>
      </p>
      <button
        type="button"
        onClick={() => setPaused((value) => !value)}
        aria-label={paused ? "Resume role animation" : "Pause role animation"}
        title={paused ? "Resume" : "Pause"}
        className="ml-1 inline-flex size-11 cursor-pointer items-center justify-center rounded-full text-fg-muted transition-colors duration-200 hover:bg-surface-2 hover:text-fg"
      >
        {paused ? <Play className="size-3.5" aria-hidden="true" /> : <Pause className="size-3.5" aria-hidden="true" />}
      </button>
    </div>
  );
}
