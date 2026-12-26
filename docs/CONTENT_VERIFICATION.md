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

## Phase 4 revision: new source documents

Sources added: the revised final-year research proposal (PDF), the SIWES technical report (PDF) and the `cnn_lrp.ipynb` notebook.

### Applied

| Area | Change | Source |
| --- | --- | --- |
| Space physics | Page rebuilt from the proposal: title, six research questions, background, proposed data period, data sources, processing, nowcasting and forecasting design, proposed models and baselines, evaluation plan, limitations, eight-phase work plan, references. Stated as a proposal at supervisor review, with no results | Proposal |
| Text classification | Reframed as a side project and first experience of machine learning, not an academic research project. Status changed from Research to Tested locally. Dataset, preprocessing, model design, split and test scores added | Your correction and notebook |
| Text classification | Test results reported as measured: 89.83% accuracy for the first model and 89.92% for the second, on a 24,000-article held-out set, single runs | Notebook output |
| PINN page | "Research question" renamed "Research focus" | Your correction |
| LRP context | Now says predictions are "not always readily interpretable". Same fix in the combined case study | Your correction |
| Ventures intro | Replaced the editorial sequence with a neutral description of the stage labels | Your correction |
| Case study "Computational physics and machine learning" | Context rewritten so only the space physics proposal is described as academic research; PINN described as an exploration | Your correction and proposal |
| SysServe case study | Added verified detail: prototype that fabricated totals, token-heavy first prototype, intent classifier, read-only execution layer, Delta Sync purpose, Docker build fix | SIWES report |
| Home and About | Science line on the home vision grid no longer says "explainable machine learning research"; About says "my work on" physics-informed networks instead of "my research on" | Your correction |

### Conflicts and judgement calls to resolve

1. **LRP in the notebook.** The only LRP cell uses placeholder data (random inputs and a small dense model, with a comment saying to replace them). It is not applied to the trained CNN. Pages therefore say LRP was set up with iNNvestigate and not yet applied to the trained classifier. Your CV says LRP was applied; if it was run on the trained model elsewhere, send that notebook and the pages can say so.
2. **Deployment.** The SIWES report says the AI layer was architected, tested and deployed, and the abstract says a pipeline was successfully deployed. The confirmed status on the site remains developed and tested locally, not deployed for regular operational use. Please confirm which is accurate; the site will follow your answer.
3. **Delta Sync.** The report presents the Airflow Delta Sync pipeline as implemented and run. The site says it was built and run locally as an experimental component and is not part of the final implementation, which matches your earlier correction.
4. **Role title.** The report calls the role Software Engineering Intern (Backend/ML) in the Backend and AI Engineering department. The Experience page uses the CV title, AI Engineering Intern (SIWES).
5. **Supervisor.** The proposal names a proposed supervisor. The site says "my supervisor" and does not name them.
6. **Dataset name.** The notebook does not name its dataset. It matches a well-known public four-class news dataset, but the pages describe it only as a four-class news dataset.
7. **Employer detail.** Internal table and variable names, product names, model names and record counts from the report are deliberately left out. Only the Docker build times from the report are quoted, attributed to it.
8. **Space physics wording.** "Revised proposal prepared for supervisor review" follows the proposal's cover page. The page does not say it has been approved or accepted.
9. **Experience page.** The skills list still includes Layer-wise Relevance Propagation, from the CV. Keep it only if you are comfortable with "explored" level.

## Phase 5 content

- Contact page copy (four routes, "Starting the conversation") was written for this phase from verified site content. The researcher route refers to the final-year ionospheric proposal, not to completed work. Please read it once.
- Structured data uses only visible facts: name, description, Kaduna (Nigeria), email, LinkedIn and GitHub, and six areas of work (artificial intelligence, text-to-SQL, software engineering, backend development, computational physics, machine learning). Remove any you do not want machines to associate with your name, in `src/lib/structured-data.ts`.
- The LinkedIn URL and the five research reference links could not be opened from the build environment; only GitHub was confirmed reachable. Please click each one.
