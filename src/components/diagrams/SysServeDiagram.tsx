import { Arrow, DiagramFrame, Group, Label, Node } from "./kit";

export function SysServeDiagram({
  title,
  description,
}: {
  title: string;
  description: string;
}) {
  const id = "sysserve";
  return (
    <DiagramFrame id={id} title={title} description={description} viewBox="0 0 720 450">
      <Node
        x={16}
        y={44}
        w={150}
        h={56}
        title="Question"
        lines={["in natural language"]}
      />
      <Arrow id={id} points="166,72 200,72" />

      <Group
        x={200}
        y={16}
        w={504}
        h={160}
        label="Dify-orchestrated text-to-SQL workflow"
      />
      <Node x={216} y={56} w={96} h={96} title="Intent" lines={["classifier"]} />
      <Node x={336} y={56} w={96} h={96} title="Conditional" lines={["branch"]} />
      <Node
        x={456}
        y={56}
        w={96}
        h={96}
        title="SQL generator"
        lines={["with schema", "routing"]}
      />
      <Node x={576} y={56} w={96} h={96} title="Result" lines={["interpreter"]} />
      <Arrow id={id} points="312,104 336,104" />
      <Arrow id={id} points="432,104 456,104" />

      <Node
        x={456}
        y={236}
        w={232}
        h={72}
        title="SQL execution"
        lines={["Fleet and maintenance data", "Arithmetic runs in SQL"]}
      />
      <Arrow id={id} points="504,152 504,236" />
      <Arrow id={id} points="624,236 624,152" />

      <Node
        x={200}
        y={236}
        w={232}
        h={96}
        title="Python retrieval sidecar"
        lines={[
          "Intent registry",
          "Qdrant semantic retrieval",
          "Redis cache and sessions",
        ]}
      />
      <Arrow id={id} points="316,236 316,176" both />

      <Node
        x={16}
        y={236}
        w={150}
        h={72}
        title="Java EAM platform"
        lines={["Existing system"]}
      />
      <Arrow id={id} points="91,236 91,140 200,140" both />
      <Label x={100} y={200}>
        REST API
      </Label>

      <Arrow id={id} points="316,332 316,366" dashed head={false} />
      <Node
        x={200}
        y={366}
        w={488}
        h={70}
        tone="dashed"
        title="Data synchronisation: alternatives explored"
        lines={[
          "Apache Airflow DAGs and Delta Sync logic were evaluated;",
          "a different approach was chosen",
        ]}
      />
    </DiagramFrame>
  );
}
