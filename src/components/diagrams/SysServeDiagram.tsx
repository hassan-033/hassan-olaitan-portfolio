import { Arrow, DiagramFrame, Label, Node } from "./kit";

export function SysServeDiagram({
  title,
  description,
}: {
  title: string;
  description: string;
}) {
  const id = "sysserve";
  return (
    <DiagramFrame id={id} title={title} description={description} viewBox="0 0 720 470">
      <Node
        x={16}
        y={48}
        w={150}
        h={56}
        title="Question"
        lines={["in natural language"]}
      />
      <Arrow id={id} points="166,76 200,76" />

      <Node
        x={200}
        y={20}
        w={220}
        h={140}
        title="Dify workflows"
        lines={[
          "Intent classification",
          "Prompt and schema routing",
          "Text-to-SQL generation",
        ]}
      />
      <Arrow id={id} points="420,90 480,90" />
      <Node
        x={480}
        y={48}
        w={224}
        h={84}
        title="SQL execution"
        lines={["Fleet and maintenance data", "Read-only; arithmetic in SQL"]}
      />

      <Node
        x={200}
        y={230}
        w={220}
        h={110}
        title="Python retrieval sidecar"
        lines={[
          "Intent registry",
          "Qdrant semantic retrieval",
          "Redis cache and sessions",
        ]}
      />
      <Arrow id={id} points="310,160 310,230" both />

      <Node
        x={480}
        y={230}
        w={224}
        h={70}
        title="Semantic query benchmark"
        lines={["Evaluates query routing"]}
      />
      <Arrow id={id} points="480,265 420,265" />

      <Node
        x={16}
        y={230}
        w={150}
        h={72}
        title="Java EAM platform"
        lines={["Existing system"]}
      />
      <Arrow id={id} points="91,230 91,140 200,140" both />
      <Label x={100} y={200}>
        REST API
      </Label>

      <Arrow id={id} points="310,340 310,380" dashed head={false} />
      <Node
        x={200}
        y={380}
        w={504}
        h={70}
        tone="dashed"
        title="Data synchronisation: explored experimentally"
        lines={[
          "Apache Airflow DAGs and Delta Sync logic were explored experimentally",
          "and are not part of the final implementation",
        ]}
      />
    </DiagramFrame>
  );
}
