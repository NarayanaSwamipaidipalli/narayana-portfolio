import { GraduationCap, MapPin } from "lucide-react";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { education } from "@/content/education";
import { cn } from "@/lib/cn";

const TOTAL_YEARS = 4;
const CURRENT_YEAR = 3;

const stateLabel = { past: "Completed", current: "Current", future: "Upcoming" } as const;

export function Education() {
  return (
    <section id="education" aria-labelledby="education-title" className="relative py-24 sm:py-32">
      <div className="container-page">
        <Reveal>
          <SectionHeading
            id="education-title"
            index="04"
            eyebrow="Education"
            title="Where I'm studying."
          />
        </Reveal>

        <div className="mt-12 grid grid-cols-1 gap-10 lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)] lg:items-center lg:gap-16">
          {/* Timeline */}
          <Reveal>
            <ol className="relative ml-2 space-y-10 pl-10 before:absolute before:top-2 before:bottom-2 before:left-0 before:w-px before:bg-[linear-gradient(to_bottom,var(--blue),var(--violet)_50%,var(--line-strong)_50%)]">
              {education.milestones.map((milestone) => (
                <li key={milestone.year} className="relative">
                  <span
                    aria-hidden="true"
                    className={cn(
                      "absolute top-1 -left-10 size-4 -translate-x-[calc(50%-0.5px)] rounded-full border-2",
                      milestone.state === "past" && "border-blue bg-blue",
                      milestone.state === "current" &&
                        "border-violet bg-bg shadow-[0_0_0_5px_color-mix(in_srgb,var(--violet)_22%,transparent)]",
                      milestone.state === "future" && "border-line-strong bg-bg",
                    )}
                  />
                  <p
                    className={cn(
                      "eyebrow",
                      milestone.state === "current" ? "text-violet" : milestone.state === "past" ? "text-blue" : "text-fg-muted",
                    )}
                  >
                    {milestone.year}
                    <span className="sr-only"> — {stateLabel[milestone.state]}</span>
                  </p>
                  <p
                    className={cn(
                      "mt-2 text-base/7",
                      milestone.state === "future" ? "text-fg-muted" : "text-fg-soft",
                      milestone.state === "current" && "font-medium text-fg",
                    )}
                  >
                    {milestone.label}
                  </p>
                </li>
              ))}
            </ol>
          </Reveal>

          {/* Degree card */}
          <Reveal delay={0.1}>
            <article className="glass card-shadow rounded-3xl p-6 sm:p-8">
              <div className="flex flex-wrap items-center justify-between gap-4">
                <span className="grid size-12 place-items-center rounded-2xl bg-[linear-gradient(135deg,#2563eb,#7c3aed)] text-white">
                  <GraduationCap className="size-6" aria-hidden="true" />
                </span>
                <p className="rounded-full border border-line bg-surface-2 px-3.5 py-1.5 font-mono text-xs tracking-wide text-fg-soft">
                  {education.period}
                </p>
              </div>

              <h3 className="mt-6 text-2xl leading-tight font-semibold tracking-[-0.02em] text-fg sm:text-[1.75rem]">
                {education.degree}
              </h3>
              <p className="mt-3 text-base/7 text-fg-soft">{education.institution}</p>
              <p className="mt-1 inline-flex items-center gap-1.5 text-sm text-fg-muted">
                <MapPin className="size-4" aria-hidden="true" />
                {education.city}
              </p>

              <div className="mt-8 border-t border-line pt-6">
                <div className="flex items-baseline justify-between gap-4">
                  <p className="text-sm text-fg-muted">
                    Currently: <span className="font-semibold text-fg">{education.current}</span>
                  </p>
                  <p className="font-mono text-xs text-fg-muted">
                    Year {CURRENT_YEAR} of {TOTAL_YEARS}
                  </p>
                </div>
                <div aria-hidden="true" className="mt-3 grid grid-cols-4 gap-1.5">
                  {Array.from({ length: TOTAL_YEARS }, (_, i) => i + 1).map((year) => (
                    <span
                      key={year}
                      className={cn(
                        "h-1.5 rounded-full",
                        year < CURRENT_YEAR && "bg-blue",
                        year === CURRENT_YEAR && "bg-[linear-gradient(90deg,var(--blue),var(--violet))]",
                        year > CURRENT_YEAR && "bg-surface-2",
                      )}
                    />
                  ))}
                </div>
                <div className="mt-2.5 flex justify-between font-mono text-xs text-fg-muted">
                  <span>2024</span>
                  <span>Graduating {education.graduation}</span>
                </div>
              </div>
            </article>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
