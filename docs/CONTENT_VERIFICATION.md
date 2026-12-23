# Content verification (internal)

Not served by the site. Tracks what is confirmed, what was removed from public pages and what still needs Hassan.

Source of the Phase 3 corrections: the review document Hassan supplied after Phase 3. It cites earlier conversations (10 December, 25 November) that I cannot open from this project, so each item below is marked as applied from that review. Hassan remains the authority on all of it.

## Confirmed and applied

| Area | Fact | Where it appears |
| --- | --- | --- |
| SysServe | Developed and ran Dify workflows locally; Python retrieval sidecar; intent registry; semantic query benchmark; Qdrant embedding ingestion; Redis caching and session state; built and tested REST integration with the Java EAM platform | SysServe case study, Work, Experience |
| SysServe | Airflow and Delta Sync were explored experimentally and are not part of the final implementation | Case study decision, evidence table, diagram |
| SysServe | Components developed and tested locally; not deployed for regular operational use | Case study status, evidence table, limits |
| FleetIQ | Prototype with synthetic data and simulated AI; not connected to real vehicles | Every FleetIQ page |
| FleetIQ | Original implementation in HTML, CSS and JavaScript with inline SVG | Technologies, implementation |
| FleetIQ | Contribution: concept, problem framing, modules, prototype experience, original implementation, synthetic data and simulated insights | Case study contribution |
| Learning Hub Africa | Working: student biodata onboarding, AI-assisted timetable upload, administrative analytics, event management, invite-only tutor recruitment; Hassan is responsible for tutor management | Case study, Work, Experience, diagram |
| Research | CNN text classification with LRP; PINN for second-order differential equations; final-year computational space physics research with a proposal asking for data duration, nowcasting and forecasting methodology, and models to use or develop | Research case study |
| Contact | LinkedIn and GitHub URLs | Footer and home contact section |

## Removed from public pages

- FleetIQ: React, TypeScript, Vite, Tailwind CSS and Recharts. Earlier drafts took these from a build specification, which the review shows was not the original implementation.
- Learning Hub Africa: the technology stack (Next.js, TypeScript, Tailwind CSS, Prisma, PostgreSQL), the online payments item and the database node in the diagram.
- SysServe: the four-step Dify workflow and the benchmark categories.
- Learning Hub Africa: the statement about how extracted timetables are checked, and the claim that every student has an individual account.
- About: the sentence about studying classical mechanics with two coursemates, and the paragraph on learning habits.
- About: the sentence that education is an area Hassan cares about.
- Home: the Legacy dimension, held back until Hassan writes it. The five-dimension list is still in `site.ts`.
- All visible `[TODO]` text on public pages. Open items now live here and in the `openItems` and `todo` fields of the data files, which are never rendered.

## Still needs Hassan

1. Learning Hub Africa: technology stack; whether each module is used by real users; how extracted timetables are checked; payments status; whether every student has an account.
2. PINN: the equation, boundary conditions and numerical validation. CNN: dataset and framework.
3. Ramlad: dates and the live URL (`ramladglobaltech.com` was considered but is not confirmed). Currently shown as "Freelance" with no link.
4. FleetIQ: confirm the prototype has been run and tested in a browser (the review says it had not been when first shared); exact dates; whether it was later rebuilt; where any later AI-assisted development should be distinguished from his own implementation.
5. SysServe: which other experimental components were not adopted, what the final synchronisation approach was (not stated publicly), and the actual Dify workflow structure.
6. Space physics: whether to name the supervisor publicly (not named anywhere now).
7. Legacy: his own wording.
8. Learning approach: if he wants a paragraph on how he learns, he should confirm the wording is current.
9. Education page text: confirm the "relevant academic foundations" list and the final-year research line.

## Phase 4 content

Sources: the CV, the Phase 3 corrections, the Phase 4 brief, and general descriptions of the methods (LRP, PINNs, nowcasting and forecasting). No dataset, equation, reference, result, technology stack, user number or revenue figure was added.

Please confirm or edit:

1. FleetIQ, "Intended users": decision-makers who oversee a fleet, and potential institutional partners. Taken from the demonstration audience in the Phase 3 case study.
2. FleetIQ, "Possible future directions": three directions that follow from what does not exist yet (real data, real analysis, testing with institutions). Labelled "possible directions, not commitments". Replace with your own if they differ.
3. FleetIQ, "What remains to be developed": backend and real data, real analysis in place of simulated insights, validation with intended users. These are the absences already stated in the case study.
4. Learning Hub Africa overview: "an existing education initiative at AFIT" that "runs paid tutorial classes, held in person on campus". You are described as a contributor in two roles, not as its founder. Confirm the wording of the first sentence.
5. Learning Hub Africa "Intended users": students, invited tutors, and administrators and the tutor-management team, inferred from the five modules.
6. Research context and methodology paragraphs for LRP and PINNs describe the methods in general. They make no claim about your datasets, equations or findings.
7. Space physics: the paragraph defining nowcasting and forecasting is a general definition. The exact research question, dataset, models and supervisor are deliberately absent.
8. Thinking: the six topic scope lines in `src/data/thinking-topics.ts` describe what each topic covers. They are not positions you hold. Edit them freely.
9. Ventures page intro: the sequence "problem, small first build, sustainability only if it holds" is my wording of the idea in the brief. Confirm it reflects how you think.

Known follow-up (not changed, because the home page is protected): when the first essay is published, the home page "Thinking" section will show its date as the raw ISO string. Fixing it is a one-line change to use `formatDate`.
