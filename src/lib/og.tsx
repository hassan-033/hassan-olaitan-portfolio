import { readFile } from "node:fs/promises";
import path from "node:path";
import { ImageResponse } from "next/og";
import { site } from "@/data/site";
import { brand } from "./brand";

export const OG_SIZE = { width: 1200, height: 630 } as const;
export const OG_CONTENT_TYPE = "image/png";

interface OgCardInput {
  /** Short label above the title, e.g. "Case study". */
  eyebrow: string;
  title: string;
  /** One line under the title, e.g. the status or a summary. */
  subtitle?: string;
}

function asset(file: string) {
  return readFile(path.join(process.cwd(), "src/assets/og", file));
}

function titleSize(title: string): number {
  if (title.length <= 24) return 92;
  if (title.length <= 44) return 76;
  if (title.length <= 70) return 62;
  return 52;
}

function clip(text: string, max: number): string {
  if (text.length <= max) return text;
  const cut = text.slice(0, max);
  return `${cut.slice(0, cut.lastIndexOf(" "))}\u2026`;
}

/**
 * Shared social-sharing card: white ground, navy serif title, one short amber rule, and a quiet footer.
 * Every Open Graph image on the site is built here so they stay consistent.
 */
export async function renderOgCard({ eyebrow, title, subtitle }: OgCardInput) {
  const [serif, sans, sansStrong] = await Promise.all([
    asset("newsreader-latin-500-normal.woff"),
    asset("inter-latin-400-normal.woff"),
    asset("inter-latin-600-normal.woff"),
  ]);

  return new ImageResponse(
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        width: "100%",
        height: "100%",
        background: brand.white,
        padding: "68px 84px 60px",
      }}
    >
      <div style={{ display: "flex", flexDirection: "column" }}>
        <div
          style={{
            display: "flex",
            fontFamily: "Inter",
            fontWeight: 600,
            fontSize: 26,
            letterSpacing: 3,
            textTransform: "uppercase",
            color: brand.slateStrong,
          }}
        >
          {eyebrow}
        </div>
        <div
          style={{
            display: "flex",
            width: 72,
            height: 4,
            background: brand.amber,
            marginTop: 26,
          }}
        />
        <div
          style={{
            display: "flex",
            fontFamily: "Newsreader",
            fontWeight: 500,
            fontSize: titleSize(title),
            lineHeight: 1.1,
            letterSpacing: -1,
            color: brand.navy,
            marginTop: 40,
          }}
        >
          {title}
        </div>
        {subtitle ? (
          <div
            style={{
              display: "flex",
              fontFamily: "Inter",
              fontWeight: 400,
              fontSize: 30,
              lineHeight: 1.4,
              color: brand.slateStrong,
              marginTop: 28,
              maxWidth: 980,
            }}
          >
            {clip(subtitle, 118)}
          </div>
        ) : null}
      </div>
      <div
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          borderTop: `2px solid ${brand.rule}`,
          paddingTop: 28,
        }}
      >
        <div style={{ display: "flex", alignItems: "center" }}>
          <div
            style={{
              display: "flex",
              width: 16,
              height: 16,
              background: brand.teal,
              marginRight: 18,
            }}
          />
          <div
            style={{
              display: "flex",
              fontFamily: "Newsreader",
              fontWeight: 500,
              fontSize: 38,
              color: brand.navy,
            }}
          >
            {site.name}
          </div>
        </div>
        <div
          style={{
            display: "flex",
            fontFamily: "Inter",
            fontSize: 24,
            color: brand.slateStrong,
          }}
        >
          {site.positioning.join(". ")}.
        </div>
      </div>
    </div>,
    {
      ...OG_SIZE,
      fonts: [
        { name: "Newsreader", data: serif, weight: 500, style: "normal" },
        { name: "Inter", data: sans, weight: 400, style: "normal" },
        { name: "Inter", data: sansStrong, weight: 600, style: "normal" },
      ],
    },
  );
}
