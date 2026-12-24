import type { CaseStudy } from "./types";

export const caseStudies: CaseStudy[] = [
  {
    slug: "fleet-intelligence-bridge",
    role: "AI Engineering Intern (SIWES), contributor",
    period: "March 2026 to August 2026",
    problem: [
      "Structured fleet and maintenance data can answer most operational questions, but only for someone who can write the query. Natural-language access promises to remove that barrier. The difficulty is that real questions are not tidy. Some name a field directly, such as fuel cost last month. Others are semantic and imprecise, such as which vehicles are due for maintenance.",
      "A language model asked to answer such questions directly will sometimes produce a confident number that is wrong. For cost and maintenance data, a wrong number is worse than no answer. An early prototype showed it: auditing it for hallucinations found the model fabricating totals when asked to sum maintenance costs across several job cards.",
    ],
    context: [
      "The work was done during a SIWES internship in SysServe's Backend and AI Engineering department. SysServe already ran a Java-based Enterprise Asset Management (EAM) platform that holds the structured data. The AI layer was therefore designed as a separate Python and Dify service that talks to that platform over REST, not as a replacement for it.",
      "I contributed to the design and development as an intern. This was not a solo build, and this page describes my part of it.",
    ],
    contribution: [
      "Contributed to the design and development of the Fleet Intelligence Bridge, an AI-enabled architecture connecting natural-language requests to structured fleet and maintenance information.",
      "Developed Dify-orchestrated text-to-SQL workflows, including prompt and schema routing, and ran them locally.",
      "Developed an intent classifier that routes queries and builds targeted SQL, and refactored the Python backend into a decoupled execution layer restricted to read-only queries.",
      "Implemented Python retrieval components: a retrieval sidecar, a user-intent registry and a semantic query benchmark suite for routing and evaluation.",
      "Worked on Qdrant embedding ingestion for semantic retrieval, and on Redis-based caching and session state.",
      "Built and tested the REST API integration between the Python and Dify layer and the Java-based EAM platform.",
      "Explored data synchronisation options, including Apache Airflow DAGs and Delta Sync logic, experimentally.",
    ],
    diagram: {
      key: "sysserve",
      title: "Fleet Intelligence Bridge: simplified component diagram",
      caption:
        "A natural-language question goes to Dify workflows that route it to a prompt and schema and generate SQL. Read-only SQL execution against fleet and maintenance data does the arithmetic. A Python retrieval sidecar (intent registry, Qdrant, Redis) supports the workflows, and a semantic query benchmark evaluates query routing. A REST API connects the AI layer to the existing Java EAM platform. A dashed box marks synchronisation approaches that were explored experimentally and are not part of the final implementation. The diagram is simplified and shows relationships, not a deployment.",
    },
    decisions: [
      {
        title: "Route the question before generating SQL",
        reasoning: [
          "The workflow uses prompt and schema routing, so the SQL generator works from a prompt and schema scoped to the kind of question being asked. Writing SQL against a narrow, relevant slice of the schema leaves less room to choose the wrong table.",
          "The first prototype passed whole database columns into the model's context, which made responses slow and used up the allocated API token quota. An intent classifier that routes a query by what the user supplies, such as a plate number or a maintenance request identifier, lets the system build targeted SQL joins that fetch only the rows needed.",
          "It also makes failures easier to locate. A bad answer is either a routing error or a generation error, not a vague mixture of the two.",
        ],
      },
      {
        title: "Keep arithmetic out of the model",
        reasoning: [
          "Numerical and financial calculations are delegated to SQL execution. The model translates a question into a query. The database does the sums, averages and cost totals.",
          "This makes every number in an answer traceable to a query that can be inspected, which matters when the numbers are costs.",
          "The generated SQL runs through a decoupled Python execution layer that accepts read-only SELECT queries only, so a query written by the model cannot modify the master database.",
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
        title: "Try synchronisation options experimentally",
        reasoning: [
          "Re-sending a full set of records on a schedule to keep the AI's context current put heavy load on the production database. I built a Delta Sync pipeline in Apache Airflow that pulled only the records added or changed since the last extraction, and ran it locally.",
          "It was an experimental component. Airflow DAGs and Delta Sync logic are not part of the final implementation.",
        ],
      },
      {
        title: "Keep large models out of the container build",
        reasoning: [
          "Baking multi-gigabyte embedding models into the Docker image caused a build hang that crashed the Docker daemon on the development machine. I changed the build to skip model downloads and fetch them at runtime into a persistent volume.",
          "My SIWES report records the build time falling from a hang of about 2.5 hours to under 100 seconds after the change.",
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
      "A decoupled Python execution layer that runs generated SQL under a read-only (SELECT) restriction.",
      "A Docker-based local development environment, with model downloads moved to runtime volumes.",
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
        ["Intent classifier", "Developed locally", "No"],
        ["Read-only Python execution layer for generated SQL", "Developed locally", "No"],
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
      "What the final synchronisation approach was (not stated publicly)",
      "The exact Dify workflow structure and the benchmark categories",
      "Any benchmark results you are allowed to share",
      "The SIWES report says the AI layer was architected, tested and deployed; the confirmed status here is developed and tested locally, not deployed for regular use. Confirm which is right",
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
    role: "Student; final-year researcher in computational space physics",
    period: "Alongside the B.Sc. Physics with Electronics",
    problem: [
      "Neural-network predictions are not always readily interpretable. Two questions follow from that. For a text classifier, which words did a prediction depend on? And for a physical system, can the law that governs it be built into training, so that a network solves a differential equation instead of only fitting data?",
      "Both are about trust. An answer is more useful when you can see why a model gave it, or when the model is forced to respect something you know to be true. The third strand, my final-year research, applies the same discipline to method: deciding how data, models and evaluation will work before reporting any result.",
    ],
    context: [
      "Three pieces of work are described here, and they are not the same kind of thing. The final-year research proposal in computational space physics is my academic research project. The text classification project was a side project and my first experience of machine learning. The physics-informed neural network is an exploration in computational physics.",
      "None of them is presented as a finding. Where a notebook produced measurements, they are reported as measurements from a single run.",
    ],
    contribution: [
      "Wrote the final-year research proposal on detecting and forecasting ionospheric irregularities over the West African equatorial region, and revised it to specify the data period, the nowcasting and forecasting methods and the models, for supervisor review.",
      "Built a multiscale convolutional text classifier for news topics with TensorFlow and Keras, and evaluated it on a held-out test set.",
      "Set up Layer-wise Relevance Propagation with the iNNvestigate library as a first exploration of explaining a classifier.",
      "Implemented a physics-informed neural network for second-order differential equations, using TensorFlow in Google Colab, and incorporated physical constraints into its training objective.",
    ],
    diagram: {
      key: "research",
      title: "Method overview: explaining a classifier and training with physics",
      caption:
        "Method overview, not a result. Top: an input sentence goes through a CNN classifier to a prediction, and Layer-wise Relevance Propagation passes relevance back to the input to give a score for each word. Bottom: a second-order differential equation and its conditions define a loss; a neural network proposes a solution, automatic differentiation provides its derivatives, the loss measures how far the proposal is from satisfying the equation, and training updates the network to reduce it. The space physics proposal is described on its research page and has no diagram here because it has no results to show.",
    },
    decisions: [
      {
        title: "Explain a prediction after the fact with LRP",
        reasoning: [
          "Layer-wise Relevance Propagation starts from a classifier's output and redistributes it backwards through the layers according to each unit's contribution. It ends with a relevance score for each input feature, which for text means each word or token.",
          "It answers what a prediction depended on without changing the model, which makes it a way to inspect a classifier rather than to improve it. In the text classification notebook it is set up with iNNvestigate but not yet applied to the trained model.",
        ],
      },
      {
        title: "Use parallel convolutions for text",
        reasoning: [
          "The classifier runs convolutions with kernel sizes 3, 4 and 5 side by side, so that it can pick up patterns spanning three, four or five consecutive words, then pools and combines them. Its structure is simple enough that relevance could later be traced back to words.",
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
          "For that reason the only measurements reported on these pages are the text classifier's test scores, which come straight from the notebook output, and they are described as single runs.",
        ],
      },
      {
        title: "Specify the method before running the model",
        reasoning: [
          "In the space physics proposal, the questions settled first are what data is used and over what period, how nowcasting and forecasting will be approached, and which models will be used or developed. The proposal also separates the data chronologically into training, validation and test periods and fits preprocessing on training data only, so that no information from the future reaches the model.",
          "Fixing the method first keeps later results honest, because they cannot be quietly adjusted to fit.",
        ],
      },
    ],
    implementation: [
      "Text classification: Python, TensorFlow and Keras, with scikit-learn for splits and metrics, NLTK for stopwords and iNNvestigate for the LRP setup.",
      "Physics-informed neural network: TensorFlow, developed in Google Colab, with NumPy and Matplotlib.",
      "Space physics proposal: proposed Python workflow for GNSS data processing, Random Forest, XGBoost and LSTM models with persistence and ARIMA baselines, and a visualisation platform. This is proposed, not built.",
    ],
    evidence: {
      heading: "Status of each strand",
      columns: ["Strand", "What exists", "Results"],
      rows: [
        [
          "Text classification (side project)",
          "Trained and evaluated multiscale CNN; LRP set up with iNNvestigate",
          "89.92% test accuracy for the second model on a held-out set of 24,000 articles, from a single notebook run. No LRP results.",
        ],
        [
          "Physics-informed neural network",
          "Implementation for second-order differential equations",
          "None reported",
        ],
        [
          "Computational space physics (final-year research)",
          "Revised proposal prepared for supervisor review",
          "None. Proposal stage.",
        ],
      ],
      notes: [
        "The text classification figure is a measurement from one run on one dataset and is not compared with published baselines.",
      ],
    },
    limits: [
      "The space physics work is at proposal stage. It is not a completed forecasting system and has no results.",
      "The text classifier's scores come from single notebook runs on one dataset. LRP has not been applied to the trained classifier.",
      "No result is claimed for the physics-informed neural network.",
      "The datasets, notebooks and comparisons that would support wider claims are not shown here.",
    ],
    openItems: [
      "PINN equation, boundary conditions and numerical validation",
      "Whether to name your supervisor publicly",
      "Outcome of the supervisor review of the proposal",
      "Whether LRP was applied to the trained classifier elsewhere",
    ],
  },
];
