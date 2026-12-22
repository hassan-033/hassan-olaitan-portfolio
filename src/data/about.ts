import type { AboutBlock } from "./types";

export const aboutIntro =
  "I am a final-year Physics with Electronics student at the Air Force Institute of Technology in Kaduna, and I build AI-enabled software.";

export const aboutBlocks: AboutBlock[] = [
  {
    id: "background",
    title: "Background",
    paragraphs: [
      "I study Physics with Electronics at AFIT, Kaduna, and expect to graduate in 2027. The degree is where I learned to model a system, state its assumptions and check the result against something real.",
      "Alongside it I build software: a corporate website for Ramlad Global Technologies, AI engineering during an internship at SysServe, and an academic administration platform at Learning Hub Africa, where I also lead tutor management.",
    ],
  },
  {
    id: "interests",
    title: "What I work on",
    paragraphs: [
      "Three kinds of problem hold my attention. The first is systems that answer questions from structured data, which means text-to-SQL, retrieval and workflow orchestration. The second is the engineering around them: backend services and integration with existing enterprise software. The third is the science underneath machine learning, mainly explainability and physics-informed models.",
      "They share a question I keep returning to: how do you know the answer is right?",
    ],
  },
  {
    id: "connections",
    title: "How the disciplines connect",
    paragraphs: [
      "I do not treat physics, engineering, entrepreneurship and leadership as separate careers. They are four views of the same job, which is to understand a problem well enough to be trusted with it.",
    ],
    subsections: [
      {
        title: "Physics",
        paragraphs: [
          "Physics trains a specific habit: write down what you assume, find what is conserved or constrained, and distrust any result you cannot check. My research on physics-informed neural networks puts that habit inside a model, by making the physical law part of what the network is trained to satisfy.",
        ],
      },
      {
        title: "Engineering",
        paragraphs: [
          "The same habit shows up in my SysServe work. A language model is good at translating a question into a query and unreliable at arithmetic, so the arithmetic goes to SQL. Most engineering judgement is deciding where each tool can be trusted.",
        ],
      },
      {
        title: "Entrepreneurship",
        paragraphs: [
          "Entrepreneurship is the part where nobody hands you the problem. FleetIQ and Learning Hub Africa are my attempts to look at institutions, a vehicle fleet and a learning organisation, and ask what is actually costing them time or money. FleetIQ is a prototype and Learning Hub Africa is in development. Each is described at its real stage on the Ventures page.",
        ],
      },
      {
        title: "Leadership",
        paragraphs: [
          "I think of leadership as being someone others can trust to move things forward. That comes from the quality of what you deliver more than from a title. Coordinating tutors while building the platform they use keeps me close to the people the software is for.",
        ],
      },
    ],
  },
  {
    id: "learning",
    title: "How I learn and build",
    paragraphs: [
      "I learn from the problem in front of me instead of collecting material in case it is useful later. Before I read or watch something I ask what I will be able to do differently afterwards. If I cannot answer, it waits.",
      "I build small, testable first versions and say plainly what each piece of work is: tested locally, a prototype, in development, or research. That habit is the reason this site labels every project with its status.",
      "In my final year I am also working through physics from first principles with two coursemates, starting with classical mechanics, because I want the foundations to be solid and not only examinable.",
    ],
  },
  {
    id: "direction",
    title: "Where this is going",
    paragraphs: [
      "More of the same, deliberately: AI-enabled systems that solve real operational problems, research that is honest about what has and has not been shown, and organisations that grow around the work.",
      "Longer term I expect to build ventures and lead teams. Education is one area I care about, and Learning Hub Africa is where I am learning how an institution runs day to day.",
    ],
  },
];
