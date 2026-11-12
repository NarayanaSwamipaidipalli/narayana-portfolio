"use client";

import { cn } from "@/lib/cn";

type SpotlightCardProps = {
  as?: "div" | "li" | "article";
  className?: string;
  children: React.ReactNode;
};

/**
 * Card with a soft highlight that follows the mouse (see `.spotlight` in
 * globals.css). Pointer position is written straight to CSS variables, so
 * moving the cursor never re-renders React. Touch input is ignored.
 */
export function SpotlightCard({ as: Tag = "div", className, children }: SpotlightCardProps) {
  const onPointerMove = (event: React.PointerEvent<HTMLElement>) => {
    if (event.pointerType !== "mouse") return;
    const target = event.currentTarget;
    const rect = target.getBoundingClientRect();
    target.style.setProperty("--spot-x", `${event.clientX - rect.left}px`);
    target.style.setProperty("--spot-y", `${event.clientY - rect.top}px`);
  };

  return (
    <Tag onPointerMove={onPointerMove} className={cn("spotlight", className)}>
      {children}
    </Tag>
  );
}
