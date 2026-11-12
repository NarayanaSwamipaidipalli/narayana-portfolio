import { cn } from "./cn";

type Variant = "primary" | "secondary" | "ghost";
type Size = "md" | "lg";

const base =
  "inline-flex items-center justify-center gap-2 rounded-full font-medium whitespace-nowrap select-none " +
  "transition-[background-position,background-color,border-color,color,box-shadow] duration-300 ease-out " +
  "cursor-pointer disabled:cursor-not-allowed aria-disabled:cursor-not-allowed";

const sizes: Record<Size, string> = {
  // 44px minimum touch target on every size.
  md: "min-h-11 px-5 text-sm",
  lg: "min-h-12 px-6 text-[0.95rem]",
};

const variants: Record<Variant, string> = {
  // White on #2563eb → #7c3aed stays ≥ 5:1 across the whole gradient.
  primary:
    "text-white bg-[linear-gradient(110deg,#2563eb_0%,#4f46e5_45%,#7c3aed_75%,#2563eb_100%)] bg-[length:220%_100%] bg-left " +
    "shadow-[0_10px_30px_-12px_var(--glow-blue)] hover:bg-right hover:shadow-[0_14px_36px_-12px_var(--glow-violet)]",
  secondary:
    "glass text-fg hover:border-line-strong hover:bg-surface-2 aria-disabled:opacity-60 aria-disabled:hover:bg-surface aria-disabled:hover:border-line",
  ghost: "text-fg-soft hover:text-fg hover:bg-surface-2",
};

export function buttonClass(variant: Variant = "primary", size: Size = "md", extra?: string): string {
  return cn(base, sizes[size], variants[variant], extra);
}

export const iconButtonClass =
  "inline-flex size-11 items-center justify-center rounded-full text-fg-soft transition-colors duration-200 " +
  "hover:bg-surface-2 hover:text-fg cursor-pointer";
