import { ArrowUpRight, Check, Lock } from "lucide-react";
import { GitHubIcon } from "@/components/ui/BrandIcons";
import { SpotlightCard } from "@/components/ui/SpotlightCard";
import type { Project, ProjectStatus } from "@/content/projects";
import { buttonClass } from "@/lib/button";
import { cn } from "@/lib/cn";
import { ProjectVisual } from "./ProjectVisual";
import { ProjectGallery } from "./ProjectGallery";

const toneDot: Record<ProjectStatus["tone"], string> = {
  done: "bg-tone-done",
  progress: "bg-tone-progress",
  validation: "bg-tone-validation",
};

/** Status is always written out in words; the dot colour is only reinforcement. */
function StatusBadge({ status }: { status: ProjectStatus }) {
  return (
    <p className="inline-flex items-center gap-2 rounded-full border border-line bg-surface-2 px-3 py-1 text-xs font-medium text-fg-soft">
      <span aria-hidden="true" className={cn("size-1.5 rounded-full", toneDot[status.tone])} />
      <span className="sr-only">Status: </span>
      {status.label}
    </p>
  );
}

function StackBadges({ project }: { project: Project }) {
  return (
    <ul aria-label={`${project.name} technology stack`} className="flex flex-wrap gap-2">
      {project.stack.map((tech) => (
        <li
          key={tech}
          className="rounded-lg border border-line bg-surface-2 px-2.5 py-1 font-mono text-[0.8125rem] text-fg-soft"
        >
          {tech}
        </li>
      ))}
    </ul>
  );
}

/** Only verified URLs are rendered; otherwise a plain note explains why there is no link. */
function ProjectLinks({ project }: { project: Project }) {
  const { github, demo } = project.links;
  if (!github && !demo) {
    return project.linkNote ? (
      <p className="inline-flex min-h-11 items-center gap-2 text-sm text-fg-muted">
        <Lock className="size-4" aria-hidden="true" />
        {project.linkNote}
      </p>
    ) : null;
  }
  return (
    <div className="flex flex-wrap items-center gap-3">
      {github ? (
        <a href={github} target="_blank" rel="noopener noreferrer" className={buttonClass("secondary")}>
          <GitHubIcon className="size-4" />
          View source
          <span className="sr-only">
            {" "}
            for {project.name} on GitHub (opens in a new tab)
          </span>
          <ArrowUpRight className="size-4" aria-hidden="true" />
        </a>
      ) : null}
      {demo ? (
        <a href={demo} target="_blank" rel="noopener noreferrer" className={buttonClass("primary")}>
          Live demo
          <span className="sr-only">
            {" "}
            of {project.name} (opens in a new tab)
          </span>
          <ArrowUpRight className="size-4" aria-hidden="true" />
        </a>
      ) : null}
    </div>
  );
}

const cardClass =
  "glass card-shadow group rounded-[1.75rem] transition-colors duration-300 hover:border-line-strong";

export function FeaturedProjectCard({ project, flip }: { project: Project; flip: boolean }) {
  return (
    <SpotlightCard
      as="article"
      className={cn(cardClass, "grid grid-cols-1 gap-8 p-5 sm:p-8 lg:grid-cols-2 lg:items-stretch lg:gap-12 lg:p-10")}
    >
      {project.screenshots?.length ? (
        <ProjectGallery
          name={project.name}
          screenshots={project.screenshots}
          frame={project.frame}
          className={flip ? "lg:order-2" : undefined}
        />
      ) : (
        <ProjectVisual
          project={project}
          accent={flip ? "violet" : "blue"}
          className={cn("h-72 w-full sm:h-96 lg:h-full lg:min-h-[28rem]", flip && "lg:order-2")}
        />
      )}

      <div>
        <div className="flex flex-wrap items-center gap-x-4 gap-y-2.5">
          <p className="eyebrow text-blue">{project.category}</p>
          <StatusBadge status={project.status} />
        </div>

        <h3 className="mt-5 text-3xl font-semibold tracking-[-0.025em] text-fg sm:text-4xl">{project.name}</h3>
        <p className="mt-3 text-lg/8 font-medium text-fg-soft">{project.summary}</p>
        <p className="mt-3 text-base/7 text-fg-muted">{project.description}</p>

        <h4 className="eyebrow mt-8 text-fg-muted">Key features</h4>
        <ul className="mt-4 grid gap-x-6 gap-y-2.5 sm:grid-cols-2">
          {project.features.map((feature) => (
            <li key={feature} className="flex items-start gap-2.5 text-sm/6 text-fg-soft">
              <Check className="mt-1 size-4 shrink-0 text-blue" aria-hidden="true" />
              {feature}
            </li>
          ))}
        </ul>

        <h4 className="eyebrow mt-8 text-fg-muted">Built with</h4>
        <div className="mt-4">
          <StackBadges project={project} />
        </div>

        <div className="mt-8">
          <ProjectLinks project={project} />
        </div>
      </div>
    </SpotlightCard>
  );
}

export function CompactProjectCard({ project }: { project: Project }) {
  return (
    <SpotlightCard
      as="article"
      className={cn(
        cardClass,
        "grid grid-cols-1 items-center gap-6 p-5 sm:p-8 md:grid-cols-[minmax(0,15rem)_minmax(0,1fr)] md:gap-10",
      )}
    >
      <ProjectVisual project={project} variant="bare" className="h-44 w-full md:aspect-square md:h-auto" />

      <div>
        <div className="flex flex-wrap items-center gap-x-4 gap-y-2.5">
          <p className="eyebrow text-blue">{project.category}</p>
          <StatusBadge status={project.status} />
        </div>

        <h3 className="mt-4 text-2xl font-semibold tracking-[-0.02em] text-fg sm:text-3xl">{project.name}</h3>
        <p className="mt-3 max-w-[60ch] text-base/7 text-fg-muted">{project.description}</p>

        <h4 className="sr-only">Key features</h4>
        <ul className="mt-5 flex flex-wrap gap-x-6 gap-y-2">
          {project.features.map((feature) => (
            <li key={feature} className="flex items-center gap-2 text-sm/6 text-fg-soft">
              <Check className="size-4 shrink-0 text-blue" aria-hidden="true" />
              {feature}
            </li>
          ))}
        </ul>

        <h4 className="sr-only">Built with</h4>
        <div className="mt-5">
          <StackBadges project={project} />
        </div>

        <div className="mt-4">
          <ProjectLinks project={project} />
        </div>
      </div>
    </SpotlightCard>
  );
}
