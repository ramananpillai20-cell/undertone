import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { useEffect, useMemo, useState } from "react";
import {
  applyAnswer,
  currentMargins,
  estimatedTotal,
  initEngine,
  nextQuestion,
  type EngineState,
} from "@/lib/undertone/engine";
import type { PoolOption, PoolQuestion, PoolVisual } from "@/lib/undertone/pool";
import { computeDominantSecondary, seasonFor } from "@/lib/undertone/scoring";
import { loadSession, updateSession } from "@/lib/undertone/store";
import { supabase } from "@/integrations/supabase/client";

export const Route = createFileRoute("/quiz")({
  component: Quiz,
});

function Quiz() {
  const navigate = useNavigate();
  const [state, setState] = useState<EngineState | null>(null);

  useEffect(() => {
    const s = loadSession();
    if (!s.gender) {
      navigate({ to: "/" });
      return;
    }
    setState(initEngine(s.gender));
  }, [navigate]);

  const q = useMemo(() => (state ? nextQuestion(state) : null), [state]);

  useEffect(() => {
    if (!state || q) return;
    // Complete — compute season and go to result
    const scores = state.scores;
    const { dominant, secondary } = computeDominantSecondary(scores);
    const season = seasonFor(dominant, secondary);
    updateSession({
      answers: state.answers,
      scores,
      dominant,
      secondary,
      season,
    });
    // Log completion for analytics (fire-and-forget)
    supabase
      .from("quiz_sessions")
      .insert({
        gender: state.gender,
        completed: true,
        season,
        dominant,
        secondary,
        user_agent: typeof navigator !== "undefined" ? navigator.userAgent : null,
        referrer: typeof document !== "undefined" ? document.referrer || null : null,
      })
      .then(({ error }) => {
        if (error) console.warn("quiz_sessions insert failed", error.message);
      });
    navigate({ to: "/result" });
  }, [state, q, navigate]);

  if (!state || !q) return null;

  const asked = state.askedIds.length;
  const est = estimatedTotal(state);
  const progressPct = Math.min(100, ((asked + 0.5) / est) * 100);

  const choose = (optIdx: number) => {
    const next = applyAnswer(state, q.id, optIdx);
    setTimeout(() => setState(next), 120);
  };

  const back = () => {
    if (asked === 0) {
      navigate({ to: "/" });
      return;
    }
    // Rebuild state up to askedIds.length - 1
    const gender = state.gender;
    const trimmedIds = state.askedIds.slice(0, -1);
    let s = initEngine(gender);
    for (const id of trimmedIds) {
      s = applyAnswer(s, id, state.answers[id]);
    }
    setState(s);
  };

  return (
    <main className="min-h-screen bg-background">
      <div className="mx-auto flex min-h-screen w-full max-w-md flex-col px-6 py-6">
        <div className="flex items-center gap-3">
          <button
            onClick={back}
            className="rounded-full border border-border bg-card px-3 py-1.5 text-xs text-muted-foreground transition hover:text-foreground"
          >
            ← Back
          </button>
          <div className="ml-auto text-xs tabular-nums text-muted-foreground">
            Question {asked + 1}
          </div>
        </div>

        <div className="mt-3 h-1 w-full overflow-hidden rounded-full bg-muted">
          <div
            className="h-full bg-primary transition-all duration-500"
            style={{ width: `${Math.max(6, progressPct)}%` }}
          />
        </div>

        <div
          key={q.id}
          className="mt-10 animate-in fade-in slide-in-from-bottom-2 duration-300"
        >
          <h2 className="font-display text-2xl leading-snug sm:text-[26px]">
            {q.prompt}
          </h2>

          {q.visual && <ReferenceVisual visual={q.visual} />}

          <div className="mt-6 space-y-3">
            {q.options.map((opt, idx) => (
              <OptionButton
                key={`${q.id}-${idx}`}
                question={q}
                option={opt}
                onClick={() => choose(idx)}
              />
            ))}
          </div>
        </div>

        <DevMargins state={state} />

        <p className="mt-auto pt-10 text-center text-[11px] tracking-widest uppercase text-muted-foreground">
          Undertone
        </p>
      </div>
    </main>
  );
}

