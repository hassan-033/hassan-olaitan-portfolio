import type { SkillGroup } from "./types";

/** Grouped for a quiet, readable list on About. Not for a wall of badges. */
export const skills: SkillGroup[] = [
  { group: "Programming", items: ["Python", "JavaScript", "SQL", "HTML", "CSS"] },
  {
    group: "AI engineering",
    items: [
      "Dify",
      "LLM workflow orchestration",
      "Text-to-SQL",
      "Prompt and schema routing",
      "Semantic retrieval",
      "Embedding pipelines",
    ],
  },
  {
    group: "Backend and integration",
    items: ["FastAPI", "SQLAlchemy", "REST APIs", "Java system integration"],
  },
  {
    group: "Data and infrastructure",
    items: ["PostgreSQL", "Qdrant", "Redis", "Docker"],
  },
  {
    group: "Workflow and evaluation",
    items: [
      "Python retrieval services",
      "Intent registries",
      "Semantic query benchmarking",
    ],
  },
  {
    group: "Frontend",
    items: ["React", "Next.js", "Bootstrap", "Responsive web development"],
  },
  {
    group: "Machine learning and scientific computing",
    items: [
      "TensorFlow",
      "CNNs",
      "Layer-wise Relevance Propagation",
      "NumPy",
      "Matplotlib",
    ],
  },
  { group: "Tools", items: ["Git", "GitHub", "Google Colab", "Vercel"] },
];
