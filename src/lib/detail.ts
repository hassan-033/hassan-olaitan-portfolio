import type { TextBlock } from "@/data/types";
import type { DetailBlockData } from "@/components/ui/DetailSections";

/** Builds a detail section from a TextBlock, or nothing if there is no verified content. */
export function textSection(
  id: string,
  title: string,
  block: TextBlock | undefined,
): DetailBlockData | undefined {
  const paragraphs = block?.paragraphs?.filter(Boolean) ?? [];
  const points = block?.points?.filter(Boolean) ?? [];
  if (paragraphs.length === 0 && points.length === 0) return undefined;
  return { id, title, paragraphs, points };
}

export function present<T>(items: Array<T | undefined>): T[] {
  return items.filter((i): i is T => i !== undefined);
}
