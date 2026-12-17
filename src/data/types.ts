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
