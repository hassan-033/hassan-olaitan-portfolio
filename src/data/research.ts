import type { ResearchItem } from "./types";

/**
 * Research entries. Every section below is limited to what has been verified:
 * the CV, the Phase 3 corrections, and general descriptions of the methods themselves.
 * No datasets, equations, results or references are claimed.
 */
export const research: ResearchItem[] = [
  {
    slug: "computational-space-physics",
    title: "Computational space physics",
    status: "research",
    stage: "ongoing-study",
    summary:
      "Final-year research in computational space physics. An ongoing study at the proposal and methodology stage, concerned with data selection, nowcasting and forecasting methods, and the models to use or develop.",
    areas: [
      "Data selection and duration",
      "Nowcasting",
      "Forecasting",
      "Models to use or develop",
    ],
    highlights: [
      "Developing a research proposal that specifies the data and its duration, nowcasting and forecasting approaches, and the models to be used or developed.",
    ],
    technologies: [],
    results: [],
    overview: {
      paragraphs: [
        "This is my final-year research project for the B.Sc. Physics with Electronics at AFIT. It is ongoing academic research, currently at the proposal and methodology stage.",
        "At this stage the proposal's job is to define how the work will be done before any model is run. The exact research question is being defined as part of that proposal.",
      ],
    },
    context: {
      paragraphs: [
        "Two terms recur in the scope of the proposal. Nowcasting estimates the present state of a system from current observations. Forecasting predicts how that state will evolve. Both depend on which data is used, over what period, and on the model that connects the data to a prediction.",
      ],
    },
    methodology: {
      paragraphs: [
        "The proposal is specifying its methodology. Three decisions are being defined:",
      ],
      points: [
        "Which data to use, and over what duration.",
        "Which nowcasting and forecasting methodologies to apply.",
        "Which models to use, and which to develop.",
      ],
    },
    contribution: {
      points: ["Developing the final-year research proposal, including its methodology."],
    },
    statusNote: {
      paragraphs: [
        "Ongoing academic research at the proposal and methodology stage. It is not a completed forecasting system, and no results are reported.",
      ],
    },
    limitations: {
      points: [
        "This is a research proposal in progress, not a completed forecasting system.",
        "No dataset, model or result is presented on this page.",
      ],
    },
    caseStudySlug: "computational-physics-and-machine-learning",
    todo: [
      "The exact research question, once the proposal is approved",
      "Whether to name the supervisor publicly",
      "Dataset, models and any references",
    ],
  },
  {
    slug: "explainable-text-classification",
    title: "Explainable text classification: CNNs and Layer-wise Relevance Propagation",
    status: "research",
    stage: "exploration",
    summary:
      "An academic research project on how a convolutional network classifies text and which input features drive its predictions.",
    areas: [
      "Convolutional neural networks",
      "Layer-wise Relevance Propagation",
      "Explainable machine learning",
      "Text classification",
    ],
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
    overview: {
      paragraphs: [
        "An academic research project on how a convolutional neural network classifies text, and which parts of the input drive its predictions.",
        "The work has two parts: a CNN-based text classification model, and the application of Layer-wise Relevance Propagation (LRP) to investigate how input features contribute to its predictions.",
      ],
    },
    question: {
      paragraphs: [
        "The project investigates how input features contribute to a CNN text classifier's predictions, and what explainability techniques can show about its outputs.",
      ],
    },
    context: {
      paragraphs: [
        "A neural network gives an answer without a reason. In text classification that matters: a label is easier to trust, or to challenge, when it can be traced to the words that produced it. Explainability techniques address this by attributing a prediction to features of the input.",
      ],
    },
    methodology: {
      paragraphs: [
        "Layer-wise Relevance Propagation starts from the classifier's output and redistributes it backwards through the layers, according to each unit's contribution, until it reaches the input. For text, the result is a relevance score for each word or token.",
        "LRP explains a trained model after the fact. It does not change the model.",
      ],
    },
    computational: {
      points: [
        "A convolutional neural network for text classification, implemented in Python.",
        "LRP applied to the trained classifier.",
      ],
    },
    contribution: {
      points: [
        "Developed the CNN-based text classification model as part of an academic research project.",
        "Applied Layer-wise Relevance Propagation to investigate the contribution of input features to the model's predictions.",
        "Explored explainability techniques for interpreting machine-learning classification outputs.",
      ],
    },
    statusNote: {
      paragraphs: [
        "Research exploration. The classifier and the LRP analysis exist as implementations; no results are reported here.",
      ],
    },
    limitations: {
      points: [
        "No evaluation results, datasets or example explanations are reported on this page.",
        "Relevance scores show what a prediction depended on. They are not, by themselves, evidence that the model is correct.",
      ],
    },
    caseStudySlug: "computational-physics-and-machine-learning",
    todo: [
      "Dataset and framework",
      "Results, write-up or notebook link",
      "Exploration vs ongoing study",
    ],
  },
  {
    slug: "physics-informed-neural-network",
    title: "Physics-informed neural network for second-order differential equations",
    status: "research",
    stage: "exploration",
    summary:
      "An implementation of a physics-informed neural network that solves second-order differential equations by building physical constraints into training.",
    areas: [
      "Physics-informed neural networks",
      "Second-order differential equations",
      "Automatic differentiation",
      "Computational physics",
    ],
    highlights: [
      "Implemented a physics-informed neural network for second-order differential equations.",
      "Incorporated physical constraints into the training objective.",
      "Explored neural-network approaches to computational and mathematical physics problems.",
    ],
    technologies: ["Python", "TensorFlow", "Google Colab"],
    results: [],
    overview: {
      paragraphs: [
        "An implementation of a physics-informed neural network (PINN) for solving second-order differential equations, developed with TensorFlow in Google Colab.",
      ],
    },
    question: {
      paragraphs: [
        "Can the physical law that governs a system be built into a neural network's training objective, so that the network learns a solution to a second-order differential equation and not only a fit to data?",
      ],
    },
    context: {
      paragraphs: [
        "Many physical systems are described by differential equations. Classical numerical solvers approximate the solution on a grid. A PINN instead represents the solution as a neural network and trains it to satisfy the equation.",
      ],
    },
    methodology: {
      paragraphs: [
        "The network maps an input such as time to a candidate solution. Automatic differentiation supplies its derivatives, and a second-order equation needs the second derivative. The loss penalises how much the candidate violates the equation and its conditions, so training searches for a function that satisfies the physics.",
      ],
    },
    computational: {
      points: [
        "Implemented in Python with TensorFlow.",
        "Developed and run in Google Colab.",
        "NumPy and Matplotlib for numerical work and plotting.",
      ],
    },
    contribution: {
      points: [
        "Implemented a physics-informed neural network for solving second-order differential equations.",
        "Incorporated physical constraints into the model's training objective.",
        "Explored neural-network approaches to computational and mathematical physics problems.",
      ],
    },
    statusNote: {
      paragraphs: [
        "Research exploration. The implementation exists; no results are reported here.",
      ],
    },
    limitations: {
      points: [
        "The specific equation, boundary conditions and validation procedure are not documented on this page.",
        "A network that lowers its loss has not necessarily found the correct solution. It has to be compared with a known analytic or numerical solution before it counts as a result.",
      ],
    },
    caseStudySlug: "computational-physics-and-machine-learning",
    todo: [
      "Equation, conditions and validation",
      "Results, plots or notebook link",
      "Exploration vs ongoing study",
    ],
  },
];
