import type { Scores, Trait } from "./types";

export type Gender = "female" | "male";

export type SessionState = {
  gender: Gender | null;
  answers: Record<string, number>;
  scores: Scores | null;
  dominant: Trait | null;
  secondary: Trait | null;
  season: string | null;
  email: string | null;
  paid: boolean;
};

const KEY = "undertone.session.v1";

const EMPTY: SessionState = {
  gender: null,
  answers: {},
  scores: null,
  dominant: null,
  secondary: null,
  season: null,
  email: null,
  paid: false,
};

export function loadSession(): SessionState {
  if (typeof window === "undefined") return { ...EMPTY };
  try {
    const raw = window.sessionStorage.getItem(KEY);
    if (!raw) return { ...EMPTY };
    return { ...EMPTY, ...JSON.parse(raw) };
  } catch {
    return { ...EMPTY };
  }
}

export function saveSession(next: SessionState) {
  if (typeof window === "undefined") return;
  window.sessionStorage.setItem(KEY, JSON.stringify(next));
}

export function updateSession(patch: Partial<SessionState>): SessionState {
  const next = { ...loadSession(), ...patch };
  saveSession(next);
  return next;
}

export function resetSession() {
  if (typeof window === "undefined") return;
  window.sessionStorage.removeItem(KEY);
}
