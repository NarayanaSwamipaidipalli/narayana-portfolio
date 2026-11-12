import type { LucideIcon } from "lucide-react";
import { BookOpen, Calculator, FileStack } from "lucide-react";
import type { Screenshot } from "./media";

export type ProjectStatus = {
  label: string;
  tone: "progress" | "validation" | "done";
};

export type Project = {
  slug: string;
  name: string;
  category: string;
  summary: string;
  description: string;
  features: string[];
  stack: string[];
  status: ProjectStatus;
  icon: LucideIcon;
  /** Device frame used by the screenshot placeholder. */
  frame: "phone" | "browser";
  /**
   * Real screenshot in /public (e.g. "/projects/aveno.png").
   * Leave undefined until a genuine screenshot exists — a labelled
   * placeholder is rendered instead.
   */
  image?: { src: string; alt: string; width: number; height: number };
  screenshots?: Screenshot[];
  /** Only verified, public URLs. */
  links: { github?: string; demo?: string };
  /** Shown when there is no public repository yet. */
  linkNote?: string;
  featured: boolean;
};

export const projects: Project[] = [
  {
    slug: "aveno",
    name: "Aveno Book Reader",
    category: "Android Application",
    summary: "An offline-first Android ebook and document reader.",
    description:
      "Aveno keeps a reader's library on the device. It finds PDF, EPUB and TXT books, organises them into a library, remembers where you stopped, and lets you tune EPUB pages to how you like to read — without needing a connection.",
    features: [
      "PDF, EPUB and TXT reading",
      "Automatic book discovery",
      "Offline document access",
      "Library organization",
      "Reading progress",
      "EPUB reading customization",
      "Android storage integration",
      "Responsive reading interface",
    ],
    // Verified against the project source (115 Kotlin files, Compose UI).
    stack: ["Kotlin", "Jetpack Compose", "Material 3", "Room", "Hilt", "Android Studio"],
    status: { label: "Undergoing validation before publication", tone: "validation" },
    icon: BookOpen,
    frame: "phone",
    screenshots: [
      { asset: "aveno-library", label: "Library", alt: "Aveno library with reading progress, sorting and book filters; personal documents concealed" },
      { asset: "aveno-recent", label: "Recent", alt: "Aveno recent reading list and progress indicators; document names and previews concealed" },
      { asset: "aveno-settings", label: "Settings", alt: "Aveno appearance and reading settings with theme, page color and text size controls" },
    ],
    links: {},
    linkNote: "Source not public yet",
    featured: true,
  },
  {
    slug: "doxera",
    name: "Doxera",
    category: "Full-Stack SaaS Platform",
    summary: "A web-based PDF document processing platform.",
    description:
      "Doxera handles PDF work in the browser: compress or repair documents, manage files from a personal dashboard, and let heavy processing run as background jobs behind an API.",
    features: [
      "PDF compression",
      "PDF repair",
      "Document management",
      "Authentication",
      "User dashboard",
      "Subscription billing integration",
      "Background task processing",
      "API architecture",
    ],
    stack: ["Next.js", "NestJS", "PostgreSQL", "Redis", "Celery", "Docker", "MinIO"],
    status: { label: "In development & testing", tone: "progress" },
    icon: FileStack,
    frame: "browser",
    screenshots: [
      { asset: "doxera-home", label: "Home", alt: "Doxera home page with document upload and PDF processing tools; account details concealed" },
      { asset: "doxera-tools", label: "Tools", alt: "Doxera searchable PDF tool gallery with compression, merge, split and conversion tools" },
      { asset: "doxera-billing", label: "Billing", alt: "Doxera billing interface and subscription plan cards; private billing details concealed" },
      { asset: "doxera-account", label: "Account", alt: "Doxera account settings interface; identity, membership and account values concealed" },
    ],
    links: { github: "https://github.com/NarayanaSwamipaidipalli/pdfforge--ai" },
    featured: true,
  },
  {
    slug: "calculator",
    name: "Android Calculator",
    category: "Android Utility",
    summary: "A Java-based Android calculator with arithmetic and scientific operations.",
    description:
      "A calculator for everyday arithmetic and scientific operations, written in Java with XML layouts in Android Studio.",
    features: ["Arithmetic operations", "Scientific operations", "XML-based layouts"],
    stack: ["Java", "XML", "Android Studio"],
    status: { label: "Completed", tone: "done" },
    icon: Calculator,
    frame: "phone",
    links: {},
    linkNote: "Repository not published yet",
    featured: false,
  },
];
