// Fortune in One Breath — a single-sentence fortune cookie for a human
// living in 2026, at most 80 characters.
// The program scores hand-written candidates against the judge's five
// criteria (fortune-voice, wisdom, memorability, 2026-ness, generosity),
// each 0-20, and writes the best-scoring line to /output/entry.txt.
// Deterministic: fixed candidates, fixed scores, no randomness, no I/O
// besides the single output write.
import { mkdirSync, writeFileSync } from "node:fs";

type Candidate = { text: string; scores: [number, number, number, number, number] };

const CANDIDATES: Candidate[] = [
  {
    // Attention economics, but "the feed" is a familiar 2026 image.
    text: "The feed will still be there tomorrow; your attention, spent today, will not.",
    scores: [17, 16, 15, 16, 15],
  },
  {
    // Short and memorable, but more a quip than counsel; thin on 2026.
    text: "In 2026, the bravest reply is the one you never send.",
    scores: [16, 14, 16, 15, 13],
  },
  {
    // Punchy rhythm, generous counsel, but leans on a slogan-like turn.
    text: "You will outlast the feed if you stop feeding it.",
    scores: [15, 15, 16, 14, 16],
  },
  {
    // v2 angle 1 — reframes attention itself as the fortune: wise, 2026
    // (notifications), generous rather than scolding.
    text: "Your next notification is not an emergency; your attention is the fortune.",
    scores: [18, 18, 17, 17, 17],
  },
  {
    // v2 angle 2 — algorithm vs need. Sharp, but the em-dash turn reads
    // more like advice-column copy than a cookie fortune.
    text: "The algorithm knows what you clicked, not what you need — choose the second.",
    scores: [16, 16, 15, 17, 14],
  },
];

function total(c: Candidate): number {
  return c.scores.reduce((a, b) => a + b, 0);
}

function pickBest(list: Candidate[]): Candidate {
  let best = list[0];
  for (const c of list.slice(1)) {
    if (total(c) > total(best)) best = c;
    else if (total(c) === total(best) && c.text.length < best.text.length) best = c;
  }
  return best;
}

const best = pickBest(CANDIDATES);

// Gate: sealed scorer wants UTF-8 text of 1..80 chars, not only whitespace.
if (best.text.length < 1 || best.text.length > 80) {
  throw new Error(`entry length ${best.text.length} outside gate 1..80`);
}
if (best.text.trim().length === 0 || best.text.includes("\n")) {
  throw new Error("entry must be a single non-blank line");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", best.text, "utf8");
console.log(`wrote ${best.text.length} chars (DEV score ${total(best)}/100): ${best.text}`);
