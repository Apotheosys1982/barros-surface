import fs from "node:fs";
import assert from "node:assert/strict";
const source = fs.readFileSync(
  new URL("../src/tokens.css", import.meta.url),
  "utf8",
);
function luminance(hex) {
  const [r, g, b] = hex
    .slice(1)
    .match(hex.length === 4 ? /./g : /../g)
    .map((x) => parseInt(x.length === 1 ? x + x : x, 16) / 255)
    .map((c) => (c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4));
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}
const tokens = {};
for (const theme of source.split("}").filter((x) => x.trim())) {
  for (const [, name, value] of theme.matchAll(/--([\w-]+):\s*([^;]+);/g))
    tokens[name] = value;
  const resolve = (name) =>
    tokens[name].startsWith("#")
      ? tokens[name]
      : resolve(tokens[name].slice(6, -1));
  const ratios = {};
  for (const [fg, bg] of [
    ["ink", "paper"],
    ["muted", "paper"],
    ["muted", "canvas"],
    ["accent", "soft"],
    ["on-solid", "solid"],
    ["attention", "warn-bg"],
    ["alt", "alt-bg"],
    ["accent", "paper"],
    ["focus", "paper"],
  ]) {
    const a = luminance(resolve(fg)),
      b = luminance(resolve(bg));
    const value = (Math.max(a, b) + 0.05) / (Math.min(a, b) + 0.05);
    assert(value >= 4.5, fg + " on " + bg);
    ratios[fg + "/" + bg] = Number(value.toFixed(2));
  }
  console.log(
    JSON.stringify({
      theme: theme.includes("dark") ? "dark" : "light",
      ratios,
    }),
  );
}
