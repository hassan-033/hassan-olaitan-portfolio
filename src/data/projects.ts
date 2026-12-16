import type { Project } from "./types";

export const projects: Project[] = [
  {
    slug: "sysserve-ai-engineering",
    title: "SysServe: AI engineering",
    category: "Internship engineering",
    status: "tested-locally",
    summary:
      "AI workflow and data-processing components for a Java enterprise platform, developed and tested during an internship.",
    highlights: [
      "AI workflow development using Dify.",
      "Python-based retrieval and data-processing components.",
      "Text-to-SQL workflows.",
      "REST API integration between Python AI services and a Java enterprise platform.",
      "Experiments with retrieval, caching and data synchronisation.",
    ],
    technologies: ["Dify", "Python", "REST APIs", "Text-to-SQL"],
    featured: true,
    scopeNote:
      "Engineering work developed and tested during an internship. It is not presented as a fully deployed production system.",
    statusDetail:
      "Tested locally means the work ran and was tested in the internship environment, not that it is serving users in production.",
    todo: ["Role title and internship dates", "Any screenshots or diagrams you can share"],
  },
  {
    slug: "fleetiq",
    title: "FleetIQ: institutional fleet intelligence",
    category: "Product exploration",
    status: "prototype",
    summary:
      "A functional prototype exploring fleet intelligence for institutions, built on synthetic data with simulated AI.",
    highlights: [
      "Fleet management intelligence and operational monitoring.",
      "Fuel consumption analysis.",
      "Predictive-maintenance concepts.",
      "AI-assisted institutional decision support.",
    ],
    technologies: [],
    featured: true,
    scopeNote:
      "FleetIQ is a functional prototype and product exploration. It uses synthetic data and simulated AI. It has no real fleet data, customers or deployments.",
    statusDetail:
      "Prototype: a working demonstration to explore the idea, using synthetic data and simulated AI.",
    todo: ["Technology list for the prototype", "Screenshots of the prototype"],
  },
  {
    slug: "learning-hub-africa",
    title: "Learning Hub Africa",
    category: "Education technology",
    status: "unconfirmed",
    summary:
      "Student onboarding, AI-assisted timetable extraction, administrative dashboards and tutor recruitment and management.",
    highlights: [
      "Student onboarding.",
      "AI-assisted timetable extraction.",
      "Administrative dashboards.",
      "Tutor recruitment and management initiatives.",
    ],
    technologies: [],
    featured: true,
    scopeNote: "[TODO: state which parts are live, in development or planned.]",
    todo: ["Status of each item: live, in development or planned", "Technologies and any screenshots"],
  },
  {
    slug: "ramlad-global-technologies",
    title: "Ramlad Global Technologies website",
    category: "Web design and development",
    status: "unconfirmed",
    summary: "Design and development of a multi-page corporate website.",
    highlights: ["Multi-page corporate website, designed and developed."],
    technologies: [],
    featured: false,
    scopeNote: "[TODO: confirm role, dates, whether the site is live, and the link.]",
    todo: ["Status, role, dates, live link, screenshots"],
  },
];
