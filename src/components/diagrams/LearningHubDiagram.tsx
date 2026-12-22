import { Arrow, DiagramFrame, Group, Node } from "./kit";

export function LearningHubDiagram({
  title,
  description,
}: {
  title: string;
  description: string;
}) {
  const id = "learning-hub";
  return (
    <DiagramFrame id={id} title={title} description={description} viewBox="0 0 720 420">
      <Node
        x={16}
        y={50}
        w={140}
        h={120}
        title="Students"
        lines={["Register", "Upload timetables"]}
      />
      <Node x={16} y={182} w={140} h={54} title="Tutor management" />
      <Node x={16} y={248} w={140} h={54} title="Invited tutors" />

      <Group
        x={210}
        y={16}
        w={330}
        h={388}
        label="Learning Hub Africa platform (Next.js, TypeScript)"
      />
      <Node x={226} y={50} w={298} h={54} title="Student biodata onboarding" />
      <Node x={226} y={116} w={298} h={54} title="AI-assisted timetable upload" />
      <Node
        x={226}
        y={182}
        w={298}
        h={54}
        title="Administrative dashboard"
        lines={["Analytics and events"]}
      />
      <Node x={226} y={248} w={298} h={54} title="Invite-only tutor recruitment" />
      <Node
        x={226}
        y={314}
        w={298}
        h={74}
        tone="dashed"
        title="Online payments"
        lines={["First-phase scope", "Status to be confirmed"]}
      />

      <Arrow id={id} points="156,77 226,77" />
      <Arrow id={id} points="156,143 226,143" />
      <Arrow id={id} points="156,209 226,209" />
      <Arrow id={id} points="156,275 226,275" />

      <Arrow id={id} points="540,210 580,210" both />
      <Node x={580} y={165} w={124} h={90} title="PostgreSQL" lines={["via Prisma"]} />
    </DiagramFrame>
  );
}
