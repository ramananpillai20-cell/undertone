// Adaptive quiz question pool (Part 2 spec).
// This module defines the full pool of tagged questions.
// Copy is included for reuse in Stage 2 UI, but the engine
// (engine.ts) only needs { id, axis, options[].deltas }.

import type { Scores } from "./types";
import type { Gender } from "./store";

export type PoolAxis = "temperature" | "depth" | "chroma";

export type PoolVisual =
  | { kind: "swatches"; swatches: string[] } // per-option swatches
  | { kind: "row"; label: string }
  | { kind: "bw" }
  | { kind: "pattern" }
  | { kind: "skin-tones" }
  | { kind: "hair-swatches" }
  | { kind: "eye-swatches" };

export type PoolOption = {
  label: string;
  deltas?: Partial<Scores>;
  swatch?: string; // single hex for visual-per-option variants
  skip?: boolean;
};

export type PoolQuestion = {
  id: string;
  axis: PoolAxis;
  prompt: string;
  visual?: PoolVisual;
  options: PoolOption[];
  // Optional gender gate — undefined = shown to all
  onlyFor?: Gender;
};

// ---------- TEMPERATURE ----------
export const T1_F: PoolQuestion = {
  id: "T1_F",
  axis: "temperature",
  onlyFor: "female",
  prompt: "Does your makeup or sunscreen turn orange, or turn gray, by evening?",
  options: [
    { label: "Orange", deltas: { warm: 2 } },
    { label: "Gray", deltas: { cool: 2 } },
    { label: "No change", deltas: { warm: 1, cool: 1 } },
    { label: "Skip", skip: true },
  ],
};

export const T1_M: PoolQuestion = {
  id: "T1_M",
  axis: "temperature",
  onlyFor: "male",
  prompt: "After a day out in the sun (no sunscreen, or a tinted sunscreen), what happens to your skin?",
  options: [
    { label: "Looks a bit more golden/orange by evening", deltas: { warm: 2 } },
    { label: "Looks a bit gray or dull, doesn't really warm up", deltas: { cool: 2 } },
    { label: "Doesn't change much", deltas: { warm: 1, cool: 1 } },
    { label: "Never paid attention", skip: true },
  ],
};

export const T2: PoolQuestion = {
  id: "T2",
  axis: "temperature",
  prompt: "Gold or silver — which one do people compliment you in more?",
  options: [
    { label: "Gold", deltas: { warm: 2 } },
    { label: "Silver", deltas: { cool: 2 } },
    { label: "No difference", deltas: { warm: 1, cool: 1 } },
  ],
};

export const T3: PoolQuestion = {
  id: "T3",
  axis: "temperature",
  prompt: "In winter, does your skin look dull without any color on it?",
  options: [
    { label: "Yes, dull", deltas: { cool: 1 } },
    { label: "No, still warm-looking", deltas: { warm: 1 } },
    { label: "No change" },
  ],
};

export const T4: PoolQuestion = {
  id: "T4",
  axis: "temperature",
  prompt: "Does your hair look reddish or golden in strong sunlight?",
  options: [
    { label: "Yes", deltas: { warm: 2 } },
    { label: "No, stays the same", deltas: { cool: 2 } },
    { label: "Never noticed" },
  ],
};

export const T5: PoolQuestion = {
  id: "T5",
  axis: "temperature",
  prompt: "Tap the closest match to your eye color.",
  visual: { kind: "eye-swatches" },
  options: [
    { label: "Warm honey-brown", swatch: "#8a5a2b", deltas: { warm: 2 } },
    { label: "Golden hazel", swatch: "#a67c3d", deltas: { warm: 2 } },
    { label: "Cool dark brown", swatch: "#3a2416", deltas: { cool: 2 } },
    { label: "Black", swatch: "#1a1210" },
    { label: "Gray-blue", swatch: "#6b7a86", deltas: { cool: 2 } },
  ],
};

export const T6: PoolQuestion = {
  id: "T6",
  axis: "temperature",
  prompt: "When you're sick, does your skin look yellowish, or grayish?",
  options: [
    { label: "Yellowish", deltas: { warm: 1 } },
    { label: "Grayish", deltas: { cool: 1 } },
  ],
};

// Men-only bonus (kept alongside T1 per confirmed decision, option b)
export const T7: PoolQuestion = {
  id: "T7",
  axis: "temperature",
  prompt: "Does facial hair look reddish or golden in sunlight?",
  onlyFor: "male",
  options: [
    { label: "Yes", deltas: { warm: 2 } },
    { label: "No, stays flat", deltas: { cool: 2 } },
    { label: "No facial hair / not sure", skip: true },
  ],
};

