import type { CaseStudy } from "./types";

export const caseStudies: CaseStudy[] = [
  {
    slug: "fleet-intelligence-bridge",
    role: "AI Engineering Intern (SIWES), contributor",
    period: "March 2026 to August 2026",
    problem: [
      "Structured fleet and maintenance data can answer most operational questions, but only for someone who can write the query. Natural-language access promises to remove that barrier. The difficulty is that real questions are not tidy. Some name a field directly, such as fuel cost last month. Others are semantic and imprecise, such as which vehicles are due for maintenance.",
      "A language model asked to answer such questions directly will sometimes produce a confident number that is wrong. For cost and maintenance data, a wrong number is worse than no answer.",
    ],
    context: [
      "The work was done during a SIWES internship at SysServe. SysServe already ran a Java-based Enterprise Asset Management (EAM) platform that holds the structured data. The AI layer was therefore designed as a separate Python and Dify service that talks to that platform over REST, not as a replacement for it.",
      "I contributed to the design and development as an intern. This was not a solo build, and this page describes my part of it.",
    ],
    contribution: [
      "Contributed to the design and development of the Fleet Intelligence Bridge, an AI-enabled architecture connecting natural-language requests to structured fleet and maintenance information.",
      "Developed Dify-orchestrated text-to-SQL workflows, including prompt and schema routing.",
      "Implemented Python retrieval components: a retrieval sidecar, a user-intent registry and a semantic query benchmark suite for routing and evaluation.",
      "Developed and tested Qdrant collection and embedding-ingestion components, with Redis-based caching and session state.",
      "Built and tested the REST API integration between the Python and Dify layer and the Java-based EAM platform.",
      "Explored data synchronisation options, including Apache Airflow DAGs and Delta Sync logic.",
    ],
    diagram: {
      key: "sysserve",
      title: "Fleet Intelligence Bridge: simplified component diagram",
      caption:
        "A question enters a four-step Dify workflow: intent classification, a conditional branch, SQL generation with schema routing, and result interpretation. A Python retrieval sidecar (intent registry, Qdrant, Redis) supports the workflow. SQL execution against fleet and maintenance data does the arithmetic. A REST API connects the AI layer to the existing Java EAM platform. A dashed box marks synchronisation approaches that were explored and not taken as the final approach. The diagram is simplified and shows relationships, not a deployment.",
    },
    decisions: [
      {
        title: "Route the question before generating SQL",
        reasoning: [
          "The workflow classifies intent first and then branches, so the SQL generator receives a prompt and schema scoped to the kind of question being asked. Writing SQL against a narrow, relevant slice of the schema leaves less room to choose the wrong table.",
          "It also makes failures easier to locate. A bad answer is either a routing error or a generation error, not a vague mixture of the two.",
        ],
      },
      {
        title: "Keep arithmetic out of the model",
        reasoning: [
          "Numerical and financial calculations are delegated to SQL execution. The model translates: question to query, and result to explanation. The database does the sums, averages and cost totals.",
          "This makes every number in an answer traceable to a query that can be inspected, which matters when the numbers are costs.",
        ],
      },
      {
        title: "Add semantic retrieval for imprecise questions",
        reasoning: [
          "A question like which vehicles are due for maintenance does not map onto one column. A retrieval sidecar with a user-intent registry and Qdrant embeddings lets the system match imprecise phrasing to known intents and schema concepts before SQL is generated.",
          "Redis supplies caching and session state, so repeated work is not redone and a conversation can carry context.",
        ],
      },
      {
        title: "Measure routing instead of judging it by eye",
        reasoning: [
          "A semantic query benchmark suite evaluates query routing against a fixed set of test questions. Without one, every change to a prompt or to the intent registry is a guess about whether things improved.",
          "No benchmark results are published on this page.",
        ],
      },
      {
        title: "Integrate over REST and keep the AI layer separate",
        reasoning: [
          "The Python and Dify layer talks to the existing Java platform through a REST API. That keeps the AI components independent of the Java codebase: they can be changed, tested and replaced without touching the platform, and the platform does not need to know how answers are produced.",
        ],
      },
      {
        title: "Evaluate synchronisation options before committing",
        reasoning: [
          "I explored Apache Airflow DAGs and Delta Sync logic for keeping data in step, and evaluated them before settling on a more suitable approach.",
          "[TODO: describe the approach that was chosen and why the alternatives were set aside.]",
        ],
      },
    ],
    implementation: [
      "Dify workflow with four steps: intent classifier, conditional branch, SQL generator with schema routing, and result interpreter.",
      "Python services, built with FastAPI, for the retrieval components and the user-intent registry.",
      "Qdrant collections with an embedding-ingestion component for semantic retrieval.",
      "Redis for caching and session state.",
      "A REST integration layer between the AI service and the Java EAM platform.",
      "A semantic query benchmark suite covering query categories such as reliability, predictive maintenance, cost and fleet status.",
    ],
    evidence: {
      heading: "Developed, tested and deployed",
      intro:
        "These are different claims, so they are kept apart. The internship project status was: core components and integrations were developed and tested locally, and the system was not deployed for regular operational use.",
      columns: ["Component", "Developed and tested locally", "Deployed for regular use"],
      rows: [
        ["Dify text-to-SQL workflows with prompt and schema routing", "Yes", "No"],
        ["Retrieval sidecar and user-intent registry", "Yes", "No"],
        ["Semantic query benchmark suite", "Yes", "No"],
        ["Qdrant collection and embedding ingestion", "Yes", "No"],
        ["Redis caching and session state", "Yes", "No"],
        ["REST integration with the Java EAM platform", "Yes", "No"],
        ["Airflow DAGs and Delta Sync logic", "Explored, not the final approach", "No"],
      ],
      notes: [
        "Adopted in the eventual implementation: some experimental components were not adopted. [TODO: specify which components were adopted and which were not.]",
      ],
    },
    limits: [
      "Not deployed for regular operational use during the internship.",
      "Some experimental components were not adopted in the eventual implementation.",
      "Intern contribution to a team effort, not a solo build.",
      "No accuracy, latency, usage or cost figures are claimed.",
    ],
    openItems: [
      "Which components were adopted into the eventual implementation",
      "The synchronisation approach that was chosen and why",
      "Any benchmark results you are allowed to share",
      "Check the query categories listed under implementation",
    ],
  },
  {
    slug: "fleetiq",
    role: "Product concept, specification and front-end prototype",
    period: "[TODO: add dates]",
    problem: [
      "Fleet cost and condition information is often spread across fuel records, maintenance logs and vehicle registers. FleetIQ explores whether bringing these into one view could support institutional decisions: where fuel use looks unusual, which vehicles keep returning for maintenance, and what a fleet costs to run.",
      "It is a product exploration. The question it answers is not whether a model works but whether this is a view worth building for real.",
    ],
    context: [
      "FleetIQ is a front-end prototype made as a demonstration for institutional audiences such as university administrators and potential partners. It has no backend, uses synthetic data, and the AI behaviour is simulated.",
      "Nothing on this page, or in the prototype, should be read as evidence of customers, deployments or measured results. There are none.",
    ],
    contribution: [
      "Defined the product concept and wrote the specification for the screens and the story they tell.",
      "Produced the front-end prototype: fleet intelligence and operational monitoring views, fuel consumption analysis, and predictive-maintenance concepts.",
      "Designed the synthetic dataset and the simulated AI-assisted insights that support the walkthrough.",
    ],
    diagram: {
      key: "fleetiq",
      title: "FleetIQ prototype: what is built and what is simulated",
      caption:
        "A synthetic dataset feeds a front-end prototype with operational monitoring, fuel consumption analysis and maintenance concepts. An AI-assisted insights panel is simulated and no live model is involved. The output is a set of views for an institutional decision-maker. Solid boxes are built interface; dashed boxes are synthetic or simulated.",
    },
    decisions: [
      {
        title: "Synthetic data, stated plainly",
        reasoning: [
          "A demonstration needs data that looks plausible and tells a clear story. Presenting invented numbers as real would be misleading, so every figure in FleetIQ is synthetic and every page about it says so.",
        ],
      },
      {
        title: "Simulate the AI instead of faking a product",
        reasoning: [
          "The AI-assisted insights are simulated. They show the kind of decision support a real model could provide, in the format a decision-maker would see it.",
          "This lets someone judge whether the format is useful without depending on a model, a backend or access to real data. It also means the prototype makes no claim about model accuracy, because there is no model.",
        ],
      },
      {
        title: "Front end only, to test the idea cheaply",
        reasoning: [
          "With no backend the prototype can be shown anywhere and cannot expose real data. The cost is that it demonstrates nothing about performance, data quality or integration with an existing fleet system.",
        ],
      },
      {
        title: "Separate what is demonstrated from what is claimed",
        reasoning: [
          "The table below lists each part of the prototype and whether it is real code, synthetic data, simulated behaviour or only a concept. Predictive maintenance, in particular, is a concept in this prototype and not a trained model.",
        ],
      },
    ],
    implementation: [
      "React and TypeScript front end built with Vite and styled with Tailwind CSS.",
      "Charts for fuel and cost analysis built with Recharts.",
      "A bundled synthetic dataset of vehicles, fuel records and maintenance records.",
      "Scripted AI-assisted insights shown alongside the data.",
    ],
    evidence: {
      heading: "What is real and what is simulated",
      columns: ["Element", "Nature", "Notes"],
      rows: [
        [
          "Vehicle, fuel and maintenance records",
          "Synthetic",
          "Generated for the demonstration. Not real fleet data.",
        ],
        [
          "Charts, tables and navigation",
          "Real interface code",
          "Display and analyse the synthetic data.",
        ],
        [
          "AI-assisted insights",
          "Simulated",
          "No live model. Not a measure of model capability.",
        ],
        [
          "Predictive maintenance",
          "Concept",
          "Illustrated in the interface. No trained model.",
        ],
        [
          "Backend and integrations",
          "None",
          "No server, database or connection to a fleet system.",
        ],
        ["Customers, pilots and deployments", "None", "No claim is made."],
      ],
    },
    limits: [
      "All data is synthetic and the AI behaviour is simulated.",
      "No backend, no integration with a real fleet system.",
      "No customers, deployments or validated results.",
      "It is a prototype and a product exploration, not a product.",
    ],
    openItems: [
      "Dates",
      "Confirm the technology list matches what was built",
      "Confirm which parts you wrote yourself and which were generated with AI assistance, so the contribution wording is exact",
      "Screenshots of the prototype",
    ],
  },
  {
    slug: "learning-hub-africa",
    role: "Director of Tutor Management and Platform Developer",
    period: "November 2026 to present",
    problem: [
      "Learning Hub, an organisation within AFIT, runs paid tutorial classes. Running them means collecting student information, finding times that fit around each student's lecture timetable, and recruiting and managing tutors. Without a shared system these are separate chores handled in separate places.",
      "The platform's job is to put onboarding, scheduling and tutor management behind one administrative view.",
    ],
    context: [
      "I am both the person coordinating tutors and one of the people building the platform. That combination matters: requirements come from the daily work of engaging and assigning tutors rather than from a specification written at a distance.",
      "The classes are held in person on campus. The platform therefore handles administration, not teaching delivery.",
    ],
    contribution: [
      "Coordinate tutor management: tutor engagement, assignment coordination and organisational operations.",
      "Implemented a student biodata onboarding workflow.",
      "Developed an AI-assisted timetable upload module that extracts and processes scheduling information from uploaded timetables.",
      "Implemented an administrative dashboard with analytics, event management and an invite-only tutor recruitment funnel.",
      "Translate organisational requirements into platform functionality and structured digital workflows.",
    ],
    diagram: {
      key: "learning-hub",
      title: "Learning Hub Africa platform: modules and users",
      caption:
        "Students use biodata onboarding and timetable upload. Tutor management uses the administrative dashboard. Invited tutors enter through the invite-only recruitment funnel. All modules sit in one Next.js and TypeScript application backed by a PostgreSQL database through Prisma. Online payments were in the first-phase scope and their status is to be confirmed, shown dashed.",
    },
    decisions: [
      {
        title: "Scope the platform to administration, not teaching",
        reasoning: [
          "Classes happen on campus, so there are no virtual classrooms, resource vaults or learning-management features. Leaving them out keeps the platform focused on what the organisation actually needs: registering students, scheduling and running the operation.",
        ],
      },
      {
        title: "Extract timetables instead of retyping them",
        reasoning: [
          "Finding times that suit a class means knowing when students are already busy. Typing timetables in by hand is slow and error-prone, so the module extracts scheduling information from an uploaded timetable.",
          "The module is described as AI-assisted on purpose: extraction feeds scheduling, and does not replace a person checking it. [TODO: describe how extracted schedules are checked or corrected.]",
        ],
      },
      {
        title: "Recruit tutors by invitation",
        reasoning: [
          "The tutor funnel is invite-only. The organisation decides who can enter the system, and each tutor can be traced to an invitation.",
        ],
      },
      {
        title: "Keep the code modular with strict TypeScript",
        reasoning: [
          "Interface components, database queries and API routes are kept in separate modules. A change to one, such as swapping a payment provider, then does not spread through the others, and strict typing catches mismatches early.",
        ],
      },
    ],
    implementation: [
      "Next.js (App Router) and TypeScript, styled with Tailwind CSS.",
      "PostgreSQL database accessed through Prisma.",
      "Student biodata onboarding with a personal account for each student.",
      "Timetable upload with AI-assisted extraction of schedules.",
      "Administrative dashboard: analytics, event management and invite-only tutor recruitment.",
    ],
    evidence: {
      heading: "Module status",
      intro:
        "The platform is still in development. Modules below are described as the CV records them. Which modules are live for real users has not been confirmed.",
      columns: ["Module", "What it does", "Build status"],
      rows: [
        [
          "Student biodata onboarding",
          "Collects and manages student information",
          "Implemented",
        ],
        [
          "Timetable upload",
          "Extracts scheduling information from uploaded timetables",
          "Developed",
        ],
        ["Administrative dashboard", "Analytics and event management", "Implemented"],
        [
          "Invite-only tutor recruitment",
          "Controlled entry for new tutors",
          "Implemented",
        ],
        [
          "Online payments for classes",
          "Part of the first-phase scope",
          "[TODO: confirm status]",
        ],
      ],
      notes: ["Live for real users: [TODO: state which modules are live]."],
    },
    limits: [
      "The platform is in development. Several modules work; the whole is not finished.",
      "Which modules are live is not stated here until confirmed.",
      "No user counts, usage figures or outcomes are claimed.",
    ],
    openItems: [
      "Which modules are live for real users",
      "How extracted timetables are checked or corrected",
      "Status of online payments and any attendance feature",
      "Screenshots",
    ],
  },
  {
    slug: "computational-physics-and-machine-learning",
    role: "Student researcher",
    period: "[TODO: add dates]",
    problem: [
      "A neural network gives an answer without a reason. Two questions follow from that. For a text classifier, which words did the prediction depend on? And for a physical system, can the law that governs it be built into training, so that a network solves a differential equation instead of only fitting data?",
      "Both are about trust. An answer is more useful when you can see why a model gave it, or when the model is forced to respect something you know to be true.",
    ],
    context: [
      "These are academic research and exploration projects alongside the B.Sc. Physics with Electronics at AFIT. They are described as work done and questions asked, not as findings.",
      "Computational space physics is a further final-year research direction. No results from it are claimed.",
    ],
    contribution: [
      "Developed a CNN-based text classification model as part of an academic research project.",
      "Applied Layer-wise Relevance Propagation to investigate how input features contribute to the model's predictions.",
      "Implemented a physics-informed neural network for second-order differential equations, using TensorFlow in Google Colab.",
      "Incorporated physical constraints into the training objective.",
    ],
    diagram: {
      key: "research",
      title: "Two strands: explaining a classifier and training with physics",
      caption:
        "Top: an input sentence goes through a CNN classifier to a prediction, and Layer-wise Relevance Propagation passes relevance back to the input to give a score for each word. Bottom: a second-order differential equation and its conditions define a loss; a neural network proposes a solution, automatic differentiation provides its derivatives, the loss measures how far the proposal is from satisfying the equation, and training updates the network to reduce it.",
    },
    decisions: [
      {
        title: "Explain a prediction after the fact with LRP",
        reasoning: [
          "Layer-wise Relevance Propagation starts from a classifier's output and redistributes it backwards through the layers according to each unit's contribution. It ends with a relevance score for each input feature, which for text means each word or token.",
          "It answers what a prediction depended on without changing the model, which makes it a way to inspect a classifier rather than to improve it.",
        ],
      },
      {
        title: "Use a CNN as the model to explain",
        reasoning: [
          "A convolutional network scans a sentence for local patterns. Its structure is simple enough that relevance can be traced back to words, which makes it a sensible first model for an explainability study.",
        ],
      },
      {
        title: "Put the physics in the loss",
        reasoning: [
          "In a physics-informed neural network the governing law is part of the training objective. The network maps an input such as time to a candidate solution. Automatic differentiation gives its derivatives, and a second-order equation needs the second derivative. The loss then penalises how much the candidate violates the equation and its conditions.",
          "Training therefore searches for a function that satisfies the physics, not one that only matches data points. [TODO: name the equations solved.]",
        ],
      },
      {
        title: "Be strict about what counts as a result",
        reasoning: [
          "A network that lowers its loss has not necessarily found the right solution. The answer has to be compared with a known analytic or numerical solution before it counts as a result.",
          "No result from either strand is claimed on this page. [TODO: state what the physics-informed network was checked against and how close it came, if you want to include a result.]",
        ],
      },
    ],
    implementation: [
      "Python text classification with a convolutional neural network.",
      "Layer-wise Relevance Propagation applied to the trained classifier.",
      "TensorFlow implementation of a physics-informed neural network, developed in Google Colab.",
      "NumPy and Matplotlib for numerical work and plotting.",
    ],
    evidence: {
      heading: "Status of each strand",
      columns: ["Strand", "What exists", "Results claimed"],
      rows: [
        ["Explainable text classification", "CNN classifier with LRP applied", "None"],
        [
          "Physics-informed neural network",
          "Implementation for second-order differential equations",
          "None",
        ],
        ["Computational space physics", "Final-year research direction", "None"],
      ],
      notes: ["All three are research exploration."],
    },
    limits: [
      "Exploration and ongoing study. No published or completed results are claimed.",
      "The notebooks, datasets and comparisons that would support a result are not shown here.",
    ],
    openItems: [
      "Dates and context for each project",
      "Dataset and framework used for the CNN",
      "Which equations the PINN solved and how the solution was checked",
      "Notebook links or write-ups",
    ],
  },
];
