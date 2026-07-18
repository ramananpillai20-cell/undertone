// Test harness for the adaptive engine. Not wired into production flow.
// Run traces via the dev route /dev/engine-trace, or import runAllScenarios
// from a node script.

import {
  applyAnswer,
  currentMargins,
  estimatedTotal,
  initEngine,
  MAX_QUESTIONS,
  nextQuestion,
} from "./engine";
import { byId } from "./pool";
import type { Gender } from "./store";

export type TraceStep = {
  step: number;
  qid: string;
  axis: string;
  chosenOptionIndex: number;
  chosenOptionLabel: string;
  marginsBefore: Record<string, number>;
  marginsAfter: Record<string, number>;
};

export type TraceResult = {
  scenario: string;
  gender: Gender;
  steps: TraceStep[];
  finalScores: Record<string, number>;
  finalMargins: Record<string, number>;
  totalQuestions: number;
  stopReason: string;
  estimateAtStart: number;
};

/**
 * Answer picker: given the question, return the option index to pick.
 * This lets us script different "user personas" for the harness.
 */
export type AnswerPicker = (qid: string, axis: string) => number;

export function runScenario(
  scenario: string,
  gender: Gender,
  pick: AnswerPicker,
): TraceResult {
  let state = initEngine(gender);
  const steps: TraceStep[] = [];
  const estimateAtStart = estimatedTotal(state);
  let stopReason = "complete";

  for (let i = 0; i < MAX_QUESTIONS + 2; i++) {
    const q = nextQuestion(state);
    if (!q) break;
    const marginsBefore = currentMargins(state);
    const optIdx = Math.min(pick(q.id, q.axis), q.options.length - 1);
    state = applyAnswer(state, q.id, optIdx);
    const marginsAfter = currentMargins(state);
    steps.push({
      step: steps.length + 1,
      qid: q.id,
      axis: q.axis,
      chosenOptionIndex: optIdx,
      chosenOptionLabel: byId(q.id)?.options[optIdx]?.label ?? "?",
      marginsBefore,
      marginsAfter,
    });
    if (state.askedIds.length >= MAX_QUESTIONS) {
      stopReason = "hit MAX_QUESTIONS (16)";
      break;
    }
  }

  return {
    scenario,
    gender,
    steps,
    finalScores: { ...state.scores } as Record<string, number>,
    finalMargins: currentMargins(state) as Record<string, number>,
    totalQuestions: state.askedIds.length,
    stopReason: nextQuestion(state) === null ? "no more eligible questions" : stopReason,
    estimateAtStart,
  };
}

/** A few synthetic personas to verify branching. */
export function runAllScenarios(): TraceResult[] {
  return [
    // 1) Strongly warm+dark answers everywhere -> should resolve
    //    temperature and depth fast, then still poke at chroma to hit MIN.
    runScenario("Warm+Dark, decisive", "female", () => 0),

    // 2) Strongly cool+light -> option B on binary Qs (idx 1).
    runScenario("Cool+Light, decisive", "female", () => 1),

    // 3) Wishy-washy: always the "no change / not sure / skip" option.
    //    Should push the engine to MAX_QUESTIONS because nothing resolves.
    runScenario("Neutral / unsure", "female", (qid) => {
      const q = byId(qid)!;
      return q.options.length - 1; // usually the neutral/skip option
    }),

    // 4) Male path — verifies T7 is available.
    runScenario("Warm+Dark male (T7 eligible)", "male", () => 0),

    // 5) Chroma-first tie-break check: user answers T & D decisively
    //    (idx 0) but every Chroma Q at idx 2 (Depends / no points).
    runScenario("Chroma stays 0 (tie-break sanity)", "female", (qid, axis) => {
      if (axis === "chroma") return 2;
      return 0;
    }),
  ];
}
