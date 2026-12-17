import type { Project } from "./types";

export const projects: Project[] = [
  {
    slug: "fleet-intelligence-bridge",
    title: "Fleet Intelligence Bridge",
    category: "Internship engineering at SysServe",
    status: "tested-locally",
    summary:
      "AI components connecting natural-language questions to structured fleet and maintenance data in an existing Java enterprise platform. Developed and tested during an internship.",
    highlights: [
      "Contributed to the design and development of an AI-enabled fleet intelligence architecture linking natural-language requests to structured fleet and maintenance information.",
      "Developed Dify-orchestrated text-to-SQL workflows, including prompt and schema routing.",
      "Implemented Python retrieval components: a retrieval sidecar, a user-intent registry and a semantic query benchmark suite for routing and evaluation.",
      "Developed and tested Qdrant collection and embedding-ingestion components, with Redis-based caching and session state.",
      "Built and tested REST API integration between the Python/Dify service layer and SysServe's existing Java-based Enterprise Asset Management (EAM) platform.",
      "Designed query workflows that hand numerical and financial calculations to SQL execution instead of relying on LLM-generated arithmetic.",
      "Explored data synchronisation options, including Apache Airflow DAGs and Delta Sync logic, and evaluated them before settling on a more suitable approach.",
    ],
    technologies: ["Python", "FastAPI", "SQL", "Dify", "Qdrant", "Redis"],
    featured: true,
    scopeNote:
      "Core components and integrations were developed and tested locally. The system was not deployed for regular operational use during the internship. Some experimental components were not adopted in the eventual implementation. Hassan contributed to this work as an intern; it was not a solo build.",
    statusDetail:
      "Tested locally means the work ran and was tested in the internship environment. It does not mean the system was serving users in production.",
    todo: ["Architecture diagram or screenshots you are allowed to share"],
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
    title: "Learning Hub Africa administration platform",
    category: "Education technology",
    status: "in-development",
    summary:
      "An academic administration platform for student onboarding, AI-assisted timetable extraction, administrative analytics and tutor recruitment.",
    highlights: [
      "Implemented a student biodata onboarding workflow.",
      "Developed an AI-assisted timetable upload module that extracts scheduling information from uploaded timetables.",
      "Implemented an administrative dashboard with analytics, event management and an invite-only tutor recruitment funnel.",
      "Translating organisational requirements into platform functionality and structured digital workflows.",
    ],
    technologies: [],
    featured: true,
    scopeNote:
      "The platform is still being developed. Modules above are working; the whole platform is not finished. [TODO: confirm which modules are live for real users.]",
    statusDetail:
      "In development: the platform is being built now. Several modules work; the whole is not finished.",
    todo: ["Which modules are live for real users", "Technologies used", "Screenshots"],
  },
  {
    slug: "ramlad-global-technologies",
    title: "Ramlad Global Technologies website",
    category: "Freelance web development",
    status: "completed",
    summary:
      "A multi-page corporate website presenting the organisation's services and business offerings.",
    highlights: [
      "Designed, developed and launched the multi-page corporate website.",
      "Implemented responsive layouts and navigation for use across devices.",
      "Integrated an enquiry mechanism for prospective customers.",
      "Worked on site structure and search visibility.",
    ],
    technologies: [],
    featured: false,
    scopeNote:
      "Freelance project. [TODO: add the live link and confirm the site is still online.]",
    todo: ["Live link", "Dates", "Technologies used", "Screenshots"],
  },
];
