// Reads the palette from src/styles/tokens.css and checks every text/background pairing
// the system allows. Run with `npm run contrast`. Exits non-zero if an AA pairing fails.
import { readFileSync } from "node:fs";

const css = readFileSync(new URL("../src/styles/tokens.css", import.meta.url), "utf8");
const color = (name) => {
  const m = css.match(new RegExp(`--color-${name}:\\s*(#[0-9a-fA-F]{6})`));
  if (!m) throw new Error(`Token --color-${name} not found as a hex value`);
  return m[1];
};
const lum = (hex) => {
  const c = [1, 3, 5]
    .map((i) => parseInt(hex.slice(i, i + 2), 16) / 255)
    .map((v) => (v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4));
  return 0.2126 * c[0] + 0.7152 * c[1] + 0.0722 * c[2];
};
const ratio = (a, b) => {
  const [hi, lo] = [lum(a), lum(b)].sort((x, y) => y - x);
  return (hi + 0.05) / (lo + 0.05);
};

// [foreground, background, minimum ratio, usage]
const pairs = [
  ["navy", "white", 4.5, "body and headings on white"],
  ["navy", "surface", 4.5, "body on tinted surface"],
  ["slate", "white", 4.5, "supporting text on white"],
  ["slate-strong", "surface", 4.5, "small text on tinted surface"],
  ["slate-strong", "white", 4.5, "small text on white"],
  ["teal-text", "white", 4.5, "teal links and small text on white"],
  ["teal-text", "surface", 4.5, "teal links on tinted surface"],
  ["white", "navy", 4.5, "text on navy sections and primary buttons"],
  ["on-navy-muted", "navy", 4.5, "secondary text on navy"],
  ["amber", "navy", 4.5, "amber text/rules on navy"],
  ["white", "slate-strong", 4.5, "button hover state (primary)"],
  // UI components and large text only (3:1)
  ["teal", "white", 3, "teal markers, borders, focus ring on white"],
  ["teal", "navy", 3, "teal markers on navy"],
  ["amber", "navy", 3, "amber focus ring on navy"],
];

// brand.ts mirrors the tokens for Open Graph images and must not drift.
const brandSrc = readFileSync(new URL("../src/lib/brand.ts", import.meta.url), "utf8");
const brandChecks = [
  ["white", "white"],
  ["navy", "navy"],
  ["slate", "slate"],
  ["slateStrong", "slate-strong"],
  ["teal", "teal"],
  ["amber", "amber"],
  ["rule", "on-navy-muted"],
];
let failed = false;
for (const [key, token] of brandChecks) {
  const m = brandSrc.match(new RegExp(`${key}:\\s*"(#[0-9a-fA-F]{6})"`));
  const ok = m && m[1].toLowerCase() === color(token).toLowerCase();
  if (!ok) failed = true;
  console.log(`${ok ? "PASS" : "FAIL"}  brand.${key} matches --color-${token}`);
}
for (const [fg, bg, min, use] of pairs) {
  const r = ratio(color(fg), color(bg));
  const ok = r >= min;
  if (!ok) failed = true;
  console.log(
    `${ok ? "PASS" : "FAIL"}  ${r.toFixed(2).padStart(5)}:1 (min ${min})  ${fg} on ${bg}  ${use}`,
  );
}
// Documented non-pairings: these are intentionally never used for text.
for (const [fg, bg, note] of [
  ["teal", "white", "small text (use teal-text)"],
  ["amber", "white", "any text (decorative rules only)"],
  ["slate", "navy", "any text (use on-navy-muted)"],
]) {
  console.log(
    `NOTE  ${ratio(color(fg), color(bg)).toFixed(2).padStart(5)}:1  ${fg} on ${bg} is not used for ${note}`,
  );
}
process.exit(failed ? 1 : 0);
