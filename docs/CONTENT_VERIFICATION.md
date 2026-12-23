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
