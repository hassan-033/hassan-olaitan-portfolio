import type { EducationEntry, ExperienceEntry } from "./types";

export const experience: ExperienceEntry[] = [
  {
    organisation: "SysServe",
    role: "[TODO: add role title]",
    period: "[TODO: add dates]",
    summary: "AI engineering internship.",
    points: [
      "Built AI workflows with Dify and Python retrieval and data-processing components.",
      "Developed text-to-SQL workflows.",
      "Integrated Python AI services with a Java enterprise platform over REST APIs.",
      "Ran experiments with retrieval, caching and data synchronisation.",
    ],
    scopeNote: "Developed and tested during an internship; not a fully deployed production system.",
  },
  {
    organisation: "Ramlad Global Technologies",
    role: "[TODO: add role]",
    period: "[TODO: add dates]",
    summary: "Designed and developed a multi-page corporate website.",
    points: [],
  },
];

export const education: EducationEntry[] = [
  {
    institution: "[TODO: add institution]",
    programme: "[TODO: add programme]",
    period: "[TODO: add dates]",
    focus: "[TODO: add final-year focus]",
  },
];
