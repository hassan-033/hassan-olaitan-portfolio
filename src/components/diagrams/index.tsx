import type { DiagramKey } from "@/data/types";
import { FleetIQDiagram } from "./FleetIQDiagram";
import { LearningHubDiagram } from "./LearningHubDiagram";
import { ResearchDiagram } from "./ResearchDiagram";
import { SysServeDiagram } from "./SysServeDiagram";

interface DiagramProps {
  title: string;
  description: string;
}

const DIAGRAMS: Record<DiagramKey, (props: DiagramProps) => React.JSX.Element> = {
  sysserve: SysServeDiagram,
  fleetiq: FleetIQDiagram,
  "learning-hub": LearningHubDiagram,
  research: ResearchDiagram,
};

/** Chooses the diagram for a case study. Adding a diagram means one component and one key. */
export function CaseStudyDiagram({
  diagramKey,
  ...props
}: DiagramProps & { diagramKey: DiagramKey }) {
  const Diagram = DIAGRAMS[diagramKey];
  return <Diagram {...props} />;
}
