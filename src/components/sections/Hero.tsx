import { ArrowDown, Download, FileText, Mail } from "lucide-react";
import { GitHubIcon, LinkedInIcon } from "@/components/ui/BrandIcons";
import { site } from "@/content/site";
import { buttonClass } from "@/lib/button";
import { cn } from "@/lib/cn";
import { CodeWindow } from "./hero/CodeWindow";
import { RoleRotator } from "./hero/RoleRotator";
import { ResponsiveImage } from "@/components/ui/ResponsiveImage";

const socialClass =
  "inline-flex size-11 items-center justify-center rounded-full border border-line bg-surface text-fg-soft " +
  "transition-colors duration-200 hover:border-line-strong hover:bg-surface-2 hover:text-fg";

/**
 * The intro uses CSS keyframes (not JS) so it starts on first paint and
 * never delays the largest contentful paint behind hydration.
 */
export function Hero({ resumeAvailable }: { resumeAvailable: boolean }) {
  return (
    <section
      id="home"
      aria-labelledby="hero-title"
      className="relative isolate overflow-hidden pt-28 pb-20 sm:pt-36 sm:pb-24 lg:flex lg:min-h-svh lg:items-center lg:pt-32"
    >
      {/* Developer-inspired backdrop: faded engineering grid + two soft light sources. */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
        <div className="bg-grid absolute inset-0 [mask-image:radial-gradient(ellipse_80%_65%_at_50%_25%,#000_25%,transparent_100%)]" />
        <div className="absolute -top-56 left-1/2 h-[44rem] w-[min(76rem,160vw)] -translate-x-1/2 bg-[radial-gradient(closest-side,var(--glow-blue),transparent)] opacity-80" />
        <div className="absolute top-40 -right-48 size-[34rem] bg-[radial-gradient(closest-side,var(--glow-violet),transparent)] opacity-70" />
        <div className="absolute inset-x-0 bottom-0 h-40 bg-linear-to-b from-transparent to-bg" />
      </div>

      <div className="container-page grid grid-cols-1 items-center gap-16 lg:grid-cols-[minmax(0,1.12fr)_minmax(0,0.88fr)] lg:gap-12">
        <div>
          <div className="animate-intro flex flex-wrap items-center gap-4">
            <ResponsiveImage
              asset="profile"
              alt={`Portrait of ${site.name}`}
              sizes="64px"
              eager
              className="size-16 rounded-2xl border border-line-strong object-cover shadow-lg"
            />
            <RoleRotator />
          </div>

          <h1 id="hero-title" className="mt-7">
            <span className="animate-intro-heading block font-sans text-xl font-medium tracking-tight text-fg-soft [animation-delay:80ms] sm:text-2xl">
              Hi, I&apos;m <span className="text-fg">Narayana Swami</span>.
            </span>
            <span className="animate-intro-heading mt-3 block text-[clamp(2.5rem,1.3rem+5.4vw,4.75rem)] leading-[1.04] font-semibold tracking-[-0.035em] text-fg [animation-delay:160ms]">
              I Build Software That Solves <span className="text-gradient">Real Problems.</span>
            </span>
          </h1>

          <p className="animate-intro mt-7 max-w-xl text-base/7 text-fg-muted [animation-delay:240ms] sm:text-lg/8">
            {site.description}
          </p>

          <div className="animate-intro mt-9 grid grid-cols-2 gap-3 [animation-delay:320ms] sm:flex sm:flex-wrap sm:items-center">
            <a href="#projects" className={buttonClass("primary", "lg", "max-sm:col-span-2")}>
              View Projects
              <ArrowDown className="size-4" aria-hidden="true" />
            </a>
            {resumeAvailable ? (
              <a href={site.resumePath} download={site.resumeFileName} className={buttonClass("secondary", "lg")}>
                <Download className="size-4" aria-hidden="true" />
                Download Resume
              </a>
            ) : (
              <a href="#resume" className={buttonClass("secondary", "lg")}>
                <FileText className="size-4" aria-hidden="true" />
                Resume
              </a>
            )}
            <a href="#contact" className={buttonClass("ghost", "lg", "max-sm:border max-sm:border-line")}>
              <Mail className="size-4" aria-hidden="true" />
              Contact Me
            </a>
          </div>

          <div className="animate-intro mt-9 flex items-center gap-3 [animation-delay:400ms]">
            <a
              href={site.links.github}
              target="_blank"
              rel="noopener noreferrer"
              className={cn(socialClass, "w-auto gap-2.5 px-4")}
            >
              <GitHubIcon className="size-5" />
              <span className="text-sm font-medium">GitHub</span>
              <span className="sr-only">(opens in a new tab)</span>
            </a>
            <a
              href={site.links.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className={socialClass}
              aria-label="LinkedIn profile (opens in a new tab)"
            >
              <LinkedInIcon className="size-[1.125rem]" />
            </a>
            <span aria-hidden="true" className="ml-1 hidden h-px w-10 bg-line-strong sm:block" />
            <span className="hidden font-mono text-xs text-fg-muted sm:block">{site.location}</span>
          </div>
        </div>

        <CodeWindow className="animate-intro-fade mx-auto hidden w-full max-w-[30rem] [animation-delay:300ms] md:block lg:mr-0" />
      </div>
    </section>
  );
}
