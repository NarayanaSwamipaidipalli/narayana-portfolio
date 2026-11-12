import type { Metadata } from "next";
import { ArrowLeft } from "lucide-react";
import { buttonClass } from "@/lib/button";

export const metadata: Metadata = {
  title: "Page not found",
  robots: { index: false, follow: false },
};

export default function NotFound() {
  return (
    <main id="main" className="relative isolate grid min-h-dvh place-items-center overflow-hidden px-4 py-24">
      <div
        aria-hidden="true"
        className="bg-grid absolute inset-0 -z-10 [mask-image:radial-gradient(ellipse_70%_60%_at_50%_40%,#000_20%,transparent_100%)]"
      />
      <div className="text-center">
        <p className="eyebrow text-blue">Error 404</p>
        <h1 className="mt-4 text-[clamp(2.25rem,1.5rem+3vw,3.5rem)] leading-[1.08] font-semibold tracking-[-0.03em] text-fg">
          This page doesn&apos;t exist.
        </h1>
        <p className="mx-auto mt-4 max-w-md text-base/7 text-fg-muted">
          The link may be out of date. Everything on this site lives on the home page.
        </p>
        {/* Plain anchor: a full reload is fine here and works on any static host. */}
        {/* eslint-disable-next-line @next/next/no-html-link-for-pages */}
        <a href="/" className={buttonClass("primary", "lg", "mt-8")}>
          <ArrowLeft className="size-4" aria-hidden="true" />
          Back to home
        </a>
      </div>
    </main>
  );
}
