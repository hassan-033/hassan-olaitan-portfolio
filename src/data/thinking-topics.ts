import type { ThinkingTopic } from "./types";

export interface TopicInfo {
  key: ThinkingTopic;
  label: string;
  /** What this topic covers. A statement of scope, not of opinion. */
  scope: string;
}

export const thinkingTopics: TopicInfo[] = [
  {
    key: "engineering",
    label: "Engineering and technology",
    scope:
      "Building software and AI systems: design decisions, trade-offs, and what testing does and does not show.",
  },
  {
    key: "science",
    label: "Physics and scientific thinking",
    scope: "Modelling, assumptions, and the discipline of checking a result.",
  },
  {
    key: "entrepreneurship",
    label: "Entrepreneurship",
    scope:
      "Finding problems worth solving and building the smallest thing that tests an idea.",
  },
  {
    key: "leadership",
    label: "Leadership",
    scope: "Responsibility, trust, and delivering work that other people can depend on.",
  },
  {
    key: "education",
    label: "Education and human development",
    scope: "How people build practical, useful capability.",
  },
  {
    key: "learning",
    label: "Learning and problem-solving",
    scope: "Understanding a problem properly before choosing a tool.",
  },
];

export function topicLabel(key: ThinkingTopic): string {
  return thinkingTopics.find((t) => t.key === key)?.label ?? key;
}
