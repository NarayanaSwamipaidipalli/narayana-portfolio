import { ArrowUp, Mail } from "lucide-react";
import { GitHubIcon, LinkedInIcon } from "@/components/ui/BrandIcons";
import { site } from "@/content/site";
import { iconButtonClass } from "@/lib/button";

export function Footer() {
  return (
    <footer className="border-t border-line">
      <div className="container-page flex flex-col items-center gap-6 py-10 sm:flex-row sm:justify-between">
        <p className="text-center text-sm text-fg-muted sm:text-left">
          © 2026 {site.name}. Built with passion and code.
        </p>

        <div className="flex items-center gap-1">
          <a
            href={site.links.github}
            target="_blank"
            rel="noopener noreferrer"
            className={iconButtonClass}
            aria-label="GitHub profile (opens in a new tab)"
          >
            <GitHubIcon className="size-5" />
          </a>
          <a
            href={site.links.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className={iconButtonClass}
            aria-label="LinkedIn profile (opens in a new tab)"
          >
            <LinkedInIcon className="size-5" />
          </a>
          <a href={`mailto:${site.email}`} className={iconButtonClass} aria-label={`Email ${site.email}`}>
            <Mail className="size-5" aria-hidden="true" />
          </a>

          <span aria-hidden="true" className="mx-2 h-6 w-px bg-line-strong" />

          <a
            href="#home"
            className="group inline-flex min-h-11 items-center gap-2 rounded-full border border-line bg-surface px-4 text-sm font-medium text-fg-soft transition-colors duration-200 hover:border-line-strong hover:text-fg"
          >
            Back to top
            <ArrowUp
              className="size-4 transition-transform duration-200 group-hover:-translate-y-0.5 motion-reduce:transform-none"
              aria-hidden="true"
            />
          </a>
        </div>
      </div>
    </footer>
  );
}
