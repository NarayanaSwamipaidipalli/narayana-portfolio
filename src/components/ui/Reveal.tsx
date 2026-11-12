"use client";

import { useEffect, useRef } from "react";
import { duration, ease } from "@/lib/motion";

type RevealProps = {
  children: React.ReactNode;
  className?: string;
  /** Seconds. Keep staggers short so content is never held back. */
  delay?: number;
};

/** Subtle one-time fade/slide as content enters the viewport. */
export function Reveal({ children, className, delay = 0 }: RevealProps) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const element = ref.current;
    if (!element) return;
    const observer = new IntersectionObserver((entries) => {
      if (entries.some((entry) => entry.isIntersecting)) {
        element.dataset.visible = "true";
        observer.disconnect();
      }
    }, { rootMargin: "0px 0px -12% 0px" });
    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      data-reveal
      className={className}
      style={{
        transitionDuration: `${duration.reveal}s`,
        transitionDelay: `${delay}s`,
        transitionTimingFunction: `cubic-bezier(${ease.out.join(",")})`,
      }}
    >
      {children}
    </div>
  );
}
