import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { forwardRef, useEffect, useRef, useState } from "react";
import { Share2, Download } from "lucide-react";
import { SEASONS, traitExplanation } from "@/lib/undertone/seasons";
import { loadSession, resetSession } from "@/lib/undertone/store";
import type { Trait } from "@/lib/undertone/types";

export const Route = createFileRoute("/report")({
  component: Report,
});

function Report() {
  const navigate = useNavigate();
  const [state, setState] = useState<{
    season: string;
    dominant: Trait;
    secondary: Trait;
  } | null>(null);
  const [shareMsg, setShareMsg] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);
  const cardRef = useRef<HTMLDivElement | null>(null);
  const cachedRef = useRef<{ blob: Blob; file: File } | null>(null);
  const [, setCardReady] = useState(false);

  useEffect(() => {
    const s = loadSession();
    if (!s.season || !s.paid || !s.dominant || !s.secondary) {
      navigate({ to: "/" });
      return;
    }
    setState({ season: s.season, dominant: s.dominant, secondary: s.secondary });
  }, [navigate]);

  const info = state ? SEASONS[state.season] : null;

  // Pre-render share-card PNG once mounted so click handlers can call
  // navigator.share() with a cached file (browsers block share() when it's
  // invoked after a long async gap after the user gesture).
  useEffect(() => {
    if (!info || !cardRef.current) return;
    let cancelled = false;
    const run = async () => {
      try {
        const { default: html2canvas } = await import("html2canvas");
        if (cancelled || !cardRef.current) return;
        const canvas = await html2canvas(cardRef.current, {
          backgroundColor: "#faf5ec",
          scale: 2,
          useCORS: true,
          logging: false,
        });
        const blob: Blob | null = await new Promise((resolve) =>
          canvas.toBlob((b) => resolve(b), "image/png"),
        );
        if (!blob || cancelled) return;
        const file = new File(
          [blob],
          `undertone-${info.name.replace(/\s+/g, "-").toLowerCase()}.png`,
          { type: "image/png" },
        );
        cachedRef.current = { blob, file };
        setCardReady(true);
      } catch (e) {
        console.error("[share-card] pre-render failed", e);
      }
    };
    const t = setTimeout(run, 200);
    return () => {
      cancelled = true;
      clearTimeout(t);
    };
  }, [info]);

  if (!state || !info) return null;

  const handleShareCard = async () => {
    setBusy(true);
    try {
      const cached = cachedRef.current;
      if (!cached) throw new Error("card not ready");
      const { blob, file } = cached;
      const nav = typeof navigator !== "undefined" ? navigator : undefined;
      if (nav?.canShare?.({ files: [file] }) && nav.share) {
        await nav.share({
          files: [file],
          title: "My Undertone season",
          text: `I'm a ${info.name} on Undertone — find your color season!`,
        });
        return;
      }
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = file.name;
      document.body.appendChild(a);
      a.click();
      a.remove();
      URL.revokeObjectURL(url);
      setShareMsg("Image downloaded");
      setTimeout(() => setShareMsg(null), 2200);
    } catch (e) {
      console.error("[share-card] share failed", e);
      setShareMsg("Share failed");
      setTimeout(() => setShareMsg(null), 2200);
    } finally {
      setBusy(false);
    }
  };

  const handleDownload = async () => {
    setBusy(true);
    try {
      const cached = cachedRef.current;
      if (!cached) throw new Error("card not ready");
      const url = URL.createObjectURL(cached.blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = cached.file.name;
      document.body.appendChild(a);
      a.click();
      a.remove();
      URL.revokeObjectURL(url);
    } catch (e) {
      console.error("[share-card] download failed", e);
      setShareMsg("Download failed");
      setTimeout(() => setShareMsg(null), 2200);
    } finally {
      setBusy(false);
    }
  };

  return (
    <main className="min-h-screen bg-background">
      <div className="mx-auto w-full max-w-md px-6 py-8">
        <header className="text-center">
          <p className="text-[11px] tracking-[0.3em] uppercase text-muted-foreground">
            Your full report
          </p>
          <h1 className="mt-2 font-display text-5xl leading-[1.05]">{info.name}</h1>
          <p className="mt-2 font-display text-lg text-primary">{info.subtitle}</p>
          <p className="mx-auto mt-4 max-w-sm text-sm leading-relaxed text-muted-foreground">
            {traitExplanation(state.dominant, state.secondary)}
          </p>
        </header>

        <section className="mt-10">
          <SectionLabel>Your palette</SectionLabel>
          <div className="mt-3 grid grid-cols-5 gap-2">
            {info.palette.map((c) => (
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
          </div>
        </section>

        <section className="mt-8 grid grid-cols-2 gap-3">
          <InfoCard title="Best neutral" body={info.bestNeutral} />
          <InfoCard title="Statement color" body={info.statement} />
          <InfoCard title="Best metal" body={info.metal} />
          <InfoCard title="Styling note" body={info.styling} span />
        </section>

        <section className="mt-6 rounded-2xl border border-destructive/20 bg-destructive/5 p-5">
          <p className="text-[11px] font-medium uppercase tracking-widest text-destructive">
            Colors to avoid
          </p>
          <p className="mt-2 text-sm text-foreground/90">{info.avoid}</p>
        </section>

        <section className="mt-10">
          <SectionLabel>Share card</SectionLabel>
          <p className="mt-1 text-xs text-muted-foreground">
            Share to Instagram Stories, WhatsApp, or save as an image.
          </p>
          <div className="mt-4 flex justify-center">
            <ShareCard ref={cardRef} season={info} />
          </div>

          <div className="mt-5 flex flex-col gap-3">
            <button
              onClick={handleShareCard}
              disabled={busy}
              className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-primary px-5 py-3.5 text-sm font-medium text-primary-foreground transition hover:opacity-95 active:scale-[0.99] disabled:opacity-60"
            >
              <Share2 className="h-4 w-4" aria-hidden />
              {busy ? "Preparing…" : "Share card"}
            </button>
            <button
              onClick={handleDownload}
              disabled={busy}
              className="inline-flex w-full items-center justify-center gap-2 rounded-full border border-border bg-card px-5 py-3 text-sm text-foreground transition hover:border-primary disabled:opacity-60"
            >
              <Download className="h-4 w-4" aria-hidden />
              Download image
            </button>
            {shareMsg && (
              <p className="text-center text-xs text-muted-foreground">{shareMsg}</p>
            )}
          </div>
        </section>

        <div className="mt-10 flex flex-col gap-3">
          <button
            onClick={() => {
              resetSession();
              navigate({ to: "/" });
            }}
            className="rounded-full border border-border bg-card px-5 py-3 text-sm text-muted-foreground transition hover:text-foreground"
          >
            Retake the quiz
          </button>
        </div>

        <p className="mt-10 pb-4 text-center text-[11px] tracking-widest uppercase text-muted-foreground">
          Undertone
        </p>
      </div>
    </main>
  );
}

function SectionLabel({ children }: { children: React.ReactNode }) {
  return (
    <p className="text-[11px] font-medium uppercase tracking-[0.25em] text-muted-foreground">
      {children}
    </p>
  );
}

function InfoCard({
  title,
  body,
  span,
}: {
  title: string;
  body: string;
  span?: boolean;
}) {
  return (
    <div
      className={`rounded-2xl border border-border bg-card p-4 ${span ? "col-span-2" : ""}`}
    >
      <p className="text-[10px] font-medium uppercase tracking-widest text-muted-foreground">
        {title}
      </p>
      <p className="mt-1.5 text-sm leading-relaxed text-foreground">{body}</p>
    </div>
  );
}

const ShareCard = forwardRef<HTMLDivElement, { season: (typeof SEASONS)[string] }>(
  function ShareCard({ season }, ref) {
    return (
      <div
        ref={ref}
        className="relative w-[280px] overflow-hidden rounded-3xl border border-border"
        style={{
          aspectRatio: "9 / 16",
          background:
            "linear-gradient(160deg, oklch(0.98 0.01 82), oklch(0.94 0.03 60))",
        }}
      >
        <div className="flex h-full flex-col p-6">
          <p className="text-[10px] tracking-[0.3em] uppercase text-muted-foreground">
            Undertone
          </p>
          <div className="mt-2">
            <p className="font-display text-[34px] leading-[1.05]">{season.name}</p>
            <p className="mt-1 font-display text-sm text-primary">{season.subtitle}</p>
          </div>

          <div className="mt-5 grid grid-cols-5 gap-1.5">
            {season.palette.map((c) => (
              <div
                key={c.hex}
                className="aspect-[2/3] rounded-md"
                style={{
                  backgroundColor: c.hex,
                  boxShadow: "inset 0 0 0 1px rgba(0,0,0,0.06)",
                }}
              />
            ))}
          </div>

          <div className="mt-auto space-y-2 text-[11px] leading-snug text-foreground/80">
            <p>
              <span className="text-muted-foreground">Statement · </span>
              {season.statement}
            </p>
            <p>
              <span className="text-muted-foreground">Metal · </span>
              {season.metal}
            </p>
          </div>

          <p className="mt-4 text-[9px] tracking-[0.3em] uppercase text-muted-foreground">
            undertone · color analysis
          </p>
        </div>
      </div>
    );
  },
);

