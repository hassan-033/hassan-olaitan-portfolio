import type { ResearchStage } from "@/data/types";

export const RESEARCH_STAGE: Record<ResearchStage, { label: string; meaning: string }> = {
  exploration: {
    label: "Exploration",
    meaning:
      "A question explored through implementation or study. It has not produced reported results.",
  },
  "ongoing-study": {
    label: "Ongoing study",
    meaning: "Continuing academic research that has not yet reported results.",
  },
};
