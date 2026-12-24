import type { ResearchItem } from "./types";

/**
 * Research entries. Content is limited to verified sources: the CV, the final-year research
 * proposal, the notebook for the text classification project, and general descriptions of the
 * methods. Nothing here claims results beyond what the notebook output shows.
 */
export const research: ResearchItem[] = [
  {
    slug: "computational-space-physics",
    title: "Computational space physics: ionospheric irregularities over West Africa",
    status: "research",
    stage: "ongoing-study",
    summary:
      "Final-year research proposal: an intelligent computational framework to detect ionospheric irregularities over the West African equatorial region and forecast them 30 and 60 minutes ahead from GNSS-derived measurements. At proposal stage, revised for supervisor review.",
    areas: [
      "Ionospheric irregularities",
      "GNSS-derived TEC and ROTI",
      "Nowcasting and 30- and 60-minute forecasting",
      "Random Forest, XGBoost and LSTM (proposed models)",
    ],
    highlights: [
      "Wrote the final-year research proposal on detection and short-term prediction of ionospheric irregularities over the West African equatorial region.",
      "Revised it to specify the proposed data period, the nowcasting and forecasting methods and the computational models.",
    ],
    technologies: [],
    results: [],
    overview: {
      paragraphs: [
        "This is my final-year research project for the B.Sc. Physics with Electronics at AFIT, in computational space physics. The proposal is titled \u201cDevelopment of an Intelligent Computational Framework for the Detection and Short-Term Prediction of Ionospheric Irregularities over the West African Equatorial Region.\u201d",
        "It proposes a framework that estimates current irregularity activity (nowcasting) and forecasts it 30 and 60 minutes ahead, using GNSS-derived Total Electron Content (TEC), the Rate of TEC Index (ROTI) and solar and geomagnetic parameters.",
        "It is ongoing academic research at the proposal stage. A revised proposal, which incorporates my supervisor's requested clarification of the data period, the nowcasting and forecasting methods and the computational models, has been prepared for supervisor review.",
      ],
    },
    questionHeading: "Research questions",
    question: {
      paragraphs: ["The proposal, as it currently stands, asks six questions:"],
      points: [
        "What temporal and geographical patterns characterise ionospheric irregularities over the selected West African equatorial locations?",
        "How do selected solar and geomagnetic parameters relate to the occurrence and intensity of irregularities?",
        "Can computational and machine-learning techniques reliably estimate current irregularity activity from GNSS-derived measurements?",
        "To what extent can historical observations and geophysical parameters support 30- and 60-minute forecasts?",
        "How does model performance vary between quiet and disturbed geomagnetic conditions?",
        "Can a model developed with observations from one location generalise to other locations in the study region?",
      ],
    },
    context: {
      paragraphs: [
        "The ionosphere is an electrically conducting region of the upper atmosphere, from roughly 60 km to over 1,000 km above the surface. It holds free electrons and ions produced mainly by solar radiation, and solar activity, geomagnetic disturbances, neutral winds and electrodynamic processes shape its electron density.",
        "Variations in electron density can produce irregularities that delay GNSS signals and disturb their amplitude and phase. That can degrade positioning accuracy and the reliability of satellite-based navigation and communication, and the effects are particularly significant in equatorial and low-latitude regions, including West Africa.",
        "Earlier studies have examined these irregularities over Nigeria and the wider African equatorial region using GNSS-derived TEC and ROTI. The proposal asks whether integrated approaches that combine detection with short-term prediction are reliable under different geophysical conditions.",
        "Two terms recur. Nowcasting estimates the present state of a system from current observations. Forecasting predicts how that state will evolve.",
      ],
    },
    methodology: {
      paragraphs: [
        "The proposed approach is quantitative and computational: data acquisition, preprocessing, feature extraction, exploratory analysis, model development, evaluation and software implementation. Everything below is proposed. The proposal states that the final period, stations and models will be fixed only after a preliminary data audit and consultation with the supervisor.",
      ],
      points: [
        "Data: dual-frequency GNSS observations (RINEX) from stations in Nigeria and, where feasible, other West African locations, from sources such as the International GNSS Service and the Nigerian GNSS Reference Network, subject to access. Kp, Dst and F10.7 would come from space-weather services such as NASA OMNIWeb.",
        "Proposed observation period: January 2019 to December 2024, kept only if a preliminary audit confirms adequate station coverage, continuity, resolution and quality.",
        "Processing: quality control, then TEC from a GNSS processing workflow and ROTI from a documented time-window procedure. Features include recent ROTI and TEC history, local time, day of year, station information and geophysical parameters, aligned so that each model uses only information available at prediction time.",
        "Nowcasting: a classification task separating background conditions from elevated irregularity activity. Labels would come from a documented ROTI-based criterion set during exploratory analysis, with a threshold-based ROTI rule as a transparent reference.",
        "Forecasting: future ROTI at 30- and 60-minute lead times, possibly converted into a prediction of elevated activity.",
        "Evaluation: a chronological split (proposed as 2019 to 2022 for training, 2023 for validation and 2024 for testing), with preprocessing and tuning fitted on training data only, and a station-holdout experiment where data allow. Nowcasting would be scored with precision, recall, F1 and ROC-AUC; forecasts with MAE and RMSE against baselines, including across quiet and disturbed conditions.",
      ],
    },
    computational: {
      paragraphs: [
        "The models are candidates, not final choices. Their use depends on the size, quality, resolution and class balance of the data, and complexity is to be kept proportionate to the amount of usable data.",
      ],
      points: [
        "Random Forest: candidate for nowcasting classification, also useful for examining feature importance.",
        "XGBoost: candidate tree-boosting classifier for nonlinear relationships among ROTI, TEC history and geophysical features.",
        "Long Short-Term Memory (LSTM) network: sequence model for forecasting ROTI at 30- and 60-minute lead times.",
        "Persistence and ARIMA baselines: reference forecasts the models must improve on.",
        "Proposed tools: Python with NumPy, SciPy, Pandas, scikit-learn, XGBoost, PyTorch and Statsmodels; GeoRinex and RTKLIB for GNSS processing; Matplotlib and Plotly for visualisation, with a Streamlit or Dash interface.",
      ],
    },
    contribution: {
      points: [
        "Author of the final-year research proposal, including its methodology.",
        "Revised the proposal to incorporate the supervisor's requested clarification of the data period, the nowcasting and forecasting methods and the computational models.",
      ],
    },
    statusNote: {
      paragraphs: [
        "Ongoing academic research at the proposal stage. A revised proposal has been prepared for supervisor review. The observation period, station coverage, irregularity-label definition and final model selection are to be confirmed after a preliminary data-availability and quality assessment. It is not a completed forecasting system, and no results are reported.",
      ],
    },
    limitations: {
      points: [
        "Proposal stage: no results are reported, and this is not a completed forecasting system.",
        "The period, stations, labelling rule and models are proposals, subject to the data audit and to supervisor guidance.",
        "Access to suitable GNSS observations, particularly high-quality and continuous measurements from stations in the region, is the main feasibility consideration.",
        "Limitations anticipated in the proposal: incomplete observational records, differences in data quality, limited geographical coverage, class imbalance in irregularity events, differences in resolution between GNSS and space-weather datasets, and the complexity of modelling ionospheric behaviour.",
      ],
    },
    future: {
      paragraphs: [
        "The proposal's intended outputs are a quality-assessed dataset, an analysis of irregularity patterns, a comparison of candidate nowcasting models, an evaluated 30- and 60-minute forecasting approach, a Python platform for processing, visualisation and prediction, and a reproducible workflow. The planned work runs in eight phases:",
      ],
      points: [
        "Literature review and refinement of the research problem and target definitions.",
        "Station identification, data-access requests and a preliminary data-availability audit.",
        "Data acquisition, quality control, TEC and ROTI processing and exploratory analysis.",
        "Development of nowcasting classifiers and forecasting models with baseline methods.",
        "Chronological evaluation, comparison and geographical validation where feasible.",
        "Development of the software visualisation platform.",
        "Interpretation of results and preparation of the research report.",
        "Final documentation, revisions and defence preparation.",
      ],
    },
    resources: [
      {
        label:
          "Ikani, Okeke, Okpala, Okoh and Rabiu (2023), Diurnal and seasonal variations of the occurrence of ionospheric irregularities over Nigeria from GNSS data, Frontiers in Astronomy and Space Sciences",
        href: "https://doi.org/10.3389/fspas.2023.1125950",
      },
      {
        label:
          "Regional spatial mean of ionospheric irregularities based on K-means clustering of ROTI maps (2024), Atmosphere",
        href: "https://doi.org/10.3390/atmos15091098",
      },
      {
        label:
          "Iyer, Jadhav, Taneja and Padmanabhan (2025), Machine learning based method for dynamic forecasting of total electron content in the equatorial ionosphere, Journal of Atmospheric and Solar-Terrestrial Physics",
        href: "https://doi.org/10.1016/j.jastp.2025.106533",
      },
      {
        label: "International GNSS Service: data access and products",
        href: "https://www.igs.org/data-access/",
      },
      {
        label: "NASA OMNIWeb space physics data services",
        href: "https://omniweb.gsfc.nasa.gov/",
      },
    ],
    caseStudySlug: "computational-physics-and-machine-learning",
    todo: [
      "Whether to name the proposed supervisor publicly",
      "Outcome of the supervisor review",
      "Final data period, stations and models after the data audit",
    ],
  },
  {
    slug: "explainable-text-classification",
    title: "Text classification with a multiscale CNN, and an LRP exploration",
    status: "tested-locally",
    stage: "exploration",
    summary:
      "A side project and my first experience of machine learning: a convolutional network that classifies news articles into four topics, with a first exploration of Layer-wise Relevance Propagation.",
    areas: [
      "Convolutional neural networks",
      "Text classification",
      "Model evaluation",
      "Layer-wise Relevance Propagation (explored)",
    ],
    highlights: [
      "Built the text-cleaning and tokenisation pipeline.",
      "Designed and trained a multiscale convolutional network and a second, regularised version.",
      "Evaluated both on a held-out test set.",
      "Set up Layer-wise Relevance Propagation with the iNNvestigate library.",
    ],
    technologies: [
      "Python",
      "TensorFlow",
      "Keras",
      "scikit-learn",
      "NLTK",
      "iNNvestigate",
    ],
    results: [],
    overview: {
      paragraphs: [
        "A side project, and my first experience of machine learning. It is not an academic research project.",
        "I built a convolutional neural network that classifies short news articles into four topics, trained and evaluated it in a Python notebook with TensorFlow and Keras, and explored Layer-wise Relevance Propagation (LRP), through the iNNvestigate library, as a way to explain such a classifier.",
      ],
    },
    questionHeading: "Project focus",
    question: {
      paragraphs: [
        "How well can a multiscale convolutional network classify short news articles into four topics, and how could LRP show which words a prediction depended on?",
      ],
    },
    context: {
      paragraphs: [
        "Neural-network predictions are not always readily interpretable. In text classification that matters: a label is easier to trust, or to challenge, when it can be traced to the words that influenced it. Explainability techniques address this by attributing a prediction to features of the input.",
      ],
    },
    methodology: {
      paragraphs: [
        "Data: a four-class news dataset of 120,000 articles, 30,000 per class. Text was cleaned (source tags, numbers and special characters removed, lowercased, stopwords removed), tokenised with a 20,000-word vocabulary and padded to 40 tokens.",
        "Evaluation: 20% of the data was held out as a stratified test set of 24,000 articles, and 10% of the remainder was used for validation.",
        "Layer-wise Relevance Propagation starts from a classifier's output and redistributes it backwards through the layers, according to each unit's contribution, until it reaches the input. For text, the result is a relevance score for each word or token. It explains a trained model after the fact and does not change the model.",
      ],
    },
    computational: {
      points: [
        "A multiscale convolutional network: an embedding layer feeding parallel convolutions with kernel sizes 3, 4 and 5, each followed by global max pooling, concatenated into a softmax output over the four classes, with regularisation.",
        "A second version added batch normalisation, spatial dropout and a cyclical learning rate.",
        "Python, TensorFlow and Keras for the models; scikit-learn for splits and metrics; NLTK for stopwords; iNNvestigate for the LRP setup.",
      ],
    },
    contribution: {
      points: [
        "Built the text-cleaning and tokenisation pipeline.",
        "Designed and trained the multiscale CNN and a second, regularised version.",
        "Evaluated both models on the held-out test set with accuracy and weighted precision, recall and F1.",
        "Set up an LRP analysis with the iNNvestigate library.",
      ],
    },
    statusNote: {
      paragraphs: [
        "Developed and tested locally in a notebook. The classifier is trained and evaluated. The LRP step has been set up with the iNNvestigate library but has not yet been applied to the trained classifier in this notebook, so no explanations of its predictions are reported.",
      ],
    },
    observations: {
      paragraphs: [
        "Measured on the 24,000-article held-out test set, in single notebook runs:",
      ],
      points: [
        "First model: 89.83% accuracy, with weighted precision 89.88%, recall 89.83% and F1 89.83%.",
        "Second model: 89.92% accuracy, with weighted precision 89.99%, recall 89.92% and F1 89.92%.",
      ],
    },
    limitations: {
      points: [
        "Single notebook runs on one dataset, with no comparison against published baselines.",
        "LRP has not been applied to the trained classifier here, so nothing is claimed about what its predictions depended on.",
        "Relevance scores show what a prediction depended on. They are not, by themselves, evidence that the model is correct.",
      ],
    },
    caseStudySlug: "computational-physics-and-machine-learning",
    todo: [
      "Whether LRP was applied to the trained model elsewhere",
      "Name and source of the dataset (it matches a public four-class news dataset)",
      "What the side gig was, if you want to say",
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
    questionHeading: "Research focus",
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
      "Context of the project",
    ],
  },
];
