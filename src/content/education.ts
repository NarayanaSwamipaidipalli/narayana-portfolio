export const education = {
  period: "2024 – 2028",
  degree: "B.Tech Computer Science and Engineering",
  institution: "Annamacharya College of Technology & Sciences",
  city: "Tirupati",
  current: "Third Year",
  graduation: "2028",
  // Milestones derived only from the dates above.
  milestones: [
    { year: "2024", label: "Started B.Tech in Computer Science and Engineering", state: "past" },
    { year: "Now", label: "Third year — building Android and full-stack projects", state: "current" },
    { year: "2028", label: "Expected graduation", state: "future" },
  ],
} as const;
