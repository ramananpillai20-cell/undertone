import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { SEASONS } from "@/lib/undertone/seasons";
import { loadSession } from "@/lib/undertone/store";

export const Route = createFileRoute("/result")({
  component: Result,
});

function Result() {
  const navigate = useNavigate();
  const [season, setSeason] = useState<string | null>(null);

  useEffect(() => {
    const s = loadSession();
    if (!s.season) {
      navigate({ to: "/" });
      return;
    }
    setSeason(s.season);
  }, [navigate]);

  if (!season) return null;
  const info = SEASONS[season];
  const teaserSwatches = info.palette.slice(0, 4);

  return (
    <main className="min-h-screen bg-background">
      <div className="mx-auto flex min-h-screen w-full max-w-md flex-col px-6 py-8">
        <p className="text-center text-[11px] tracking-[0.3em] uppercase text-muted-foreground">
          Your season
        </p>
        <h1 className="mt-2 text-center font-display text-5xl leading-[1.05]">
          {info.name}
        </h1>
        <p className="mt-4 text-center text-base text-muted-foreground">
          {info.teaser}
        </p>

        <div className="mt-10 grid grid-cols-4 gap-3">
          {teaserSwatches.map((s) => (
            <div
              key={s.hex}
              className="swatch-block aspect-[3/4]"
              style={{ backgroundColor: s.hex }}
              aria-label={s.name}
            />
          ))}
        </div>

        <div className="mt-12 rounded-3xl border border-border bg-card p-6 text-center">
          <p className="font-display text-xl leading-snug">
            See your full palette, what to wear, what to avoid, and why.
          </p>
          <p className="mt-2 text-sm text-muted-foreground">
            Unlock your complete Undertone report.
          </p>
          <div className="mt-5 flex items-baseline justify-center gap-2">
            <span className="font-display text-4xl text-primary">₹199</span>
            <span className="text-lg text-muted-foreground line-through">₹599</span>
          </div>
          <p className="mt-1 text-xs text-muted-foreground">
            You save ₹400 (66% off)
          </p>
          <button
            onClick={() => navigate({ to: "/unlock" })}
            className="mt-5 inline-flex w-full items-center justify-center rounded-full bg-primary px-5 py-3.5 text-sm font-medium text-primary-foreground transition hover:opacity-95 active:scale-[0.99]"
          >
            Unlock full report
          </button>
        </div>

        <p className="mt-auto pt-10 text-center text-[11px] tracking-widest uppercase text-muted-foreground">
          Undertone
        </p>
      </div>
    </main>
  );
}
