import { ArrowUpRight } from "lucide-react";
import { GitHubIcon } from "@/components/ui/BrandIcons";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { projects } from "@/content/projects";
import { site } from "@/content/site";
import { CompactProjectCard, FeaturedProjectCard } from "./projects/ProjectCard";

export function Projects() {
  const featured = projects.filter((project) => project.featured);
  const others = projects.filter((project) => !project.featured);

  return (
    <section id="projects" aria-labelledby="projects-title" className="relative py-24 sm:py-32">
      {/* Section light: marks this as the centrepiece without adding borders or glow to every card. */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-[40rem] bg-[radial-gradient(ellipse_60%_55%_at_50%_0%,var(--glow-blue),transparent)] opacity-40"
      />

      <div className="container-page">
        <Reveal>
          <SectionHeading
            id="projects-title"
            index="03"
            eyebrow="Featured projects"
            title="Things I've built."
            description="Android apps, games, full-stack tools, AI experiments and open-source work. Each project is labelled by its actual development or validation status."
          />
        </Reveal>

        <div className="mt-12 space-y-6 sm:mt-14 sm:space-y-8">
          {featured.map((project, index) => (
            <Reveal key={project.slug}>
              <FeaturedProjectCard project={project} flip={index % 2 === 1} />
            </Reveal>
          ))}
          {others.map((project) => (
            <Reveal key={project.slug}>
              <CompactProjectCard project={project} />
            </Reveal>
          ))}
        </div>

        <Reveal className="mt-10 flex justify-center">
          <a
            href={site.links.github}
            target="_blank"
            rel="noopener noreferrer"
            className="group inline-flex min-h-11 items-center gap-2.5 rounded-full px-4 text-sm font-medium text-fg-soft transition-colors duration-200 hover:text-fg"
          >
            <GitHubIcon className="size-4" />
            More on GitHub
            <span className="sr-only">(opens in a new tab)</span>
            <ArrowUpRight
              className="size-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 motion-reduce:transform-none"
              aria-hidden="true"
            />
          </a>
        </Reveal>
      </div>
    </section>
  );
}
