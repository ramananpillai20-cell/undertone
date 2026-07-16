import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { useEffect, useMemo, useState } from "react";
import { MEN_QUESTIONS, WOMEN_QUESTIONS } from "@/lib/undertone/questions";
import { computeDominantSecondary, seasonFor, tallyScores } from "@/lib/undertone/scoring";
import { loadSession, updateSession } from "@/lib/undertone/store";
import type { Option, Question } from "@/lib/undertone/types";

export const Route = createFileRoute("/quiz")({
  component: Quiz,
});

function Quiz() {
  const navigate = useNavigate();
  const [gender, setGender] = useState<"female" | "male" | null>(null);
  const [answers, setAnswers] = useState<Record<string, number>>({});
  const [i, setI] = useState(0);

  useEffect(() => {
    const s = loadSession();
    if (!s.gender) {
      navigate({ to: "/" });
      return;
    }
    setGender(s.gender);
    setAnswers(s.answers ?? {});
  }, [navigate]);

  const questions = useMemo<Question[]>(
    () => (gender === "male" ? MEN_QUESTIONS : WOMEN_QUESTIONS),
    [gender],
  );

  if (!gender) return null;
  const q = questions[i];
  const total = questions.length;
  const progress = ((i) / total) * 100;

  const choose = (optIdx: number) => {
    const nextAnswers = { ...answers, [q.id]: optIdx };
    setAnswers(nextAnswers);
    updateSession({ answers: nextAnswers });
    if (i < total - 1) {
      setTimeout(() => setI(i + 1), 150);
    } else {
      const scores = tallyScores(questions, nextAnswers);
      const { dominant, secondary } = computeDominantSecondary(scores);
      const season = seasonFor(dominant, secondary);
      updateSession({ scores, dominant, secondary, season });
      navigate({ to: "/result" });
    }
  };

  const back = () => {
    if (i === 0) navigate({ to: "/" });
    else setI(i - 1);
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
            {i + 1} / {total}
          </div>
        </div>

        <div className="mt-3 h-1 w-full overflow-hidden rounded-full bg-muted">
          <div
            className="h-full bg-primary transition-all duration-300"
            style={{ width: `${Math.max(4, progress)}%` }}
          />
        </div>

        <div key={q.id} className="mt-10 animate-in fade-in slide-in-from-bottom-2 duration-300">
          <h2 className="font-display text-2xl leading-snug sm:text-[26px]">
            {q.prompt}
          </h2>

          {q.visual && <ReferenceVisual kind={q.visual} />}

          <div className="mt-6 space-y-3">
            {q.options.map((opt, idx) => (
              <OptionButton key={idx} option={opt} onClick={() => choose(idx)} />
            ))}
          </div>
        </div>

        <p className="mt-auto pt-10 text-center text-[11px] tracking-widest uppercase text-muted-foreground">
          Undertone
        </p>
      </div>
    </main>
  );
}

function OptionButton({ option, onClick }: { option: Option; onClick: () => void }) {
  return (
    <button
      onClick={onClick}
      className="group w-full rounded-2xl border border-border bg-card px-5 py-4 text-left transition hover:border-primary hover:shadow-sm active:scale-[0.995]"
    >
      <div className="flex items-start gap-4">
        {option.swatches && (
          <div className="flex shrink-0 -space-x-2 pt-0.5">
            {option.swatches.map((hex, i) => (
              <span
                key={i}
                className="h-8 w-8 rounded-full ring-2 ring-card"
                style={{ backgroundColor: hex }}
              />
            ))}
          </div>
        )}
        <span className="text-[15px] leading-snug text-foreground">
          {option.label}
        </span>
      </div>
    </button>
  );
}

function ReferenceVisual({ kind }: { kind: "jewelry" | "hair" | "bw" }) {
  if (kind === "hair") {
    const shades = ["#1a120b", "#3b2416", "#5a3a22", "#8a5a2b", "#b9834a"];
    return (
      <div className="mt-5 rounded-2xl border border-border bg-card p-4">
        <p className="mb-2 text-xs uppercase tracking-wider text-muted-foreground">
          For reference
        </p>
        <div className="flex overflow-hidden rounded-lg">
          {shades.map((c) => (
            <div key={c} className="h-10 flex-1" style={{ backgroundColor: c }} />
          ))}
        </div>
        <p className="mt-2 text-[11px] text-muted-foreground">
          Black → dark brown → medium → golden → light brown
        </p>
      </div>
    );
  }
  if (kind === "bw") {
    return (
      <div className="mt-5 flex overflow-hidden rounded-2xl border border-border">
        <div className="h-16 flex-1 bg-black" />
        <div className="h-16 flex-1 bg-white" />
      </div>
    );
  }
  // jewelry
  return (
    <div className="mt-5 grid grid-cols-2 gap-3">
      <div className="rounded-2xl border border-border bg-card p-4 text-center">
        <div
          className="mx-auto h-16 w-16 rounded-full"
          style={{
            background:
              "radial-gradient(circle at 30% 30%, #ffe27a, #d4a017 60%, #8a6a1e)",
          }}
        />
        <p className="mt-2 text-xs font-medium">Gold</p>
      </div>
      <div className="rounded-2xl border border-border bg-card p-4 text-center">
        <div
          className="mx-auto h-16 w-16 rounded-full"
          style={{
            background:
              "radial-gradient(circle at 30% 30%, #f4f6f8, #c0c6cc 60%, #6f7580)",
          }}
        />
        <p className="mt-2 text-xs font-medium">Silver</p>
      </div>
    </div>
  );
}
