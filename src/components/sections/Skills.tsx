import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { SpotlightCard } from "@/components/ui/SpotlightCard";
import { skillGroups } from "@/content/skills";
import { cn } from "@/lib/cn";

export function Skills() {
  return (
    <section id="skills" aria-labelledby="skills-title" className="relative py-24 sm:py-32">
      <div className="container-page">
        <Reveal>
          <SectionHeading
            id="skills-title"
            index="02"
            eyebrow="Skills"
            title="The tools I build with."
            description="Languages, frameworks and tooling I use across Android, web and backend work."
          />
        </Reveal>

        {/* Bento grid: 1 column → 2 → 4, with one wide card per row on large screens. */}
        <ul className="mt-12 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {skillGroups.map((group, index) => {
            const Icon = group.icon;
            return (
              <li key={group.title} className={cn("flex", group.span === "wide" && "lg:col-span-2")}>
                <Reveal delay={(index % 4) * 0.05} className="flex w-full">
                  <SpotlightCard className="glass card-shadow w-full rounded-2xl p-6 transition-colors duration-300 hover:border-line-strong">
                    <div className="flex items-center gap-3">
                      <span className="grid size-10 shrink-0 place-items-center rounded-xl border border-line bg-surface-2 text-blue">
                        <Icon className="size-5" aria-hidden="true" />
                      </span>
                      <h3 className="text-lg font-semibold tracking-tight text-fg">{group.title}</h3>
                    </div>
                    <p className="mt-3 text-sm/6 text-fg-muted">{group.blurb}</p>
                    <ul aria-label={`${group.title} skills`} className="mt-5 flex flex-wrap gap-2">
                      {group.items.map((item) => (
                        <li
                          key={item}
                          className="rounded-lg border border-line bg-surface-2 px-2.5 py-1 font-mono text-[0.8125rem] text-fg-soft"
                        >
                          {item}
                        </li>
                      ))}
                    </ul>
                  </SpotlightCard>
                </Reveal>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
