export interface Dimension {
  name: string;
  /** Grounded in supplied content. Legacy is held back until Hassan supplies his own wording. */
  evidence: string;
}

export const vision = {
  statement:
    "The direction is practical: keep building AI-enabled systems that solve real operational problems, keep doing the underlying science properly, and grow ventures and leadership responsibility alongside it.",
  dimensions: [
    {
      name: "Science",
      evidence:
        "Final-year research in computational space physics, and physics-informed machine learning.",
    },
    {
      name: "Engineering",
      evidence: "AI workflows integrated into existing enterprise systems.",
    },
    {
      name: "Entrepreneurship",
      evidence: "FleetIQ and Learning Hub Africa, both at an early stage.",
    },
    {
      name: "Leadership",
      evidence: "Director of Tutor Management at Learning Hub Africa.",
    },
  ] satisfies Dimension[],
};
