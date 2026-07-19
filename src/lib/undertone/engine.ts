// Adaptive quiz engine — Stage 1 deliverable.
//
// Pure state machine. No React, no storage. Given a state + an answer,
// returns the next state; given a state, returns the next question to ask
// (or null when the quiz is complete).
//
// Rules (spec Part 1):
//   - Opening set: gendered T1 (T1_F or T1_M), T2, D1, D2 asked first, in that order.
//   - After opening: pick axis with LOWEST current margin. Ties broken
//     by priority: chroma > temperature > depth.
//   - Skip any axis whose margin >= 4 (resolved), UNLESS every other
//     axis is out of unused questions.
//   - Skip axes whose pool is exhausted.
//   - Hard limits: min 8, max 16 questions.
//   - Stop when: max reached, OR (>= min AND no eligible axis has any
//     unresolved unused questions).

import { EMPTY_SCORES, type Scores } from "./types";
import {
  OPENING_SET,
  byId,
  poolForGender,
  type PoolAxis,
  type PoolQuestion,
} from "./pool";
import type { Gender } from "./store";

export const MIN_QUESTIONS = 8;
export const MAX_QUESTIONS = 16;
export const RESOLVED_MARGIN = 4;
const TIE_PRIORITY: PoolAxis[] = ["chroma", "temperature", "depth"];

export type AxisMargins = Record<PoolAxis, number>;

export type EngineState = {
  gender: Gender;
  askedIds: string[]; // in order asked
  answers: Record<string, number>; // qid -> option index
  scores: Scores;
};

export function initEngine(gender: Gender): EngineState {
  return {
    gender,
    askedIds: [],
    answers: {},
    scores: { ...EMPTY_SCORES },
  };
}

function marginsFrom(scores: Scores): AxisMargins {
  return {
    temperature: Math.abs(scores.warm - scores.cool),
    depth: Math.abs(scores.light - scores.dark),
    chroma: Math.abs(scores.bright - scores.muted),
  };
}

export function currentMargins(state: EngineState): AxisMargins {
  return marginsFrom(state.scores);
}

function unusedByAxis(state: EngineState): Record<PoolAxis, PoolQuestion[]> {
  const pool = poolForGender(state.gender);
  const asked = new Set(state.askedIds);
  const out: Record<PoolAxis, PoolQuestion[]> = {
    temperature: [], depth: [], chroma: [],
  };
  for (const q of pool) {
    if (!asked.has(q.id)) out[q.axis].push(q);
  }
  return out;
}

/** Returns the next question to ask, or null when the quiz is complete. */
export function nextQuestion(state: EngineState): PoolQuestion | null {
  // 1) Opening set, in order. Skip gender-excluded opening variants.
  for (const id of OPENING_SET) {
    if (!state.askedIds.includes(id)) {
      const q = byId(id);
      if (q && (!q.onlyFor || q.onlyFor === state.gender)) return q;
    }
  }

  // 2) Hard cap.
  if (state.askedIds.length >= MAX_QUESTIONS) return null;

  const unused = unusedByAxis(state);
  const margins = marginsFrom(state.scores);

  // 3) Candidate axes = those with any unused questions.
  const withUnused = TIE_PRIORITY.filter((a) => unused[a].length > 0);
  if (withUnused.length === 0) return null;

  // 4) Prefer unresolved axes (margin < RESOLVED_MARGIN). If all remaining
  //    unused-axis questions are resolved, we still keep going ONLY if we
  //    haven't reached the minimum yet.
  const unresolved = withUnused.filter((a) => margins[a] < RESOLVED_MARGIN);
  const pickFrom = unresolved.length > 0 ? unresolved : withUnused;

  if (unresolved.length === 0 && state.askedIds.length >= MIN_QUESTIONS) {
    return null;
  }

  // 5) Choose axis with lowest margin; ties by TIE_PRIORITY.
  let bestAxis: PoolAxis = pickFrom[0];
  let bestMargin = margins[bestAxis];
  for (const a of pickFrom) {
    if (
      margins[a] < bestMargin ||
      (margins[a] === bestMargin &&
        TIE_PRIORITY.indexOf(a) < TIE_PRIORITY.indexOf(bestAxis))
    ) {
      bestAxis = a;
      bestMargin = margins[a];
    }
  }

  // 6) Return next unused question from that axis (pool order).
  return unused[bestAxis][0] ?? null;
}

/** Apply an answer (option index) to the current question and return new state. */
export function applyAnswer(
  state: EngineState,
  qid: string,
  optionIndex: number,
): EngineState {
  const q = byId(qid);
  if (!q) return state;
  const opt = q.options[optionIndex];
  const scores = { ...state.scores };
  if (opt && !opt.skip && opt.deltas) {
    for (const k of Object.keys(opt.deltas) as Array<keyof Scores>) {
      scores[k] = (scores[k] ?? 0) + (opt.deltas[k] ?? 0);
    }
  }
  return {
    ...state,
    askedIds: [...state.askedIds, qid],
    answers: { ...state.answers, [qid]: optionIndex },
    scores,
  };
}

export function isComplete(state: EngineState): boolean {
  return nextQuestion(state) === null;
}

/** For the estimated progress bar. Estimate = min(current+1, MIN) once
 *  we're still in the opening, otherwise scale between MIN and MAX by how
 *  many axes remain unresolved. */
export function estimatedTotal(state: EngineState): number {
  const margins = marginsFrom(state.scores);
  const unresolvedAxes = (["temperature", "depth", "chroma"] as PoolAxis[])
    .filter((a) => margins[a] < RESOLVED_MARGIN).length;
  const base = MIN_QUESTIONS + unresolvedAxes * 2;
  return Math.max(MIN_QUESTIONS, Math.min(MAX_QUESTIONS, base));
}
