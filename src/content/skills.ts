import type { LucideIcon } from "lucide-react";
import { Braces, Database, LayoutTemplate, Server, Smartphone, Wrench } from "lucide-react";

export type SkillGroup = {
  title: string;
  icon: LucideIcon;
  blurb: string;
  items: string[];
  /** Bento sizing on large screens. */
  span?: "wide";
};

// Proficiency percentages are intentionally not shown.
export const skillGroups: SkillGroup[] = [
  {
    title: "Languages",
    icon: Braces,
    blurb: "The languages I write in.",
    items: ["Java", "Python", "C", "JavaScript", "TypeScript", "SQL"],
    span: "wide",
  },
  {
    title: "Mobile",
    icon: Smartphone,
    blurb: "Native Android development.",
    items: ["Android Studio", "Java", "XML"],
  },
  {
    title: "Frontend",
    icon: LayoutTemplate,
    blurb: "Responsive, accessible web interfaces.",
    items: ["HTML", "CSS", "React", "Next.js", "Tailwind CSS"],
  },
  {
    title: "Backend",
    icon: Server,
    blurb: "APIs and server-side services.",
    items: ["Node.js", "NestJS", "REST APIs"],
  },
  {
    title: "Database & Infrastructure",
    icon: Database,
    blurb: "Data storage, caching and containers.",
    items: ["PostgreSQL", "MySQL", "Redis", "Docker"],
    span: "wide",
  },
  {
    title: "Tools",
    icon: Wrench,
    blurb: "My everyday development workflow.",
    items: ["Git", "GitHub", "VS Code", "Linux", "Postman"],
  },
];
