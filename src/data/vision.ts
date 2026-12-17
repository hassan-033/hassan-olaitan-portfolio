export interface Dimension {
  name: string;
  /** Grounded in supplied content. Placeholder text is marked [TODO]. */
  evidence: string;
}

export const vision = {
  statement:
    "The direction is practical: keep building AI-enabled systems that solve real operational problems, keep doing the underlying science properly, and grow ventures and leadership responsibility alongside it.",
  dimensions: [
    {
      name: "Science",
      evidence: "Computational physics and explainable machine learning research.",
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
    {
      name: "Legacy",
      evidence: "[TODO: Hassan to say in his own words what legacy means to him.]",
    },
  ] satisfies Dimension[],
};
