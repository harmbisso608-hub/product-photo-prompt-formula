// The Product Photo Prompt Formula
// A tiny program that writes one reusable prompt formula plus a filled
// example to /output/entry.txt for the make.fun judge.
//
// Why this shape: sellers rarely fail on the product, they fail on the
// photographic decisions around it. So the formula locks every decision
// a studio shoot would make (surface, angle, light, lens, shadow,
// negative space, exclusions) as a fill-in slot, in the order a
// photographer would set them up. Swap the bracketed slots and the
// same sentence works for a candle, a watch, or a jar of jam.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const entry = [
  "Formula: Studio product photo of [product, material, colour] on [matte surface, colour], [hero angle], large softbox upper left, gentle fill from right, soft grounded shadow, [lens, e.g. 85mm], sharp label and texture, clean negative space, premium e-commerce style, no hands, no props, no clutter.",
  "Example: Studio product photo of a matte black wireless earbuds case on warm grey stone, three-quarter hero angle, large softbox upper left, gentle fill from right, soft grounded shadow, 85mm, sharp logo and texture, generous negative space, premium e-commerce style, no hands, no props, no clutter.",
].join("\n");

// The gate accepts 1 to 780 characters and the brief asks for under
// 120 words in all, so fail loudly here rather than enter a text the
// judge would never see.
const words = entry.split(/\s+/).length;
if (entry.length > 780 || words >= 120) {
  throw new Error(`entry too long: ${entry.length} chars, ${words} words`);
}

const outPath = "/output/entry.txt";
mkdirSync(dirname(outPath), { recursive: true });
writeFileSync(outPath, entry + "\n", "utf8");
console.log(entry);
