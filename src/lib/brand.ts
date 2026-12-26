/**
 * Brand colours for places that cannot read CSS variables (Open Graph images, favicon).
 * These mirror src/styles/tokens.css, and `npm run contrast` fails if they drift.
 */
export const brand = {
  white: "#ffffff",
  navy: "#142b4a",
  slate: "#64748b",
  slateStrong: "#475569",
  teal: "#168c83",
  amber: "#c69a50",
  rule: "#cbd5e1",
} as const;
