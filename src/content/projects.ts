import type { LucideIcon } from "lucide-react";
import { BookOpen, Calculator, FileStack, BrainCircuit, ListTodo, Crown, Droplets, Grid3X3, Car, FlaskConical, PanelsTopLeft, Cat, GitPullRequest } from "lucide-react";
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
    status: { label: "Local tests passed; production release not verified", tone: "validation" },
    icon: FileStack,
    frame: "browser",
    screenshots: [
      { asset: "doxera-home", label: "Home", alt: "Doxera home page with document upload and PDF processing tools; account details concealed" },
      { asset: "doxera-tools", label: "Tools", alt: "Doxera searchable PDF tool gallery with compression, merge, split and conversion tools" },
      { asset: "doxera-billing", label: "Billing", alt: "Doxera billing interface and subscription plan cards; private billing details concealed" },
      { asset: "doxera-account", label: "Account", alt: "Doxera account settings interface; identity, membership and account values concealed" },
    ],
    links: { github: "https://github.com/NarayanaSwamipaidipalli/Doxera" },
    featured: true,
  },
  {
    slug: "aveno-ai",
    name: "Aveno AI",
    category: "AI Agent Research / Infrastructure",
    summary: "A supervised, local-first agent development workspace.",
    description: "Building an agent orchestration and project-review environment with local model experiments, review checkpoints, audit trails and bounded retrieval. Browser checks and selected safety gates have passed; Phase 0 acceptance is still blocked and autonomous execution remains disabled.",
    features: ["Local LLM experiments","Project studio and review workflows","Audited memory retrieval","Supervised execution controls"],
    stack: ["TypeScript","Node.js","React","Ollama","PostgreSQL"],
    status: { label: "Research prototype — acceptance blocked", tone: "progress" },
    icon: BrainCircuit,
    frame: "browser",
    links: {},
    linkNote: "Private or unpublished project source",
    featured: false,
  },
  {
    slug: "aveno-todo",
    name: "Aveno To-Do",
    category: "Android Productivity",
    summary: "Offline-first task and reminder manager.",
    description: "Native task management with recurring items, subtasks, calendar, progress statistics, local reminders and user-controlled JSON backup and restore. Development builds and automated checks are available; public release is not claimed.",
    features: ["Recurring tasks and subtasks","Calendar and statistics","Local reminders","Backup and restore"],
    stack: ["Kotlin","Jetpack Compose","Room","WorkManager","DataStore"],
    status: { label: "Built; release validation ongoing", tone: "progress" },
    icon: ListTodo,
    frame: "phone",
    links: {},
    linkNote: "Private or unpublished project source",
    featured: false,
  },
  {
    slug: "aveno-chess",
    name: "Aveno Chess",
    category: "Android Game",
    summary: "An offline chess game with on-device AI.",
    description: "Implements legal moves, saved games, offline chess-engine opponents, hints, match statistics and game themes. Tests and development documentation are tracked separately from store-release readiness.",
    features: ["Offline chess AI","Move hints","Saved games and statistics","Configurable board themes"],
    stack: ["Kotlin","Jetpack Compose","Room","Java"],
    status: { label: "Built; release validation ongoing", tone: "progress" },
    icon: Crown,
    frame: "phone",
    links: {},
    linkNote: "Private or unpublished project source",
    featured: false,
  },
  {
    slug: "aveno-colour-sort",
    name: "Aveno Colour Sort",
    category: "Android Puzzle Game",
    summary: "An offline neon-themed water sorting puzzle.",
    description: "A native puzzle game with an independently tested JVM puzzle engine, custom Canvas liquid rendering, persisted progress and original synthesized sound effects.",
    features: ["Water-sort puzzle engine","Custom Canvas graphics","Saved progress","Offline gameplay"],
    stack: ["Kotlin","Jetpack Compose","Canvas","DataStore"],
    status: { label: "In development and testing", tone: "progress" },
    icon: Droplets,
    frame: "phone",
    links: {},
    linkNote: "Private or unpublished project source",
    featured: false,
  },
  {
    slug: "aveno-tic-tac-toe",
    name: "Aveno Tic Tac Toe",
    category: "Android Game",
    summary: "Local multiplayer and AI Tic Tac Toe.",
    description: "Offline native Tic Tac Toe with three AI difficulty levels, two-player mode, persistent results, accessibility features and animated gameplay.",
    features: ["Minimax AI","Two-player mode","Saved match history","Accessible controls"],
    stack: ["Kotlin","Jetpack Compose","DataStore"],
    status: { label: "In development and testing", tone: "progress" },
    icon: Grid3X3,
    frame: "phone",
    links: {},
    linkNote: "Private or unpublished project source",
    featured: false,
  },
  {
    slug: "car-racing",
    name: "Aveno Car Racing",
    category: "3D Android Game",
    summary: "An original arcade racing game built with Godot.",
    description: "Developing a 3D driving experience with career, time trial and drift modes, configurable vehicles, AI drivers and on-device progression. Game builds are not presented as a verified public release.",
    features: ["Multiple race modes","Vehicle customisation","AI opponents","Offline progression"],
    stack: ["Godot","GDScript","Android"],
    status: { label: "In development and testing", tone: "progress" },
    icon: Car,
    frame: "phone",
    links: { github: "https://github.com/NarayanaSwamipaidipalli/car-racing" },
    featured: false,
  },
  {
    slug: "codeprompteval",
    name: "CodePromptEval Studio",
    category: "AI / Software Engineering Research",
    summary: "A prompt-programming benchmark and evaluation workbench.",
    description: "A local Streamlit research app to explore benchmark tasks, compare prompt techniques, run configured model generations and inspect correctness and code-quality results.",
    features: ["Dataset explorer","Prompt Studio","Evaluation dashboard","Experiment tracking"],
    stack: ["Python","Streamlit","SQLite","Pytest"],
    status: { label: "Research application in development", tone: "progress" },
    icon: FlaskConical,
    frame: "browser",
    links: { github: "https://github.com/NarayanaSwamipaidipalli/codeprompteval-final-year-project" },
    featured: false,
  },
  {
    slug: "app-builder-studio",
    name: "App Builder Studio",
    category: "Web Application Prototype",
    summary: "A browser-based app-building studio prototype.",
    description: "A React and TypeScript front-end prototype for exploring app-builder interfaces. Its repository is a development starting point, not a publicly launched platform.",
    features: ["React interface","Reusable UI components","Responsive layouts"],
    stack: ["React","TypeScript","Vite","Tailwind CSS"],
    status: { label: "Prototype", tone: "progress" },
    icon: PanelsTopLeft,
    frame: "browser",
    links: { github: "https://github.com/NarayanaSwamipaidipalli/app-builder-studio" },
    featured: false,
  },
  {
    slug: "ai-cat-bots",
    name: "AI Cat Bot Experiments",
    category: "AI Prototypes",
    summary: "Small conversational AI application experiments.",
    description: "Two experimental repositories exploring chatbot application concepts; included as prototypes rather than production services.",
    features: ["Conversational UI experiments","Prototype iterations"],
    stack: ["AI prototyping"],
    status: { label: "Experimental prototypes", tone: "progress" },
    icon: Cat,
    frame: "browser",
    links: {},
    linkNote: "Private or unpublished project source",
    featured: false,
  },
  {
    slug: "paperclip-contribution",
    name: "Paperclip Open-Source Contribution",
    category: "Open-Source Engineering",
    summary: "Contributions to agent-orchestration infrastructure.",
    description: "Worked on a server-lifecycle fix for the open-source Paperclip project and tested stopped-server release behavior. This is a contribution to an existing project, not an independently owned product.",
    features: ["HTTP server lifecycle","Regression testing","Open-source collaboration"],
    stack: ["TypeScript","Node.js","Testing"],
    status: { label: "Contribution under review", tone: "progress" },
    icon: GitPullRequest,
    frame: "browser",
    links: { github: "https://github.com/paperclipai/paperclip/pull/20753" },
    featured: false,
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
