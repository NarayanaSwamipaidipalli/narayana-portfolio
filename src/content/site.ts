/**
 * Single source of truth for personal details and links.
 * Everything here is factual and user-provided — do not add claims
 * (experience, awards, metrics) that have not been verified.
 */

export const site = {
  name: "Paidipalem Narayana Swami",
  shortName: "Narayana Swami",
  initials: "NS",
  title: "Software Developer | Android, Full-Stack & AI Projects",
  roles: ["Software Developer", "Android Developer", "Full-Stack Developer"],
  description:
    "I'm a third-year Computer Science Engineering student building Android apps, games, full-stack software and supervised AI prototypes. I focus on practical implementation, testing and honest release readiness.",
  seoDescription:
    "Portfolio of Paidipalem Narayana Swami — B.Tech CSE student building Android apps, games, full-stack products, AI prototypes and open-source contributions.",
  location: "Andhra Pradesh, India",
  email: "roughnarayana@gmail.com",
  links: {
    github: "https://github.com/NarayanaSwamipaidipalli",
    linkedin: "https://www.linkedin.com/in/narayana-swami-paidipalem-46b186266",
  },
  /** Public path of the resume. Put the file at `public/resume.pdf`. */
  resumePath: "/resume.pdf",
  resumeFileName: "Narayana-Swami-Resume.pdf",
} as const;

export const navItems = [
  { id: "home", label: "Home" },
  { id: "about", label: "About" },
  { id: "skills", label: "Skills" },
  { id: "projects", label: "Projects" },
  { id: "education", label: "Education" },
  { id: "contact", label: "Contact" },
] as const;

export type SectionId = (typeof navItems)[number]["id"] | "resume";
