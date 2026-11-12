/**
 * Shared motion tokens (UI/UX Pro Max: "use shared motion tokens",
 * "exit faster than enter", "animate 1–2 key elements per view").
 */
export const ease = {
  out: [0.22, 1, 0.36, 1],
  inOut: [0.65, 0, 0.35, 1],
} as const;

export const duration = {
  /** Hover / press feedback. */
  fast: 0.15,
  /** Menus, toggles, role swap. */
  base: 0.28,
  /** Scroll reveals. */
  reveal: 0.6,
} as const;
