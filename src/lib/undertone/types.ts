export type Trait = "warm" | "cool" | "light" | "dark" | "bright" | "muted";
export type Axis = "temperature" | "depth" | "chroma";

export type Scores = Record<Trait, number>;

export const AXIS_OF: Record<Trait, Axis> = {
  warm: "temperature",
  cool: "temperature",
  light: "depth",
  dark: "depth",
  bright: "chroma",
  muted: "chroma",
};

export const OPPOSITE: Record<Trait, Trait> = {
  warm: "cool",
  cool: "warm",
  light: "dark",
  dark: "light",
  bright: "muted",
  muted: "bright",
};

export type Option = {
  label: string;
  deltas?: Partial<Scores>;
  swatches?: string[]; // hex colors to render as chips
  skip?: boolean;
};

export type Question = {
  id: string;
  prompt: string;
  helper?: string;
  visual?: "jewelry" | "hair" | "bw"; // reference imagery block
  options: Option[];
};

export const EMPTY_SCORES: Scores = {
  warm: 0, cool: 0, light: 0, dark: 0, bright: 0, muted: 0,
};
