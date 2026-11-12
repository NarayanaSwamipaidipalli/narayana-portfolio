import { CalendarCheck, GraduationCap, Layers, Lightbulb, MapPin } from "lucide-react";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { education } from "@/content/education";
import { site } from "@/content/site";
import { ResponsiveImage } from "@/components/ui/ResponsiveImage";

const facts = [
  { icon: GraduationCap, term: "Studying", detail: "B.Tech CSE — third year" },
  { icon: Layers, term: "Focus", detail: "Android & full-stack development" },
  { icon: Lightbulb, term: "Interested in", detail: "Software products & startups" },
  { icon: MapPin, term: "Based in", detail: site.location },
  { icon: CalendarCheck, term: "Graduating", detail: education.graduation },
];

export function About() {
  return (
    <section id="about" aria-labelledby="about-title" className="relative py-24 sm:py-32">
      <div className="container-page grid grid-cols-1 gap-12 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,0.85fr)] lg:gap-16">
        <Reveal>
          <SectionHeading
            id="about-title"
            index="01"
            eyebrow="About"
            title="A student developer who learns by building."
          />
          <div className="mt-8 max-w-[62ch] space-y-5 text-base/7 text-fg-soft sm:text-[1.0625rem]/8">
            <p>
              I&apos;m Narayana Swami, a third-year B.Tech Computer Science and Engineering student at{" "}
              {education.institution}, {education.city}. I like taking an idea from a rough sketch to
              software someone can actually use.
            </p>
            <p>
              My work sits in two places. On <strong className="font-semibold text-fg">Android</strong>, I
              build native apps that keep working offline — Aveno, my ebook and document reader, grew out of
              that. On the <strong className="font-semibold text-fg">web</strong>, I work across the stack:
              React and Next.js interfaces, NestJS APIs, and the databases and queues behind them, which is
              how Doxera, a PDF processing platform, took shape.
            </p>
            <p>
              I&apos;m drawn to software products and startups — finding a practical problem, building
              something focused that solves it, and improving it step by step. Every project is also a way
              to keep learning, and I carry what each one teaches me into the next.
            </p>
          </div>
        </Reveal>

        <Reveal delay={0.1} className="lg:pt-14">
          <aside aria-label="At a glance" className="glass card-shadow rounded-3xl p-6 sm:p-8">
            <div className="mb-6 flex flex-wrap items-center gap-4 border-b border-line pb-6">
              <ResponsiveImage
                asset="profile"
                alt={`Portrait of ${site.name}`}
                sizes="112px"
                className="size-28 rounded-2xl border border-line-strong object-cover"
              />
              <p className="min-w-0 flex-1 font-display text-xl font-semibold tracking-tight text-fg">{site.shortName}</p>
            </div>
            <p className="eyebrow text-fg-muted">
              <span aria-hidden="true" className="text-blue">
                {"// "}
              </span>
              At a glance
            </p>
            <dl className="mt-4 divide-y divide-line">
              {facts.map(({ icon: Icon, term, detail }) => (
                // The icon lives inside <dt> so each group holds only a term and its detail.
                <div key={term} className="relative py-4 pl-14 last:pb-0">
                  <dt className="font-mono text-xs tracking-wide text-fg-muted">
                    <span
                      aria-hidden="true"
                      className="absolute top-4 left-0 grid size-10 place-items-center rounded-xl border border-line bg-surface-2 text-blue"
                    >
                      <Icon className="size-5" />
                    </span>
                    {term}
                  </dt>
                  <dd className="mt-0.5 text-[0.95rem] font-medium text-fg">{detail}</dd>
                </div>
              ))}
            </dl>
          </aside>
        </Reveal>
      </div>
    </section>
  );
}
