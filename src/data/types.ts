/**
 * Shared shapes for all content. Pages render from these types only, so adding a
 * project, research item or venture means adding an object to a data file.
 */

export type Status =
  | "completed"
  | "tested-locally"
  | "in-development"
  | "prototype"
  | "research"
  | "planned"
  /** Placeholder only: used until Hassan confirms the real status. Must not ship. */
  | "unconfirmed";

export interface Project {
  slug: string;
  title: string;
  category: string;
  status: Status;
  /** One or two sentences, shown on cards. */
  summary: string;
  /** What was built or done, as plain statements. */
  highlights: string[];
  technologies: string[];
  featured: boolean;
  /** Short framing shown on the Work page. Full depth lives in the case study. */
  problem: string;
  context: string;
  contribution: string;
  approach: string;
  /** Plain statement of what this is not (scope and limits). Shown on the detail page. */
  scopeNote: string;
  /** Extra sentence on the detail page clarifying what the status means for this item. */
  statusDetail?: string;
  /** Open items for Hassan to supply. Rendered nowhere; surfaced in the build report. */
  todo?: string[];
}

export type ResearchStage = "exploration" | "ongoing-study";

/** A section of detail-page content: paragraphs, bullet points, or both. Omit when there is nothing verified to say. */
export interface TextBlock {
  paragraphs?: string[];
  points?: string[];
}

export interface ResourceLink {
  label: string;
  href: string;
}

export interface ResearchItem {
  slug: string;
  title: string;
  status: Status;
  stage: ResearchStage;
  summary: string;
  /** Methodology and technical areas, shown on the index and detail page. */
  areas: string[];
  /** What was actually done, as plain statements. */
  highlights: string[];
  technologies: string[];
  /** Published or completed results. Leave empty unless supplied. */
  results: string[];

  // Detail-page sections. Each is rendered only if present and non-empty.
  overview?: TextBlock;
  /** Heading for the `question` section. Defaults to "Research question". */
  questionHeading?: string;
  question?: TextBlock;
  context?: TextBlock;
  methodology?: TextBlock;
  computational?: TextBlock;
  contribution?: TextBlock;
  /** Explains the current status in this item's own terms. */
  statusNote?: TextBlock;
  /** Verified observations only. Never filled with expectations. */
  observations?: TextBlock;
  limitations?: TextBlock;
  future?: TextBlock;
  resources?: ResourceLink[];
  /** Related engineering case study under /work. */
  caseStudySlug?: string;
  /** Internal open items. Never rendered. */
  todo?: string[];
}

export interface StructureItem {
  title: string;
  description: string;
  /** What kind of thing this is, e.g. "Interface on synthetic data", "Simulated", "Working". */
  nature?: string;
}

export interface Venture {
  slug: string;
  title: string;
  status: Status;
  category: string;
  summary: string;
  /** One line on Hassan's role, shown on the index. */
  role: string;
  /** What this stage means for this venture specifically. */
  statusDetail: string;
  /** What is not claimed. Shown with the stage. */
  scopeNote: string;

  // Detail-page sections. Each is rendered only if present and non-empty.
  overview?: TextBlock;
  problem?: TextBlock;
  users?: TextBlock;
  structure?: StructureItem[];
  contribution?: TextBlock;
  exists?: TextBlock;
  remaining?: TextBlock;
  future?: TextBlock;
  /** Related case study under /work. */
  caseStudySlug?: string;
  /** Internal open items. Never rendered. */
  todo?: string[];
}

export interface ExperienceEntry {
  organisation: string;
  role: string;
  period: string;
  summary: string;
  points: string[];
  scopeNote?: string;
  /** Slug of the related case study, if one exists. */
  projectSlug?: string;
  todo?: string[];
}

export interface EducationEntry {
  institution: string;
  programme: string;
  period: string;
  focus: string;
}

export type ThinkingTopic =
  | "engineering"
  | "science"
  | "entrepreneurship"
  | "leadership"
  | "education"
  | "learning";

export type ArticleBlock =
  | { type: "paragraph"; text: string }
  | { type: "heading"; text: string }
  | { type: "subheading"; text: string }
  | { type: "quote"; text: string; cite?: string }
  | { type: "list"; items: string[]; ordered?: boolean };

/** A published piece of writing. Adding one means adding an object to src/data/thinking.ts. */
export interface ThinkingPiece {
  slug: string;
  title: string;
  /** ISO date, e.g. 2027-01-15. */
  date: string;
  summary: string;
  topic: ThinkingTopic;
  /** Optional override. Otherwise computed from the body. */
  readingMinutes?: number;
  body: ArticleBlock[];
  related?: ResourceLink[];
}

export interface SkillGroup {
  group: string;
  items: string[];
}

export type DiagramKey = "sysserve" | "fleetiq" | "learning-hub" | "research";

export interface Decision {
  title: string;
  /** Paragraphs explaining the decision and the reasoning behind it. */
  reasoning: string[];
}

export interface EvidenceTable {
  heading: string;
  intro?: string;
  columns: string[];
  rows: string[][];
  /** Paragraphs shown under the table. */
  notes?: string[];
}

/** Depth for the most substantial projects. Keyed by the matching Project slug. */
export interface CaseStudy {
  slug: string;
  role: string;
  period: string;
  problem: string[];
  context: string[];
  contribution: string[];
  diagram: { key: DiagramKey; title: string; caption: string };
  decisions: Decision[];
  implementation: string[];
  evidence: EvidenceTable;
  limits: string[];
  /** Open items for Hassan. Not rendered. */
  openItems?: string[];
}

export interface AboutBlock {
  id: string;
  title: string;
  paragraphs: string[];
  subsections?: Array<{ title: string; paragraphs: string[] }>;
}
