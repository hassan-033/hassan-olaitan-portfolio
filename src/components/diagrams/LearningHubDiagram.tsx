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
    <DiagramFrame id={id} title={title} description={description} viewBox="0 0 720 340">
      <Node
        x={16}
        y={50}
        w={170}
        h={120}
        title="Students"
        lines={["Register", "Upload timetables"]}
      />
      <Node x={16} y={182} w={170} h={54} title="Tutor management" />
      <Node x={16} y={248} w={170} h={54} title="Invited tutors" />

      <Group x={250} y={16} w={454} h={308} label="Learning Hub Africa platform" />
      <Node x={270} y={50} w={414} h={54} title="Student biodata onboarding" />
      <Node x={270} y={116} w={414} h={54} title="AI-assisted timetable upload" />
      <Node
        x={270}
        y={182}
        w={414}
        h={54}
        title="Administrative dashboard"
        lines={["Analytics and event management"]}
      />
      <Node x={270} y={248} w={414} h={54} title="Invite-only tutor recruitment" />

      <Arrow id={id} points="186,77 270,77" />
      <Arrow id={id} points="186,143 270,143" />
      <Arrow id={id} points="186,209 270,209" />
      <Arrow id={id} points="186,275 270,275" />
    </DiagramFrame>
  );
}
