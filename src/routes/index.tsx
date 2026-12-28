import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { PolicyLinks } from "@/components/policy-page";
import { resetSession, updateSession } from "@/lib/undertone/store";

export const Route = createFileRoute("/")({
  component: Hook,
});

function Hook() {
  const navigate = useNavigate();

  const pick = (gender: "female" | "male") => {
    resetSession();
    updateSession({ gender });
    navigate({ to: "/quiz" });
  };

  return (
    <main className="relative min-h-screen overflow-hidden bg-background">
      {/* soft color arcs */}
      <div
        aria-hidden
        className="pointer-events-none absolute -top-32 -right-24 h-[420px] w-[420px] rounded-full opacity-70 blur-3xl"
        style={{
          background: "radial-gradient(closest-side, oklch(0.85 0.12 55 / 0.55), transparent)",
        }}
      />
      <div
        aria-hidden
        className="pointer-events-none absolute -bottom-40 -left-20 h-[420px] w-[420px] rounded-full opacity-60 blur-3xl"
        style={{
          background: "radial-gradient(closest-side, oklch(0.75 0.09 25 / 0.55), transparent)",
        }}
      />

      <div className="relative mx-auto flex min-h-screen w-full max-w-md flex-col px-6 py-10">
        <header className="flex items-center gap-2 text-sm font-medium tracking-[0.2em] uppercase text-muted-foreground">
          <span className="inline-block h-2 w-2 rounded-full bg-primary" />
          Undertone
        </header>

        <div className="mt-16">
          <h1 className="font-display text-5xl leading-[1.05] tracking-tight sm:text-6xl">
            Find the colors made&nbsp;for&nbsp;you.
          </h1>
          <p className="mt-5 max-w-sm text-base text-muted-foreground">
            Color analysis built for Indian skin. A few quick questions, one honest result: your
            season, your palette, and exactly what to wear.
          </p>
        </div>

        <div className="mt-14">
          <p className="text-sm font-medium text-foreground/80">Answering for yourself?</p>
          <div className="mt-3 grid grid-cols-2 gap-3">
            <button
              onClick={() => pick("female")}
              className="rounded-2xl border border-border bg-card px-5 py-5 text-left transition hover:border-primary hover:shadow-sm active:scale-[0.99]"
            >
              <span className="font-display text-2xl">Woman</span>
              <span className="mt-1 block text-xs text-muted-foreground">8 to 15 questions</span>
            </button>
            <button
              onClick={() => pick("male")}
              className="rounded-2xl border border-border bg-card px-5 py-5 text-left transition hover:border-primary hover:shadow-sm active:scale-[0.99]"
            >
              <span className="font-display text-2xl">Man</span>
              <span className="mt-1 block text-xs text-muted-foreground">8 to 16 questions</span>
            </button>
          </div>
        </div>

        <div className="mt-auto pt-16">
          <p className="text-xs text-muted-foreground">Takes about 3 minutes. No account needed.</p>
          <PolicyLinks />
        </div>
      </div>
    </main>
  );
}
