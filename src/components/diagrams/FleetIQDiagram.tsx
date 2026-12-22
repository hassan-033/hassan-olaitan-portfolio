import { Arrow, DiagramFrame, Group, Node } from "./kit";

export function FleetIQDiagram({
  title,
  description,
}: {
  title: string;
  description: string;
}) {
  const id = "fleetiq";
  return (
    <DiagramFrame id={id} title={title} description={description} viewBox="0 0 720 380">
      <Node
        x={16}
        y={135}
        w={170}
        h={110}
        tone="dashed"
        title="Synthetic dataset"
        lines={[
          "Generated vehicle, fuel",
          "and maintenance records",
          "Not real fleet data",
        ]}
      />
      <Arrow id={id} points="186,190 230,190" />

      <Group x={230} y={16} w={290} h={348} label="Front-end prototype (no backend)" />
      <Node
        x={246}
        y={50}
        w={258}
        h={58}
        title="Operational monitoring"
        lines={["Fleet status views"]}
      />
      <Node
        x={246}
        y={122}
        w={258}
        h={58}
        title="Fuel consumption analysis"
        lines={["Charts and anomaly views"]}
      />
      <Node
        x={246}
        y={194}
        w={258}
        h={58}
        title="Maintenance concepts"
        lines={["Predictive maintenance, illustrated"]}
      />
      <Node
        x={246}
        y={268}
        w={258}
        h={76}
        tone="dashed"
        title="AI-assisted insights"
        lines={["Simulated", "No live model"]}
      />

      <Arrow id={id} points="520,190 560,190" />
      <Node
        x={560}
        y={135}
        w={144}
        h={110}
        title="Viewer"
        lines={["Institutional", "decision-maker"]}
      />
    </DiagramFrame>
  );
}
