import type { ArticleBlock, ThinkingPiece } from "@/data/types";

const WORDS_PER_MINUTE = 220;

function blockText(block: ArticleBlock): string {
  switch (block.type) {
    case "list":
      return block.items.join(" ");
    case "quote":
      return `${block.text} ${block.cite ?? ""}`;
    default:
      return block.text;
  }
}

/** Reading time in whole minutes (minimum 1). An explicit value on the piece wins. */
export function readingMinutes(piece: ThinkingPiece): number {
  if (piece.readingMinutes) return piece.readingMinutes;
  const words = piece.body.map(blockText).join(" ").split(/\s+/).filter(Boolean).length;
  return Math.max(1, Math.round(words / WORDS_PER_MINUTE));
}

/** Newest first. */
export function sortedPieces(pieces: ThinkingPiece[]): ThinkingPiece[] {
  return [...pieces].sort((a, b) => b.date.localeCompare(a.date));
}
