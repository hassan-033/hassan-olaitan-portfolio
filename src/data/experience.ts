import type { EducationEntry, ExperienceEntry } from "./types";

export const experience: ExperienceEntry[] = [
  {
    organisation: "Learning Hub Africa, AFIT",
    projectSlug: "learning-hub-africa",
    role: "Director of Tutor Management and Platform Developer",
    period: "November 2026 to present",
    summary:
      "Leads tutor management and contributes to the development of an academic administration platform.",
    points: [
      "Coordinates tutor engagement, assignment coordination and organisational operations.",
      "Contributes to a platform for student onboarding, academic scheduling and organisational management.",
      "Implemented student biodata onboarding and an AI-assisted timetable upload module.",
      "Implemented an administrative dashboard with analytics, event management and an invite-only tutor recruitment funnel.",
      "Translates organisational requirements into platform functionality and structured digital workflows.",
    ],
  },
  {
    organisation: "SysServe",
    projectSlug: "fleet-intelligence-bridge",
    role: "AI Engineering Intern (SIWES)",
    period: "March 2026 to August 2026",
    summary:
      "Contributed to an AI-powered fleet intelligence architecture connecting natural-language interfaces to structured fleet and maintenance data.",
    points: [
      "Developed Dify-orchestrated text-to-SQL workflows with prompt and schema routing.",
      "Implemented Python retrieval components: retrieval sidecar, user-intent registry and semantic query benchmark suite.",
      "Developed and tested Qdrant embedding ingestion, with Redis caching and session state.",
      "Built and tested REST API integration with SysServe's Java-based Enterprise Asset Management platform.",
      "Explored Apache Airflow DAGs and Delta Sync logic experimentally for data synchronisation; they were not included in the final implementation.",
    ],
    scopeNote:
      "Core components were developed and tested locally. The system was not deployed for regular operational use during the internship.",
  },
  {
    organisation: "Ramlad Global Technologies",
    role: "Freelance web developer",
    period: "Freelance",
    summary: "Designed, developed and launched a multi-page corporate website.",
    points: [
      "Responsive layouts and navigation across devices.",
      "Integrated an enquiry mechanism for prospective customers.",
      "Worked on site structure and search visibility.",
    ],
  },
];

export const education: EducationEntry[] = [
  {
    institution: "Air Force Institute of Technology (AFIT), Kaduna, Nigeria",
    programme: "B.Sc. Physics with Electronics",
    period: "Expected graduation 2027",
    focus:
      "Mathematical modelling and differential equations; computational physics and scientific programming; electronics and applied physics; numerical and computational methods. Final-year research in computational space physics.",
  },
];
