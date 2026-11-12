"use client";

import { useEffect, useState } from "react";

/**
 * Tracks which section crosses a thin band just above the middle of the
 * viewport. `aliases` maps sections that have no nav entry onto one that does.
 */
export function useActiveSection(
  ids: readonly string[],
  aliases: Readonly<Record<string, string>> = {},
): string {
  const [active, setActive] = useState(ids[0] ?? "");

  useEffect(() => {
    const targets = [...ids, ...Object.keys(aliases)]
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null);
    if (targets.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            const id = entry.target.id;
            setActive(aliases[id] ?? id);
          }
        }
      },
      { rootMargin: "-40% 0px -55% 0px", threshold: 0 },
    );

    targets.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [ids, aliases]);

  return active;
}
