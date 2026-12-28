import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { fetchReport, loadOrder, pay } from "@/lib/undertone/checkout";
import { PRICE_INR } from "@/lib/undertone/pricing";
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
    if (!s.season) {
      navigate({ to: "/" });
      return;
    }
    if (s.email) setEmail(s.email);
    // Already paid for this result (closed tab, lost redirect)? Go straight there.
    const order = loadOrder();
    if (order?.season === s.season) {
      fetchReport(order).then((r) => {
        if (r.status === "ok") navigate({ to: "/report", search: { order: order.orderId } });
      });
    }
  }, [navigate]);

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErr(null);
    const address = email.trim();
    if (!/^\S+@\S+\.\S+$/.test(address)) {
      setErr("Please enter a valid email");
      return;
    }
    const s = updateSession({ email: address });
    if (!s.season || !s.dominant || !s.secondary) {
      navigate({ to: "/" });
      return;
    }
    setLoading(true);
    try {
      const order = await pay({
        email: address,
        season: s.season,
        dominant: s.dominant,
        secondary: s.secondary,
      });
      if (order) {
        navigate({ to: "/report", search: { order: order.orderId } });
        return;
      }
    } catch (error) {
      console.error("[checkout]", error);
      setErr("We couldn't open the payment page. You haven't been charged. Please try again.");
    }
    setLoading(false);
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
            Your report opens as soon as you pay. We use your email to find your order if you ever
            need help.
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

          <button
            disabled={loading}
            type="submit"
            className="inline-flex w-full items-center justify-center rounded-full bg-primary px-5 py-3.5 text-sm font-medium text-primary-foreground transition hover:opacity-95 active:scale-[0.99] disabled:opacity-60"
          >
            {loading ? "Opening payment…" : `Pay ₹${PRICE_INR} and see my report`}
          </button>
          <p className="text-center text-xs text-muted-foreground">
            UPI, cards and netbanking, secured by Razorpay.
          </p>
        </form>

        <p className="mt-auto pt-10 text-center text-[11px] tracking-widest uppercase text-muted-foreground">
          Undertone
        </p>
      </div>
    </main>
  );
}
