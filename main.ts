// One Emoji for Your Wallet Today
// Writes exactly one emoji to /output/entry.txt — nothing else.
// The emoji: 🫠 (melting face) — the wallet didn't crash, it melted.
// One look and every trader knows: the money evaporated, the bag is
// a puddle, and all that's left is a face sliding off the chart.

import { mkdirSync, writeFileSync } from "node:fs";

const EMOJI = "🫠";

// Guard: the gate allows 1–280 chars and rejects whitespace-only text,
// so refuse to write anything that is not exactly one non-whitespace char.
if ([...EMOJI].length !== 1 || EMOJI.trim() === "") {
  throw new Error("entry must be exactly one emoji");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", EMOJI, "utf8");
console.log(`Wrote entry: ${EMOJI}`);