function OptionButton({
  question,
  option,
  onClick,
}: {
  question: PoolQuestion;
  option: PoolOption;
  onClick: () => void;
}) {
  const showSwatch = !!option.swatch;
  const kind = question.visual?.kind;
  const isRound =
    kind === "skin-tones" ||
    kind === "hair-swatches" ||
    kind === "eye-swatches";

  return (
    <button
      onClick={onClick}
      className="group w-full rounded-2xl border border-border bg-card px-5 py-4 text-left transition hover:border-primary hover:shadow-sm active:scale-[0.995]"
    >
      <div className="flex items-center gap-4">
        {showSwatch && (
          <span
            className={
              isRound
                ? "h-10 w-10 shrink-0 rounded-full ring-2 ring-card shadow-sm"
                : "h-10 w-10 shrink-0 rounded-md ring-2 ring-card shadow-sm"
            }
            style={{ backgroundColor: option.swatch }}
            aria-hidden
          />
        )}
        <span className="text-[15px] leading-snug text-foreground">
          {option.label}
        </span>
      </div>
    </button>
  );
}

function ReferenceVisual({ visual }: { visual: PoolVisual }) {
  if (visual.kind === "bw") {
    return (
      <div className="mt-5 flex overflow-hidden rounded-2xl border border-border">
        <div className="h-16 flex-1 bg-black" />
        <div className="h-16 flex-1 bg-white" />
      </div>
    );
  }
  if (visual.kind === "row") {
    // Two color rows to compare bold vs muted
    const bold = ["#d81b60", "#f57c00", "#1e88e5", "#43a047"];
    const muted = ["#a8b5a0", "#d4a5a5", "#c9b79c", "#8fa3a8"];
    return (
      <div className="mt-5 space-y-3">
        <div className="flex overflow-hidden rounded-xl">
          {bold.map((c) => (
            <div key={c} className="h-10 flex-1" style={{ backgroundColor: c }} />
          ))}
        </div>
        <div className="flex overflow-hidden rounded-xl">
          {muted.map((c) => (
            <div key={c} className="h-10 flex-1" style={{ backgroundColor: c }} />
          ))}
        </div>
      </div>
    );
  }
  if (visual.kind === "pattern") {
    return (
      <div className="mt-5 grid grid-cols-2 gap-3">
        <div
          className="h-24 rounded-2xl border border-border"
          style={{
            background:
              "repeating-linear-gradient(45deg, #1a1a1a 0 12px, #f4c430 12px 24px)",
          }}
          aria-label="Bold graphic"
        />
        <div
          className="h-24 rounded-2xl border border-border"
          style={{
            background:
              "radial-gradient(circle at 30% 30%, #e6c9b8, transparent 55%), radial-gradient(circle at 70% 60%, #b8c9d6, transparent 60%), radial-gradient(circle at 50% 80%, #d4b8c9, transparent 55%), #f0e6dc",
          }}
          aria-label="Soft watercolor"
        />
      </div>
    );
  }
  // skin-tones / hair-swatches / eye-swatches:
  // per-option swatches render inside the buttons themselves, no header block needed.
  return null;
}

function DevMargins({ state }: { state: EngineState }) {
  if (typeof window === "undefined") return null;
  const search =
    typeof window !== "undefined" ? window.location.search : "";
  if (!search.includes("debug=1")) return null;
  const m = currentMargins(state);
  return (
    <div className="mt-6 rounded-lg border border-dashed border-border bg-muted/30 p-3 text-[11px] font-mono text-muted-foreground">
      <div>asked: {state.askedIds.join(", ") || "—"}</div>
      <div>
        margins → T:{m.temperature} D:{m.depth} C:{m.chroma}
      </div>
      <div>
        scores → w:{state.scores.warm} c:{state.scores.cool} l:{state.scores.light} d:{state.scores.dark} b:{state.scores.bright} m:{state.scores.muted}
      </div>
    </div>
  );
}
