import type { Venture } from "./types";

export const ventures: Venture[] = [
  {
    slug: "fleetiq",
    title: "FleetIQ",
    status: "prototype",
    summary:
      "Fleet intelligence for institutions, explored through a prototype on synthetic data.",
    scopeNote:
      "Prototype with synthetic data and simulated AI. No customers or deployments.",
  },
  {
    slug: "learning-hub-africa",
    title: "Learning Hub Africa",
    status: "in-development",
    summary:
      "Education technology for student onboarding, timetable processing and tutor management, built alongside a leadership role in tutor management.",
    items: [
      { title: "Student biodata onboarding", status: "in-development" },
      { title: "AI-assisted timetable extraction", status: "in-development" },
      { title: "Administrative dashboard and analytics", status: "in-development" },
      { title: "Invite-only tutor recruitment", status: "in-development" },
    ],
    scopeNote:
      "Modules are working inside a platform that is still in development. [TODO: mark any module that is live for real users.]",
    todo: ["Which modules are live", "Stage of the wider venture vs the platform"],
  },
];
