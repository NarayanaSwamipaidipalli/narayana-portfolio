import { ArrowUpRight, Mail, MapPin } from "lucide-react";
import { GitHubIcon, LinkedInIcon } from "@/components/ui/BrandIcons";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { site } from "@/content/site";
import { ContactForm } from "./contact/ContactForm";
import { CopyButton } from "./contact/CopyButton";

const rowClass =
  "glass flex min-h-[4.75rem] items-center gap-3 rounded-2xl p-3 transition-colors duration-200 sm:gap-4 sm:pr-4";
const tileClass =
  "grid size-10 shrink-0 place-items-center rounded-xl border border-line bg-surface-2 text-blue sm:size-11";
const termClass = "block font-mono text-xs tracking-wide text-fg-muted";
const valueClass = "mt-0.5 block text-[0.95rem] font-medium [overflow-wrap:anywhere] text-fg";

const githubHandle = site.links.github.replace("https://github.com/", "@");

export function Contact() {
  return (
    <section id="contact" aria-labelledby="contact-title" className="relative py-24 sm:py-32">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 -z-10 h-[36rem] bg-[radial-gradient(ellipse_55%_60%_at_50%_100%,var(--glow-violet),transparent)] opacity-50"
      />

      <div className="container-page grid grid-cols-1 gap-12 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] lg:gap-16">
        <div>
          <Reveal>
            <SectionHeading
              id="contact-title"
              index="06"
              eyebrow="Contact"
              title={
                <>
                  Let&apos;s Build Something <span className="text-gradient">Great Together.</span>
                </>
              }
              description="Have an idea, a project or an opportunity to talk about? Send me a message."
            />
          </Reveal>

          <Reveal delay={0.08}>
            <ul className="mt-10 space-y-3">
              <li className={rowClass}>
                <span className={tileClass}>
                  <Mail className="size-5" aria-hidden="true" />
                </span>
                <a href={`mailto:${site.email}`} className="group min-w-0 flex-1 py-1">
                  <span className={termClass}>Email</span>
                  <span className={`${valueClass} group-hover:text-blue`}>{site.email}</span>
                </a>
                <CopyButton value={site.email} label="email address" />
              </li>

              <li>
                <a
                  href={site.links.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`${rowClass} group hover:border-line-strong`}
                >
                  <span className={tileClass}>
                    <GitHubIcon className="size-5" />
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className={termClass}>GitHub</span>
                    <span className={valueClass}>{githubHandle}</span>
                  </span>
                  <span className="sr-only">(opens in a new tab)</span>
                  <ArrowUpRight className="size-4 shrink-0 text-fg-muted group-hover:text-fg" aria-hidden="true" />
                </a>
              </li>

              <li>
                <a
                  href={site.links.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`${rowClass} group hover:border-line-strong`}
                >
                  <span className={tileClass}>
                    <LinkedInIcon className="size-5" />
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className={termClass}>LinkedIn</span>
                    <span className={valueClass}>Connect with me</span>
                  </span>
                  <span className="sr-only">(opens in a new tab)</span>
                  <ArrowUpRight className="size-4 shrink-0 text-fg-muted group-hover:text-fg" aria-hidden="true" />
                </a>
              </li>

              <li className={rowClass}>
                <span className={tileClass}>
                  <MapPin className="size-5" aria-hidden="true" />
                </span>
                <span className="min-w-0 flex-1">
                  <span className={termClass}>Location</span>
                  <span className={valueClass}>{site.location}</span>
                </span>
              </li>
            </ul>
          </Reveal>
        </div>

        <Reveal delay={0.12}>
          <ContactForm />
        </Reveal>
      </div>
    </section>
  );
}
