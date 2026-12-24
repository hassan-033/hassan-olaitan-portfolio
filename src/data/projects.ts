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
      "Explored Apache Airflow DAGs and Delta Sync logic experimentally for data synchronisation. They were not included in the final implementation.",
    ],
    technologies: ["Python", "FastAPI", "SQL", "Dify", "Qdrant", "Redis"],
    featured: true,
    problem:
      "People who run fleets need answers from structured fleet and maintenance data, including imprecise questions such as which vehicles are due for maintenance, without writing SQL.",
    context:
      "SIWES internship at SysServe, March to August 2026, alongside an existing Java-based Enterprise Asset Management platform.",
    contribution:
      "Contributed to the AI layer: text-to-SQL workflows, retrieval components, embedding ingestion, caching and the REST integration.",
    approach: "Dify-orchestrated text-to-SQL workflows with prompt and schema routing.",
    scopeNote:
      "Core components and integrations were developed and tested locally. The system was not deployed for regular operational use during the internship. Some experimental components were not adopted in the eventual implementation. Hassan contributed to this work as an intern; it was not a solo build.",
    statusDetail:
      "Tested locally means the work ran and was tested in the internship environment. It does not mean the system was serving users in production.",
    todo: [
      "Which other experimental components were not adopted",
      "Architecture diagram or screenshots you can share",
    ],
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
    technologies: ["HTML", "CSS", "JavaScript", "SVG"],
    featured: true,
    problem:
      "FleetIQ explores whether an institution's fleet data could become one clear picture of fuel use, maintenance and cost that supports decisions.",
    context:
      "Product exploration built as a demonstration for institutional audiences. Synthetic data and simulated AI; no real fleet data.",
    contribution:
      "Product concept, institutional problem framing, module design, and the HTML, CSS and JavaScript prototype, including the synthetic data and simulated insights.",
    approach:
      "A front-end-only application with a synthetic dataset and simulated AI insights, so the idea can be judged without a backend or real data.",
    scopeNote:
      "FleetIQ is a functional prototype and product exploration. It uses synthetic data and simulated AI. It has no real fleet data, customers or deployments.",
    statusDetail:
      "Prototype: a working demonstration to explore the idea, using synthetic data and simulated AI.",
    todo: [
      "Confirm the prototype has been run and tested in a browser",
      "Screenshots",
      "Whether it was later rebuilt with another framework",
    ],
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
    problem:
      "An organisation that runs paid tutorial classes needs one place to onboard students, work around their timetables and manage tutors.",
    context:
      "Learning Hub Africa at AFIT. Director of Tutor Management and platform developer, November 2026 to present.",
    contribution:
      "Implemented student onboarding, AI-assisted timetable upload, and an administrative dashboard with analytics, events and invite-only tutor recruitment.",
    approach:
      "A modular platform in which each function is its own module. Classes are held on campus, so the platform handles administration, not teaching delivery.",
    scopeNote:
      "The platform is still being developed. The modules above work; the whole platform is not finished. No claim is made about real-world usage.",
    statusDetail:
      "In development: the platform is being built now. Several modules work; the whole is not finished.",
    todo: [
      "Technology stack",
      "Which modules are used by real users",
      "Payments status",
      "Screenshots",
    ],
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
    problem:
      "A business needed a clear public web presence for its services and a way for prospective customers to enquire.",
    context: "Freelance engagement.",
    contribution: "Design, development and launch of the site.",
    approach:
      "A responsive multi-page structure with clear navigation, an enquiry mechanism and attention to site structure for search visibility.",
    scopeNote: "Freelance project.",
    todo: [
      "Live URL (ramladglobaltech.com was considered; not confirmed)",
      "Dates",
      "Technologies used",
      "Screenshots",
    ],
  },
  {
    slug: "computational-physics-and-machine-learning",
    title: "Computational physics and machine learning",
    category: "Research and scientific computing",
    status: "research",
    summary:
      "Final-year research in computational space physics, a text classification side project, and a physics-informed neural network: work on making machine learning more trustworthy and on forecasting from physical data.",
    highlights: [
      "Wrote the final-year research proposal on detection and short-term prediction of ionospheric irregularities over the West African equatorial region.",
      "Built a CNN text classifier as a side project, my first experience of machine learning.",
      "Set up Layer-wise Relevance Propagation with the iNNvestigate library.",
      "Implemented a physics-informed neural network for second-order differential equations in TensorFlow.",
      "Incorporated physical constraints into the training objective.",
    ],
    technologies: ["Python", "TensorFlow", "Google Colab", "NumPy", "Matplotlib"],
    featured: false,
    problem:
      "Neural-network predictions are not always readily interpretable. Which words drive a text classifier, can physical law be built into training, and how should a forecasting study specify its data and method before running any model?",
    context:
      "Final-year academic research in computational space physics at AFIT, plus a text classification side project (my first experience of machine learning) and a physics-informed network exploration.",
    contribution:
      "Wrote the final-year research proposal, built and evaluated a CNN text classifier, set up LRP, and implemented a physics-informed neural network in TensorFlow.",
    approach:
      "A proposal that fixes data, models and evaluation before any result, a classifier evaluated on a held-out test set, and physics placed inside a network's training objective.",
    scopeNote:
      "The space physics work is a final-year research proposal and has no results. The text classifier's scores are single notebook runs on one dataset. No result is claimed for the physics-informed network.",
    statusDetail:
      "Research: a final-year proposal and explorations. Described as work done and questions asked, not as findings.",
    todo: [
      "Results, write-ups or notebook links",
      "PINN equation, conditions and validation",
      "CNN dataset and framework",
    ],
  },
];
