/** True for values that still hold a "[TODO: ...]" placeholder instead of real content. */
export function isPlaceholder(value: string): boolean {
  return value.startsWith("[TODO");
}
