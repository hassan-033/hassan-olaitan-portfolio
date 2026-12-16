/** Join class names, skipping falsy values. Deliberately tiny; no dependency needed. */
export function cn(...parts: Array<string | false | null | undefined>): string {
  return parts.filter(Boolean).join(" ");
}
