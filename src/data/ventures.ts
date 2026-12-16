import type { Venture } from "./types";

export const ventures: Venture[] = [
  {
    slug: "fleetiq",
    title: "FleetIQ",
    status: "prototype",
    summary: "Fleet intelligence for institutions, explored through a prototype on synthetic data.",
    scopeNote: "Prototype with synthetic data and simulated AI. No customers or deployments.",
  },
  {
    slug: "learning-hub-africa",
    title: "Learning Hub Africa",
    status: "unconfirmed",
    summary: "Education technology for student onboarding, timetabling and tutor management.",
    items: [
      { title: "Student onboarding", status: "unconfirmed" },
      { title: "AI-assisted timetable extraction", status: "unconfirmed" },
      { title: "Administrative dashboards", status: "unconfirmed" },
      { title: "Tutor recruitment and management", status: "unconfirmed" },
    ],
    scopeNote: "[TODO: state which parts are live, in development or planned.]",
    todo: ["Status of each item"],
  },
];
