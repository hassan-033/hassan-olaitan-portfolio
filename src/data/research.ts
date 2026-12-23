import type { ResearchItem } from "./types";

export const research: ResearchItem[] = [
  {
    slug: "explainable-text-classification",
    title: "Explainable text classification: CNNs and Layer-wise Relevance Propagation",
    status: "research",
    stage: "exploration",
    summary:
      "An academic research project on how a convolutional network classifies text and which input features drive its predictions.",
    highlights: [
      "Developed a CNN-based text classification model.",
      "Applied Layer-wise Relevance Propagation to examine how input features contribute to predictions.",
      "Explored explainability techniques for interpreting classification outputs.",
    ],
    technologies: [
      "Python",
      "Convolutional neural networks",
      "Layer-wise Relevance Propagation",
    ],
    results: [],
    todo: [
      "Add results, write-up or link if available",
      "Confirm exploration vs ongoing study",
    ],
  },
  {
    slug: "physics-informed-neural-network",
    title: "Physics-informed neural network for second-order differential equations",
    status: "research",
    stage: "exploration",
    summary:
      "An implementation of a physics-informed neural network that solves second-order differential equations by building physical constraints into training.",
    highlights: [
      "Implemented a physics-informed neural network for second-order differential equations.",
      "Incorporated physical constraints into the training objective.",
      "Explored neural-network approaches to computational and mathematical physics problems.",
    ],
    technologies: ["Python", "TensorFlow", "Google Colab"],
    results: [],
    todo: [
      "Add results, plots or notebook link if available",
      "Confirm exploration vs ongoing study",
    ],
  },
  {
    slug: "computational-space-physics",
    title: "Computational space physics",
    status: "research",
    stage: "exploration",
    summary:
      "Final-year research in computational space physics. An ongoing research direction at the proposal and methodology stage.",
    highlights: [
      "Developing a research proposal that specifies the data and its duration, nowcasting and forecasting approaches, and the models to be used or developed.",
    ],
    technologies: [],
    results: [],
    todo: [
      "Whether to name the supervisor publicly",
      "Final scope once the proposal is approved",
    ],
  },
];
