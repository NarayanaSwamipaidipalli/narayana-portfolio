import { ArrowUpRight, Download, FileText, Mail } from "lucide-react";
import { Reveal } from "@/components/ui/Reveal";
import { site } from "@/content/site";
import { buttonClass } from "@/lib/button";

/**
 * `available` is resolved at build time from the presence of
 * `public/resume.pdf` (see src/lib/resume.ts). Without the file the section
 * says so plainly instead of linking to a download that would 404.
 */
export function Resume({ available }: { available: boolean }) {
  const requestHref = `mailto:${site.email}?subject=${encodeURIComponent("Resume request")}`;

  return (
    <section id="resume" aria-labelledby="resume-title" className="relative py-12 sm:py-16">
      <div className="container-page">
        <Reveal>
          <div className="glass card-shadow relative isolate overflow-hidden rounded-[1.75rem] p-6 sm:p-10">
            <div
              aria-hidden="true"
              className="absolute -top-24 -right-24 -z-10 size-80 bg-[radial-gradient(closest-side,var(--glow-violet),transparent)]"
            />
            <div
              aria-hidden="true"
              className="absolute -bottom-32 -left-24 -z-10 size-80 bg-[radial-gradient(closest-side,var(--glow-blue),transparent)] opacity-70"
            />

            <div className="flex flex-col gap-8 lg:flex-row lg:items-center lg:justify-between">
              <div className="flex max-w-xl items-start gap-5">
                <span className="hidden size-12 shrink-0 place-items-center rounded-2xl border border-line bg-surface-2 text-blue sm:grid">
                  <FileText className="size-6" aria-hidden="true" />
                </span>
                <div>
                  <p className="eyebrow flex items-center gap-3 text-blue">
                    <span aria-hidden="true" className="text-fg-muted">
                      05
                    </span>
                    <span aria-hidden="true" className="h-px w-8 bg-line-strong" />
                    Resume
                  </p>
                  <h2
                    id="resume-title"
                    className="mt-4 text-[clamp(1.75rem,1.4rem+1.6vw,2.5rem)] leading-[1.1] font-semibold tracking-[-0.03em] text-fg"
                  >
                    Take a copy of my resume.
                  </h2>
                  <p className="mt-3 text-base/7 text-fg-muted">
                    A PDF summary of my education, skills and projects.
                  </p>
                </div>
              </div>

              {available ? (
                <div className="flex flex-wrap items-center gap-3">
                  <a href={site.resumePath} download={site.resumeFileName} className={buttonClass("primary", "lg")}>
                    <Download className="size-4" aria-hidden="true" />
                    Download Resume
                    <span className="font-mono text-xs opacity-85">PDF</span>
                  </a>
                  <a
                    href={site.resumePath}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={buttonClass("secondary", "lg")}
                  >
                    View in browser
                    <span className="sr-only">(opens in a new tab)</span>
                    <ArrowUpRight className="size-4" aria-hidden="true" />
                  </a>
                </div>
              ) : (
                <div className="flex flex-col gap-3 sm:items-start lg:items-end">
                  <div className="flex flex-wrap items-center gap-3">
                    <button
                      type="button"
                      aria-disabled="true"
                      aria-describedby="resume-status"
                      className={buttonClass("secondary", "lg")}
                    >
                      <Download className="size-4" aria-hidden="true" />
                      Download Resume
                    </button>
                    <a href={requestHref} className={buttonClass("primary", "lg")}>
                      <Mail className="size-4" aria-hidden="true" />
                      Request by email
                    </a>
                  </div>
                  <p id="resume-status" className="text-sm text-fg-muted">
                    The PDF isn&apos;t published here yet — you can request it by email.
                  </p>
                </div>
              )}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
