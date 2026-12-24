import { Arrow, DiagramFrame, Label, Node } from "./kit";

export function ResearchDiagram({
  title,
  description,
}: {
  title: string;
  description: string;
}) {
  const id = "research";
  return (
    <DiagramFrame id={id} title={title} description={description} viewBox="0 0 720 350">
      <Label x={16} y={22}>
        Text classification and LRP: method overview
      </Label>
      <Node x={16} y={36} w={100} h={74} title="Text" lines={["Input sentence"]} />
      <Node
        x={140}
        y={36}
        w={130}
        h={74}
        title="CNN classifier"
        lines={["Scans for local", "word patterns"]}
      />
      <Node
        x={294}
        y={36}
        w={110}
        h={74}
        title="Prediction"
        lines={["Class and score"]}
      />
      <Node
        x={428}
        y={36}
        w={138}
        h={74}
        title="LRP"
        lines={["Relevance passed", "back to inputs"]}
      />
      <Node
        x={590}
        y={36}
        w={114}
        h={74}
        title="Explanation"
        lines={["Relevance", "per word"]}
      />
      <Arrow id={id} points="116,73 140,73" />
      <Arrow id={id} points="270,73 294,73" />
      <Arrow id={id} points="404,73 428,73" />
      <Arrow id={id} points="566,73 590,73" />

      <Label x={16} y={170}>
        Physics-informed neural network
      </Label>
      <Node
        x={16}
        y={184}
        w={130}
        h={74}
        title="Problem"
        lines={["Second-order ODE", "and conditions"]}
      />
      <Node
        x={170}
        y={184}
        w={140}
        h={74}
        title="Neural network"
        lines={["Input to candidate", "solution"]}
      />
      <Node
        x={334}
        y={184}
        w={140}
        h={74}
        title="Derivatives"
        lines={["Automatic", "differentiation"]}
      />
      <Node
        x={498}
        y={184}
        w={206}
        h={74}
        title="Loss"
        lines={["Equation residual and", "condition terms"]}
      />
      <Arrow id={id} points="146,221 170,221" />
      <Arrow id={id} points="310,221 334,221" />
      <Arrow id={id} points="474,221 498,221" />

      <Arrow id={id} points="601,258 601,300 240,300 240,258" />
      <Label x={420} y={322} anchor="middle">
        Training updates the network to reduce the loss
      </Label>
    </DiagramFrame>
  );
}
