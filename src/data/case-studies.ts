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
      "Developed Dify-orchestrated text-to-SQL workflows, including prompt and schema routing, and ran them locally.",
      "Implemented Python retrieval components: a retrieval sidecar, a user-intent registry and a semantic query benchmark suite for routing and evaluation.",
      "Worked on Qdrant embedding ingestion for semantic retrieval, and on Redis-based caching and session state.",
      "Built and tested the REST API integration between the Python and Dify layer and the Java-based EAM platform.",
      "Explored data synchronisation options, including Apache Airflow DAGs and Delta Sync logic, experimentally.",
    ],
    diagram: {
      key: "sysserve",
      title: "Fleet Intelligence Bridge: simplified component diagram",
      caption:
        "A natural-language question goes to Dify workflows that route it to a prompt and schema and generate SQL. SQL execution against fleet and maintenance data does the arithmetic. A Python retrieval sidecar (intent registry, Qdrant, Redis) supports the workflows, and a semantic query benchmark evaluates query routing. A REST API connects the AI layer to the existing Java EAM platform. A dashed box marks synchronisation approaches that were explored experimentally and are not part of the final implementation. The diagram is simplified and shows relationships, not a deployment.",
    },
    decisions: [
      {
        title: "Route the question before generating SQL",
        reasoning: [
          "The workflow uses prompt and schema routing, so the SQL generator works from a prompt and schema scoped to the kind of question being asked. Writing SQL against a narrow, relevant slice of the schema leaves less room to choose the wrong table.",
          "It also makes failures easier to locate. A bad answer is either a routing error or a generation error, not a vague mixture of the two.",
        ],
      },
      {
        title: "Keep arithmetic out of the model",
        reasoning: [
          "Numerical and financial calculations are delegated to SQL execution. The model translates a question into a query. The database does the sums, averages and cost totals.",
          "This makes every number in an answer traceable to a query that can be inspected, which matters when the numbers are costs.",
        ],
      },
      {
        title: "Add semantic retrieval for imprecise questions",
        reasoning: [
          "A question like which vehicles are due for maintenance does not map onto one column. A retrieval sidecar with a user-intent registry and Qdrant embeddings lets the system match imprecise phrasing to known intents before SQL is generated.",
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
          "I explored Apache Airflow DAGs and Delta Sync logic for data synchronisation and evaluated them before settling on a more suitable approach. Both were experimental and are not part of the final implementation.",
          "Trying them was cheap compared with building the system around the wrong one.",
        ],
      },
    ],
    implementation: [
      "Dify workflows for text-to-SQL, with prompt and schema routing.",
      "Python services for the retrieval sidecar and the user-intent registry.",
      "A semantic query benchmark suite for query routing and evaluation.",
      "Embedding ingestion for Qdrant collections, used for semantic retrieval.",
      "Redis for caching and session state.",
      "A REST integration layer between the AI service and the Java EAM platform.",
    ],
    evidence: {
      heading: "Developed, tested and deployed",
      intro:
        "These are different claims, so they are kept apart. The internship project status was: components were developed and tested locally, and the system was not deployed for regular operational use.",
      columns: ["Component", "Status", "Deployed for regular use"],
      rows: [
        [
          "Dify text-to-SQL workflows with prompt and schema routing",
          "Developed and run locally",
          "No",
        ],
        ["Retrieval sidecar and user-intent registry", "Developed locally", "No"],
        ["Semantic query benchmark suite", "Developed locally", "No"],
        ["Qdrant embedding ingestion", "Developed and tested locally", "No"],
        ["Redis caching and session state", "Developed and tested locally", "No"],
        ["REST integration with the Java EAM platform", "Built and tested locally", "No"],
        [
          "Airflow DAGs and Delta Sync logic",
          "Explored experimentally; not in the final implementation",
          "No",
        ],
      ],
      notes: [
        "Some experimental components were not adopted in the eventual implementation. Airflow DAGs and Delta Sync logic are among them.",
      ],
    },
    limits: [
      "Not deployed for regular operational use during the internship.",
      "Some experimental components were not adopted in the eventual implementation.",
      "Intern contribution to a team effort, not a solo build.",
      "No accuracy, latency, usage or cost figures are claimed.",
    ],
    openItems: [
      "Which other experimental components were not adopted",
      "The approach chosen instead of Airflow and Delta Sync",
      "The exact Dify workflow structure and the benchmark categories",
      "Any benchmark results you are allowed to share",
    ],
  },
  {
    slug: "fleetiq",
    role: "Product concept, design and prototype implementation",
    period: "2026",
    problem: [
      "Fleet cost and condition information is often spread across fuel records, maintenance logs and vehicle registers. FleetIQ explores whether bringing these into one view could support institutional decisions: where fuel use looks unusual, which vehicles keep returning for maintenance, and what a fleet costs to run.",
      "It is a product exploration. The question it answers is not whether a model works but whether this is a view worth building for real.",
    ],
    context: [
      "FleetIQ is a front-end prototype made as a demonstration for institutional audiences such as university administrators and potential partners. It has no backend, is not connected to any real institutional vehicles, uses synthetic data, and the AI behaviour is simulated.",
      "Nothing on this page, or in the prototype, should be read as evidence of customers, deployments or measured results. There are none.",
    ],
    contribution: [
      "Developed the product concept and framed the institutional problem it addresses.",
      "Defined the modules and functionality: fleet intelligence and operational monitoring, fuel consumption analysis, and predictive-maintenance concepts.",
      "Designed the prototype experience.",
      "Wrote the original HTML, CSS and JavaScript implementation.",
      "Defined the synthetic demonstration data and the simulated AI-assisted insights.",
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
          "The AI-assisted insights are simulated rather than generated by a real predictive system. They show the kind of decision support a real model could provide, in the format a decision-maker would see it.",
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
      "A self-contained front-end prototype written in HTML, CSS and JavaScript.",
      "Charts and indicators drawn as inline SVG.",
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
      "No backend, and no integration with a real fleet system.",
      "No customers, deployments or validated results.",
      "It is a prototype and a product exploration, not a product.",
    ],
    openItems: [
      "Confirm the prototype has been run and tested in a browser since it was first shared",
      "Whether it was later rebuilt with another framework",
      "Exact dates",
      "Screenshots",
      "Where any later AI-assisted development should be distinguished from your own implementation",
    ],
  },
  {
    slug: "learning-hub-africa",
    role: "Director of Tutor Management and Platform Developer",
    period: "November 2026 to present",
    problem: [
      "Learning Hub, an organisation within AFIT, runs paid tutorial classes. Running them means collecting student information, finding times that fit around each student's lecture timetable, managing events, and recruiting and managing tutors. Without a shared system these are separate chores handled in separate places.",
      "The platform's job is to put onboarding, scheduling, events and tutor management behind one administrative view.",
    ],
    context: [
      "I am both the person coordinating tutors and one of the people building the platform. That combination matters: requirements come from the daily work of engaging and assigning tutors rather than from a specification written at a distance.",
      "The classes are held in person on campus. The platform therefore handles administration, not teaching delivery.",
    ],
    contribution: [
      "Coordinate tutor management: tutor engagement, assignment coordination and organisational operations.",
      "Implemented a student biodata onboarding workflow.",
      "Developed an AI-assisted timetable upload module that extracts and processes scheduling information from uploaded timetables.",
      "Implemented an administrative dashboard with analytics and event management.",
      "Implemented an invite-only tutor recruitment funnel.",
      "Translate organisational requirements into platform functionality and structured digital workflows.",
    ],
    diagram: {
      key: "learning-hub",
      title: "Learning Hub Africa platform: modules and users",
      caption:
        "Students use biodata onboarding and timetable upload. Tutor management uses the administrative dashboard, which covers analytics and event management. Invited tutors enter through the invite-only recruitment funnel. All modules belong to one platform.",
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
        ],
      },
      {
        title: "Recruit tutors by invitation",
        reasoning: [
          "Entry to the tutor funnel is by invitation, so the organisation decides who can apply instead of leaving the funnel open.",
        ],
      },
      {
        title: "Build from the operating role",
        reasoning: [
          "Because I coordinate tutors as well as build the platform, I can test each workflow against how the work is actually done, and change the workflow when it does not fit.",
        ],
      },
    ],
    implementation: [
      "Student biodata onboarding.",
      "Timetable upload with AI-assisted extraction of schedules.",
      "Administrative dashboard with analytics and event management.",
      "Invite-only tutor recruitment funnel.",
    ],
    evidence: {
      heading: "Module status",
      intro:
        "These modules work. The platform as a whole is still in development, and this page does not claim real-world usage.",
      columns: ["Module", "What it does", "Status"],
      rows: [
        [
          "Student biodata onboarding",
          "Collects and manages student information",
          "Working",
        ],
        [
          "Timetable upload",
          "Extracts scheduling information from uploaded timetables",
          "Working",
        ],
        [
          "Administrative analytics",
          "Shows organisational analytics in the dashboard",
          "Working",
        ],
        ["Event management", "Manages events from the dashboard", "Working"],
        ["Invite-only tutor recruitment", "Controls how new tutors enter", "Working"],
      ],
    },
    limits: [
      "The platform is in development. Several modules work; the whole is not finished.",
      "No claim is made about how many people use it, or which modules are in daily use.",
      "No user counts, usage figures or outcomes are claimed.",
    ],
    openItems: [
      "Technology stack",
      "Whether each module is used by real users",
      "How extracted timetables are checked or corrected",
      "Status of online payments",
      "Whether every student receives an individual account",
      "Screenshots",
    ],
  },
  {
    slug: "computational-physics-and-machine-learning",
    role: "Student researcher",
    period: "Alongside the B.Sc. Physics with Electronics",
    problem: [
      "A neural network gives an answer without a reason. Two questions follow from that. For a text classifier, which words did the prediction depend on? And for a physical system, can the law that governs it be built into training, so that a network solves a differential equation instead of only fitting data?",
      "Both are about trust. An answer is more useful when you can see why a model gave it, or when the model is forced to respect something you know to be true.",
    ],
    context: [
      "These are academic research and exploration projects alongside the B.Sc. Physics with Electronics at AFIT. They are described as work done and questions asked, not as findings.",
      "The third strand is my final-year research in computational space physics. It is an ongoing research direction at the proposal and methodology stage, not a completed piece of research.",
    ],
    contribution: [
      "Developed a CNN-based text classification model as part of an academic research project.",
      "Applied Layer-wise Relevance Propagation to investigate how input features contribute to the model's predictions.",
      "Implemented a physics-informed neural network for second-order differential equations, using TensorFlow in Google Colab.",
      "Incorporated physical constraints into the training objective.",
      "Developing a final-year research proposal in computational space physics. The methodology being specified covers the data and its duration, nowcasting and forecasting approaches, and the models to be used or developed.",
    ],
    diagram: {
      key: "research",
      title: "Two strands: explaining a classifier and training with physics",
      caption:
        "Top: an input sentence goes through a CNN classifier to a prediction, and Layer-wise Relevance Propagation passes relevance back to the input to give a score for each word. Bottom: a second-order differential equation and its conditions define a loss; a neural network proposes a solution, automatic differentiation provides its derivatives, the loss measures how far the proposal is from satisfying the equation, and training updates the network to reduce it. The space physics research is not shown because it has no results to diagram yet.",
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
          "Training therefore searches for a function that satisfies the physics, not one that only matches data points.",
        ],
      },
      {
        title: "Be strict about what counts as a result",
        reasoning: [
          "A network that lowers its loss has not necessarily found the right solution. The answer has to be compared with a known analytic or numerical solution before it counts as a result.",
          "For that reason no result from any strand is claimed on this page, and the space physics work is described as a research direction and not as research that has been completed.",
        ],
      },
      {
        title: "Specify the method before running the model",
        reasoning: [
          "For the space physics proposal, the questions to settle first are what data is used and over what duration, how nowcasting and forecasting will be approached, and which models will be used or developed. Fixing those first keeps the later results honest, because they cannot be quietly adjusted to fit.",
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
        [
          "Computational space physics",
          "Final-year research direction, at proposal and methodology stage",
          "None",
        ],
      ],
      notes: [
        "All three are research exploration. The first two have working implementations; the third is a research direction that has not produced results yet.",
      ],
    },
    limits: [
      "Exploration and ongoing study. No published or completed results are claimed.",
      "The space physics work is a research direction, not completed research.",
      "The datasets, notebooks and comparisons that would support a result are not shown here.",
    ],
    openItems: [
      "CNN dataset and framework",
      "PINN equation, boundary conditions and numerical validation",
      "Whether to name your supervisor publicly",
      "Notebook links or write-ups",
    ],
  },
];
