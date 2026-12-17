export interface Pathway {
  audience: string;
  label: string;
  href: string;
}

/** Fast routes for each audience, shown directly under the hero. */
export const pathways: Pathway[] = [
  {
    audience: "Recruiters and engineering managers",
    label: "Experience and technical work",
    href: "/work",
  },
  {
    audience: "Founders and clients",
    label: "Capabilities and products built",
    href: "/ventures",
  },
  {
    audience: "Researchers and collaborators",
    label: "Scientific explorations",
    href: "/research",
  },
  {
    audience: "Partners",
    label: "Start a conversation",
    href: "/contact",
  },
];
