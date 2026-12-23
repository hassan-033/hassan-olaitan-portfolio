import type { Venture } from "./types";

/**
 * Ventures and initiatives. Stages reuse the shared status system. Content is limited to what
 * has been verified; nothing here claims customers, revenue, usage or a technology stack.
 */
export const ventures: Venture[] = [
  {
    slug: "fleetiq",
    title: "FleetIQ",
    status: "prototype",
    category: "Institutional fleet intelligence",
    summary:
      "An institutional fleet intelligence product concept, explored through a front-end prototype on synthetic data with simulated AI.",
    role: "Product concept, design and prototype implementation",
    statusDetail:
      "Prototype: a working demonstration to explore the idea, using synthetic data and simulated AI.",
    scopeNote:
      "FleetIQ is not an operational commercial product. It has no customers, no pilots and no deployments, and it is not connected to any real fleet.",
    overview: {
      paragraphs: [
        "FleetIQ is an institutional fleet intelligence product concept and front-end prototype. It brings fleet monitoring, fuel consumption analysis and maintenance concepts into one view for the people who oversee a fleet.",
        "It uses synthetic demonstration data and simulated AI insights. It has no customers and no deployments.",
      ],
    },
    problem: {
      paragraphs: [
        "Institutions that run vehicle fleets, such as universities, need to know what the fleet costs to run, where fuel use looks unusual and which vehicles keep returning for maintenance. That information is often spread across fuel records, maintenance logs and vehicle registers.",
        "FleetIQ explores whether one clear view of it could support better decisions. That is a hypothesis the prototype lets people react to, not a finding.",
      ],
    },
    users: {
      points: [
        "Institutional decision-makers who oversee a fleet, such as administrators.",
        "Potential institutional partners, the audience the prototype was made to be shown to.",
      ],
    },
    structure: [
      {
        title: "Operational monitoring",
        description: "Fleet status views.",
        nature: "Interface on synthetic data",
      },
      {
        title: "Fuel consumption analysis",
        description: "Charts and anomaly views of fuel use.",
        nature: "Interface on synthetic data",
      },
      {
        title: "Maintenance",
        description: "Predictive-maintenance concepts, illustrated in the interface.",
        nature: "Concept only",
      },
      {
        title: "AI-assisted insights",
        description: "Decision-support explanations shown alongside the data.",
        nature: "Simulated",
      },
    ],
    contribution: {
      points: [
        "Developed the product concept and framed the institutional problem it addresses.",
        "Defined the modules and functionality.",
        "Designed the prototype experience.",
        "Wrote the original HTML, CSS and JavaScript implementation.",
        "Defined the synthetic demonstration data and the simulated AI-assisted insights.",
      ],
    },
    exists: {
      points: [
        "A self-contained front-end prototype in HTML, CSS and JavaScript, with charts drawn as inline SVG.",
        "A bundled synthetic dataset of vehicles, fuel records and maintenance records.",
        "Scripted AI-assisted insights shown alongside the data.",
      ],
    },
    remaining: {
      points: [
        "A backend, and connections to real fleet data.",
        "Real analysis in place of the simulated insights, including any predictive model.",
        "Validation with the institutions and people the product is meant for.",
      ],
    },
    future: {
      paragraphs: ["These are possible directions, not commitments:"],
      points: [
        "Test the views with institutions that run fleets, and learn what they would actually use.",
        "Replace synthetic data with real fleet records, where a fleet operator agrees to provide them.",
        "Replace simulated insights with analysis that can be checked against real data.",
      ],
    },
    caseStudySlug: "fleetiq",
    todo: ["Confirm the possible future directions match your intent", "Screenshots"],
  },
  {
    slug: "learning-hub-africa",
    title: "Learning Hub Africa",
    status: "in-development",
    category: "Education technology",
    summary:
      "An existing education initiative at AFIT, with an administration platform for student onboarding, timetable processing, events and tutor management that is still in development.",
    role: "Director of Tutor Management and platform developer",
    statusDetail:
      "In development: the wider platform is still being built. Several modules work; the whole is not finished.",
    scopeNote: "No claim is made about real-world usage, user numbers or revenue.",
    overview: {
      paragraphs: [
        "Learning Hub Africa is an existing education initiative at AFIT. It runs paid tutorial classes, held in person on campus, and is building an administration platform to support them.",
        "I contribute as Director of Tutor Management and as a platform developer.",
      ],
    },
    problem: {
      paragraphs: [
        "Running tutorial classes means collecting student information, finding times that fit around each student's lecture timetable, managing events, and recruiting and managing tutors. Without a shared system these are separate tasks in separate places.",
        "The opportunity is to put onboarding, scheduling, events and tutor management behind one administrative view.",
      ],
    },
    users: {
      points: [
        "Students attending the classes, who register and upload their timetables.",
        "Tutors, who enter through an invite-only recruitment funnel.",
        "The organisation's administrators and the tutor-management team, who use the dashboard.",
      ],
    },
    structure: [
      {
        title: "Student biodata onboarding",
        description: "Collects and manages student information.",
        nature: "Working module",
      },
      {
        title: "AI-assisted timetable extraction",
        description: "Extracts scheduling information from uploaded timetables.",
        nature: "Working module",
      },
      {
        title: "Administrative dashboard and analytics",
        description: "Organisational analytics for administrators.",
        nature: "Working module",
      },
      {
        title: "Event management",
        description: "Manages events from the dashboard.",
        nature: "Working module",
      },
      {
        title: "Invite-only tutor recruitment",
        description: "Controls how new tutors enter the platform.",
        nature: "Working module",
      },
    ],
    contribution: {
      points: [
        "Director of Tutor Management: tutor engagement, assignment coordination and organisational operations.",
        "Platform developer: implemented student biodata onboarding, the AI-assisted timetable upload module, the administrative dashboard with analytics and event management, and the invite-only tutor recruitment funnel.",
        "Translating organisational requirements into platform functionality and structured digital workflows.",
      ],
    },
    remaining: {
      points: ["The wider platform remains in development."],
    },
    caseStudySlug: "learning-hub-africa",
    todo: [
      "Which modules are used by real users",
      "Technology stack",
      "Payments status",
      "Whether to describe the initiative's wider mission",
    ],
  },
];
