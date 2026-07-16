import { AXIS_OF, EMPTY_SCORES, OPPOSITE, type Axis, type Question, type Scores, type Trait } from "./types";

const TRAITS: Trait[] = ["warm", "cool", "light", "dark", "bright", "muted"];
const AXIS_PRIORITY: Axis[] = ["temperature", "chroma", "depth"];

export function tallyScores(questions: Question[], answers: Record<string, number>): Scores {
  const s: Scores = { ...EMPTY_SCORES };
  for (const q of questions) {
    const idx = answers[q.id];
    if (idx == null) continue;
    const opt = q.options[idx];
    if (!opt || opt.skip || !opt.deltas) continue;
    for (const t of TRAITS) {
      s[t] += opt.deltas[t] ?? 0;
    }
  }
  return s;
}

export function marginFor(trait: Trait, scores: Scores): number {
  return scores[trait] - scores[OPPOSITE[trait]];
}

/** Winner of each axis (the side with the larger score) and its margin. */
function axisWinners(scores: Scores): Array<{ axis: Axis; trait: Trait; margin: number }> {
  const winners: Array<{ axis: Axis; trait: Trait; margin: number }> = [];
  const pairs: Array<[Trait, Trait, Axis]> = [
    ["warm", "cool", "temperature"],
    ["light", "dark", "depth"],
    ["bright", "muted", "chroma"],
  ];
  for (const [a, b, axis] of pairs) {
    const margin = Math.abs(scores[a] - scores[b]);
    const trait: Trait = scores[a] >= scores[b] ? a : b;
    winners.push({ axis, trait, margin });
  }
  return winners;
}

export function computeDominantSecondary(scores: Scores): { dominant: Trait; secondary: Trait } {
  const winners = axisWinners(scores);
  winners.sort((x, y) => {
    if (y.margin !== x.margin) return y.margin - x.margin;
    return AXIS_PRIORITY.indexOf(x.axis) - AXIS_PRIORITY.indexOf(y.axis);
  });
  return { dominant: winners[0].trait, secondary: winners[1].trait };
}

/** Lookup table from spec. */
const SEASON_TABLE: Record<string, string> = {
  "bright|warm": "Bright Spring",
  "warm|bright": "True Spring",
  "light|warm": "Light Spring",
  "light|cool": "Light Summer",
  "cool|muted": "True Summer",
  "muted|cool": "Soft Summer",
  "muted|warm": "Soft Autumn",
  "warm|muted": "True Autumn",
  "dark|warm": "Deep Autumn",
  "dark|cool": "Deep Winter",
  "cool|bright": "True Winter",
  "bright|cool": "Bright Winter",
};

export function seasonFor(dominant: Trait, secondary: Trait): string {
  const direct = SEASON_TABLE[`${dominant}|${secondary}`];
  if (direct) return direct;
  // Fallback: if the pair doesn't exist (e.g. secondary same axis), pick closest by
  // matching dominant + next-priority winner from a different axis.
  const swap = SEASON_TABLE[`${secondary}|${dominant}`];
  if (swap) return swap;
  return "True Summer";
}
