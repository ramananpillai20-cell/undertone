import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { Lock, Share2 } from "lucide-react";
import { TEASERS } from "@/lib/undertone/teasers";
import { PRICE_INR } from "@/lib/undertone/pricing";
import { SEASON_VIBES } from "@/lib/undertone/vibes";
import { loadSession } from "@/lib/undertone/store";

export const Route = createFileRoute("/result")({
  component: Result,
});

function Result() {
  const navigate = useNavigate();
  const [season, setSeason] = useState<string | null>(null);
  const [shareMsg, setShareMsg] = useState<string | null>(null);

  useEffect(() => {
    const s = loadSession();
    if (!s.season) {
      navigate({ to: "/" });
      return;
    }
    setSeason(s.season);
  }, [navigate]);

  if (!season) return null;
  const info = TEASERS[season];
  const vibe = SEASON_VIBES[season] ?? "Your Palette";

  const handleShare = async () => {
    const url = typeof window !== "undefined" ? window.location.origin : "";
    const shareData = {
      title: "Undertone",
      text: "I'm finding my color season on Undertone — find yours!",
      url,
    };
    try {
      if (typeof navigator !== "undefined" && navigator.share) {
        await navigator.share(shareData);
        return;
      }
    } catch {
      // user cancelled or failed — fall through to copy
    }
    try {
      await navigator.clipboard.writeText(url);
      setShareMsg("Link copied");
      setTimeout(() => setShareMsg(null), 2000);
    } catch {
      setShareMsg("Copy failed");
      setTimeout(() => setShareMsg(null), 2000);
    }
  };

  return (
    <main className="min-h-screen bg-background">
      <div className="mx-auto flex min-h-screen w-full max-w-md flex-col px-6 py-8">
        <p className="text-center text-[11px] tracking-[0.3em] uppercase text-muted-foreground">
          Your vibe
        </p>
        <h1 className="mt-2 text-center font-display text-5xl leading-[1.05]">{vibe}</h1>
        <p className="mt-4 text-center text-base text-muted-foreground">{info.teaser}</p>

        <div className="mt-10">
          <p className="text-center text-[11px] font-medium uppercase tracking-[0.25em] text-muted-foreground">
            Two of your five colors
          </p>
          <div className="mt-4 grid grid-cols-5 gap-2">
            {info.freeColors.map((c) => (
              <div key={c.hex} className="flex flex-col items-center">
                <div
                  className="swatch-block aspect-[3/5] w-full"
                  style={{ backgroundColor: c.hex }}
                />
                <p className="mt-2 text-center text-[10px] leading-tight text-muted-foreground">
                  {c.name}
                </p>
              </div>
            ))}
            {[0, 1, 2].map((i) => (
              <div key={i} className="flex flex-col items-center">
                <div className="flex aspect-[3/5] w-full items-center justify-center rounded-xl border border-dashed border-border bg-muted">
                  <Lock className="h-4 w-4 text-muted-foreground" aria-hidden />
                </div>
                <p className="mt-2 text-center text-[10px] leading-tight text-muted-foreground">
                  Locked
                </p>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-12 rounded-3xl border border-border bg-card p-6 text-center">
          <p className="font-display text-xl leading-snug">
            See your full palette, what to wear, what to avoid, and why.
          </p>
          <p className="mt-2 text-sm text-muted-foreground">
            Unlock your complete Undertone report.
          </p>
          <p className="mt-5 font-display text-4xl text-primary">₹{PRICE_INR}</p>
          <p className="mt-1 text-xs text-muted-foreground">One payment. No subscription.</p>
          <button
            onClick={() => navigate({ to: "/unlock" })}
            className="mt-5 inline-flex w-full items-center justify-center rounded-full bg-primary px-5 py-3.5 text-sm font-medium text-primary-foreground transition hover:opacity-95 active:scale-[0.99]"
          >
            Unlock full report
          </button>
        </div>

        <button
          onClick={handleShare}
          className="mt-4 inline-flex w-full items-center justify-center gap-2 rounded-full border border-border bg-card px-5 py-3 text-sm text-foreground transition hover:border-primary"
        >
          <Share2 className="h-4 w-4" aria-hidden />
          Share with a friend
        </button>
        {shareMsg && <p className="mt-2 text-center text-xs text-muted-foreground">{shareMsg}</p>}

        <p className="mt-auto pt-10 text-center text-[11px] tracking-widest uppercase text-muted-foreground">
          Undertone
        </p>
      </div>
    </main>
  );
}
