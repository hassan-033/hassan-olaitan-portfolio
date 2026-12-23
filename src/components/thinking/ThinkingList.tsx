import Link from "next/link";
import type { ThinkingPiece } from "@/data/types";
import { topicLabel } from "@/data/thinking-topics";
import { formatDate } from "@/lib/format";
import { readingMinutes, sortedPieces } from "@/lib/thinking";

/** Published pieces, newest first. Rendered only when the data file has entries. */
export function ThinkingList({ pieces }: { pieces: ThinkingPiece[] }) {
  return (
    <ol className="space-y-10">
      {sortedPieces(pieces).map((piece) => (
        <li key={piece.slug} className="border-t border-navy pt-6">
          <p className="flex flex-wrap gap-x-4 gap-y-1 text-small text-slate-strong">
            <span>{topicLabel(piece.topic)}</span>
            <time dateTime={piece.date}>{formatDate(piece.date)}</time>
            <span>{readingMinutes(piece)} min read</span>
          </p>
          <h2 className="mt-3 text-h3">
            <Link
              href={`/thinking/${piece.slug}`}
              className="underline-offset-4 hover:underline"
            >
              {piece.title}
            </Link>
          </h2>
          <p className="mt-3 max-w-measure">{piece.summary}</p>
        </li>
      ))}
    </ol>
  );
}
