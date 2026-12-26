import type { ReactNode } from "react";
import { cn } from "@/lib/cn";

/** Drawing primitives for the architecture diagrams. Colours come from tokens via utility classes. */

interface FrameProps {
  id: string;
  title: string;
  description: string;
  viewBox: string;
  children: ReactNode;
}

export function DiagramFrame({ id, title, description, viewBox, children }: FrameProps) {
  return (
    <div
      role="region"
      aria-label={`${title} (scrollable)`}
      tabIndex={0}
      className="overflow-x-auto border border-line bg-white"
    >
      <svg
        role="img"
        aria-labelledby={`${id}-title ${id}-desc`}
        viewBox={viewBox}
        className="block h-auto w-full min-w-diagram"
      >
        <title id={`${id}-title`}>{title}</title>
        <desc id={`${id}-desc`}>{description}</desc>
        <defs>
          <marker
            id={`${id}-arrow`}
            viewBox="0 0 10 10"
            refX="9"
            refY="5"
            markerWidth="7"
            markerHeight="7"
            orient="auto-start-reverse"
          >
            <path d="M0 0 L10 5 L0 10 z" className="fill-navy" />
          </marker>
        </defs>
        {children}
      </svg>
    </div>
  );
}

type Tone = "solid" | "primary" | "dashed" | "container";

const BOX: Record<Tone, string> = {
  solid: "fill-white stroke-navy",
  primary: "fill-navy stroke-navy",
  dashed: "fill-white stroke-slate",
  container: "fill-surface stroke-line",
};

interface NodeProps {
  x: number;
  y: number;
  w: number;
  h: number;
  title: string;
  lines?: string[];
  tone?: Tone;
}

/** A labelled box. Text is centred; the first line is the title. */
export function Node({ x, y, w, h, title, lines = [], tone = "solid" }: NodeProps) {
  const all = [title, ...lines];
  const lineHeight = 17;
  const startY = y + h / 2 - ((all.length - 1) * lineHeight) / 2 + 4.5;
  const textClass = tone === "primary" ? "fill-white" : "fill-navy";
  return (
    <g>
      <rect
        x={x}
        y={y}
        width={w}
        height={h}
        rx={2}
        strokeWidth={1.25}
        strokeDasharray={tone === "dashed" ? "5 4" : undefined}
        className={BOX[tone]}
      />
      <text textAnchor="middle" fontSize={13} className={cn("font-sans", textClass)}>
        {all.map((line, i) => (
          <tspan
            key={line}
            x={x + w / 2}
            y={startY + i * lineHeight}
            fontWeight={i === 0 ? 600 : 400}
          >
            {line}
          </tspan>
        ))}
      </text>
    </g>
  );
}

/** Container with a small heading in its top-left corner. */
export function Group({
  x,
  y,
  w,
  h,
  label,
}: {
  x: number;
  y: number;
  w: number;
  h: number;
  label: string;
}) {
  return (
    <g>
      <rect
        x={x}
        y={y}
        width={w}
        height={h}
        rx={2}
        strokeWidth={1}
        className={BOX.container}
      />
      <text
        x={x + 16}
        y={y + 22}
        fontSize={12}
        fontWeight={600}
        className="fill-slate-strong font-sans"
      >
        {label}
      </text>
    </g>
  );
}

interface ArrowProps {
  id: string;
  /** Polyline points, e.g. "10,10 50,10 50,40" */
  points: string;
  both?: boolean;
  dashed?: boolean;
  head?: boolean;
}

export function Arrow({
  id,
  points,
  both = false,
  dashed = false,
  head = true,
}: ArrowProps) {
  return (
    <polyline
      points={points}
      fill="none"
      strokeWidth={1.5}
      strokeDasharray={dashed ? "5 4" : undefined}
      className={dashed ? "stroke-slate" : "stroke-navy"}
      markerEnd={head ? `url(#${id}-arrow)` : undefined}
      markerStart={both ? `url(#${id}-arrow)` : undefined}
    />
  );
}

export function Label({
  x,
  y,
  children,
  anchor = "start",
}: {
  x: number;
  y: number;
  children: ReactNode;
  anchor?: "start" | "middle" | "end";
}) {
  return (
    <text
      x={x}
      y={y}
      textAnchor={anchor}
      fontSize={12}
      className="fill-slate-strong font-sans"
    >
      {children}
    </text>
  );
}
