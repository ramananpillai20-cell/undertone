import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { Lock, Share2 } from "lucide-react";
import { SEASONS } from "@/lib/undertone/seasons";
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
  const info = SEASONS[season];
  const vibe = SEASON_VIBES[season] ?? "Your Palette";
  const teaserSwatches = info.palette.slice(0, 4);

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
        <h1 className="mt-2 text-center font-display text-5xl leading-[1.05]">
          {vibe}
        </h1>
        <p className="mt-4 text-center text-base text-muted-foreground">
          {info.teaser}
        </p>

        <div className="relative mt-10">
          <div
            className="grid grid-cols-4 gap-3"
            style={{ filter: "blur(10px) saturate(0.4)" }}
            aria-hidden
          >
            {teaserSwatches.map((s) => (
              <div
                key={s.hex}
                className="swatch-block aspect-[3/4]"
                style={{ backgroundColor: s.hex }}
              />
            ))}
          </div>
          <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
            <div className="flex items-center gap-2 rounded-full bg-background/85 px-4 py-2 shadow-sm ring-1 ring-border backdrop-blur-sm">
              <Lock className="h-4 w-4 text-primary" aria-hidden />
              <span className="text-xs font-medium tracking-wide text-foreground">
                Locked
              </span>
            </div>
          </div>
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

        <button
          onClick={handleShare}
          className="mt-4 inline-flex w-full items-center justify-center gap-2 rounded-full border border-border bg-card px-5 py-3 text-sm text-foreground transition hover:border-primary"
        >
          <Share2 className="h-4 w-4" aria-hidden />
          Share with a friend
        </button>
        {shareMsg && (
          <p className="mt-2 text-center text-xs text-muted-foreground">{shareMsg}</p>
        )}

        <p className="mt-auto pt-10 text-center text-[11px] tracking-widest uppercase text-muted-foreground">
          Undertone
        </p>
      </div>
    </main>
  );
}
