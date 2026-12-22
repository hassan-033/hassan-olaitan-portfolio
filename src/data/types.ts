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

export interface ResearchItem {
  slug: string;
  title: string;
  status: Status;
  stage: ResearchStage;
  summary: string;
  /** What was actually done, as plain statements. */
  highlights: string[];
  technologies: string[];
  /** Published or completed results. Leave empty unless supplied. */
  results: string[];
  todo?: string[];
}

export interface Venture {
  slug: string;
  title: string;
  status: Status;
  summary: string;
  /** Sub-items with their own status, e.g. Learning Hub Africa components. */
  items?: Array<{ title: string; status: Status }>;
  scopeNote: string;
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

export interface ThinkingPiece {
  slug: string;
  title: string;
  date: string;
  summary: string;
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
