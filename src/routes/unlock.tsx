import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { loadSession, updateSession } from "@/lib/undertone/store";

export const Route = createFileRoute("/unlock")({
  component: Unlock,
});

function Unlock() {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [err, setErr] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const s = loadSession();
    if (!s.season) navigate({ to: "/" });
    if (s.email) setEmail(s.email);
  }, [navigate]);

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    setErr(null);
    if (!/^\S+@\S+\.\S+$/.test(email)) {
      setErr("Please enter a valid email");
      return;
    }
    setLoading(true);
    // TODO: Razorpay checkout + server-side verify + Resend email.
    // For now, mark paid locally to unlock the report.
    updateSession({ email, paid: true });
    setTimeout(() => navigate({ to: "/report" }), 400);
  };

  return (
    <main className="min-h-screen bg-background">
      <div className="mx-auto flex min-h-screen w-full max-w-md flex-col px-6 py-8">
        <button
          onClick={() => navigate({ to: "/result" })}
          className="self-start rounded-full border border-border bg-card px-3 py-1.5 text-xs text-muted-foreground transition hover:text-foreground"
        >
          ← Back
        </button>

        <div className="mt-14">
          <h1 className="font-display text-3xl leading-tight">Unlock your full report</h1>
          <p className="mt-2 text-sm text-muted-foreground">
            We'll email you a copy so you always have it on hand.
          </p>
        </div>

        <form onSubmit={submit} className="mt-10 space-y-4">
          <div>
            <label htmlFor="email" className="mb-2 block text-sm font-medium">
              Email
            </label>
            <input
              id="email"
              type="email"
              inputMode="email"
              autoComplete="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="you@example.com"
              className="w-full rounded-xl border border-input bg-card px-4 py-3 text-[15px] outline-none focus:border-primary focus:ring-2 focus:ring-primary/20"
            />
            {err && <p className="mt-2 text-xs text-destructive">{err}</p>}
          </div>

          <div className="rounded-2xl border border-dashed border-border bg-card/50 p-4 text-xs text-muted-foreground">
            Payment isn't wired up yet — you'll get straight to the full report once you continue. Razorpay (UPI + cards) will slot in here.
          </div>

          <button
            disabled={loading}
            type="submit"
            className="inline-flex w-full items-center justify-center rounded-full bg-primary px-5 py-3.5 text-sm font-medium text-primary-foreground transition hover:opacity-95 active:scale-[0.99] disabled:opacity-60"
          >
            {loading ? "Unlocking…" : "Continue to my report"}
          </button>
        </form>

        <p className="mt-auto pt-10 text-center text-[11px] tracking-widest uppercase text-muted-foreground">
          Undertone
        </p>
      </div>
    </main>
  );
}