// ---------- DEPTH ----------
export const D1: PoolQuestion = {
  id: "D1",
  axis: "depth",
  prompt: "Tap the swatch closest to your natural skin tone.",
  visual: { kind: "skin-tones" },
  options: [
    { label: "Very Fair", swatch: "#f2d7c0", deltas: { light: 2 } },
    { label: "Fair", swatch: "#e6c2a0", deltas: { light: 2 } },
    { label: "Wheatish-Fair", swatch: "#d4a67a", deltas: { light: 1 } },
    { label: "Wheatish-Medium", swatch: "#b98a5e", deltas: { light: 1, dark: 1 } },
    { label: "Medium-Tan", swatch: "#a06f45", deltas: { light: 1, dark: 1 } },
    { label: "Tan/Brown", swatch: "#7a4f2f", deltas: { dark: 1 } },
    { label: "Deep Brown", swatch: "#5a3620", deltas: { dark: 2 } },
    { label: "Deep/Ebony", swatch: "#3a2216", deltas: { dark: 2 } },
  ],
};

export const D2: PoolQuestion = {
  id: "D2",
  axis: "depth",
  prompt: "Is your hair a lot darker or lighter than your skin, or about the same?",
  options: [
    { label: "Big difference", deltas: { dark: 2 } },
    { label: "Somewhat different", deltas: { light: 1, dark: 1 } },
    { label: "About the same", deltas: { light: 2 } },
  ],
};

export const D3: PoolQuestion = {
  id: "D3",
  axis: "depth",
  prompt:
    "Look at a recent selfie and squint. Does your hair blend into your skin, or stand out sharply?",
  options: [
    { label: "Stands out sharply", deltas: { dark: 2 } },
    { label: "Blends in", deltas: { light: 2 } },
    { label: "Not sure" },
  ],
};

export const D4: PoolQuestion = {
  id: "D4",
  axis: "depth",
  prompt: "Tap the closest match to your natural hair color.",
  visual: { kind: "hair-swatches" },
  options: [
    { label: "Black", swatch: "#141013", deltas: { dark: 2 } },
    { label: "Dark brown", swatch: "#3a231a", deltas: { dark: 2 } },
    { label: "Medium brown", swatch: "#6b4630", deltas: { light: 1, dark: 1 } },
    { label: "Golden brown", swatch: "#9a6b3a", deltas: { light: 1 } },
    { label: "Light brown / honey", swatch: "#b8895a", deltas: { light: 1 } },
  ],
};

// ---------- CHROMA ----------
export const C1: PoolQuestion = {
  id: "C1",
  axis: "chroma",
  prompt: "Does a bright color like red or royal blue light up your face, or feel like too much?",
  options: [
    { label: "Lights up my face", deltas: { bright: 2 } },
    { label: "Feels like too much", deltas: { muted: 2 } },
    { label: "Depends" },
  ],
};

export const C2: PoolQuestion = {
  id: "C2",
  axis: "chroma",
  prompt: "Which row of colors suits you more?",
  visual: { kind: "row", label: "bold vs muted" },
  options: [
    {
      label: "Bold row (fuchsia, bright orange, electric blue)",
      deltas: { bright: 2 },
    },
    {
      label: "Muted row (sage, dusty pink, beige)",
      deltas: { muted: 2 },
    },
  ],
};

export const C3: PoolQuestion = {
  id: "C3",
  axis: "chroma",
  prompt: "Is there a big difference between your hair color and eye color?",
  options: [
    { label: "Yes, noticeable difference", deltas: { bright: 1 } },
    { label: "Not really, similar shades", deltas: { muted: 1 } },
  ],
};

export const C4: PoolQuestion = {
  id: "C4",
  axis: "chroma",
  prompt: "Do you look good in black and white worn together, or does it feel a bit harsh?",
  visual: { kind: "bw" },
  options: [
    { label: "Looks good on me", deltas: { bright: 2 } },
    { label: "Feels harsh", deltas: { muted: 2 } },
    { label: "Never tried it" },
  ],
};

export const C5: PoolQuestion = {
  id: "C5",
  axis: "chroma",
  prompt: "Which pattern feels more like you?",
  visual: { kind: "pattern" },
  options: [
    { label: "Bold graphic print", deltas: { bright: 1 } },
    { label: "Soft watercolor print", deltas: { muted: 1 } },
  ],
};

export const ALL_QUESTIONS: PoolQuestion[] = [
  T1_F, T1_M, T2, T3, T4, T5, T6, T7,
  D1, D2, D3, D4,
  C1, C2, C3, C4, C5,
];

export const OPENING_SET: string[] = ["T1_F", "T1_M", "T2", "D1", "D2"];

export function poolForGender(gender: Gender): PoolQuestion[] {
  return ALL_QUESTIONS.filter((q) => !q.onlyFor || q.onlyFor === gender);
}

export function byId(id: string): PoolQuestion | undefined {
  return ALL_QUESTIONS.find((q) => q.id === id);
}
