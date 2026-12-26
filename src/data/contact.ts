export interface ContactRoute {
  audience: string;
  topics: string;
}

/** What each kind of visitor might write about. Grounded in the work described elsewhere on the site. */
export const contactRoutes: ContactRoute[] = [
  {
    audience: "Recruiters and engineering managers",
    topics:
      "Opportunities in AI engineering, backend development and software integration. The Work and Experience pages show what I have built and how each piece is described.",
  },
  {
    audience: "Founders and clients",
    topics:
      "Building AI-enabled software and web platforms for institutions and businesses, including text-to-SQL and retrieval workflows and integration with existing systems.",
  },
  {
    audience: "Researchers and collaborators",
    topics:
      "Computational physics and machine learning: my final-year ionospheric research proposal, physics-informed models, and explainability.",
  },
  {
    audience: "Partners",
    topics:
      "Initiatives such as FleetIQ and Learning Hub Africa. FleetIQ is a prototype and Learning Hub Africa is in development, so a conversation starts from what exists today.",
  },
];
