import type { Status } from "@/data/types";

export type StatusTone = "teal" | "navy" | "slate" | "pending";

interface StatusConfig {
  /** Short label for cards and badges. */
  label: string;
  /** What the label means, shown on detail pages and the status key. */
  meaning: string;
  tone: StatusTone;
  /** true = filled marker, false = outlined marker (shape carries meaning, not colour alone). */
  filled: boolean;
}

export const STATUS: Record<Status, StatusConfig> = {
  completed: {
    label: "Completed",
    meaning: "Finished and delivered as described on its page.",
    tone: "teal",
    filled: true,
  },
  "tested-locally": {
    label: "Tested locally",
    meaning:
      "Built and tested in a development or internship setting. Not described as a deployed production system.",
    tone: "teal",
    filled: false,
  },
  "in-development": {
    label: "In development",
    meaning: "Being built now. Some parts may work; the whole is not finished.",
    tone: "navy",
    filled: true,
  },
  prototype: {
    label: "Prototype",
    meaning:
      "A working demonstration to explore an idea. It is not a product and is not used by customers.",
    tone: "navy",
    filled: false,
  },
  research: {
    label: "Research",
    meaning:
      "Exploration or ongoing study. No published or completed results are claimed.",
    tone: "slate",
    filled: false,
  },
  planned: {
    label: "Planned",
    meaning: "An intention that has not been started.",
    tone: "slate",
    filled: true,
  },
  unconfirmed: {
    label: "Status to confirm",
    meaning: "Placeholder. The real status has not been supplied yet.",
    tone: "pending",
    filled: false,
  },
};

/** Order used by the status key. */
export const STATUS_ORDER: Status[] = [
  "completed",
  "tested-locally",
  "in-development",
  "prototype",
  "research",
  "planned",
];
