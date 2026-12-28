import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { forwardRef, useCallback, useEffect, useRef, useState } from "react";
import { Share2, Download } from "lucide-react";
import { fetchReport, loadOrder, type ReportResult } from "@/lib/undertone/checkout";
import type { SeasonReport } from "@/lib/undertone/seasons.server";
import { resetSession } from "@/lib/undertone/store";

export const Route = createFileRoute("/report")({
  validateSearch: (search: Record<string, unknown>): { order?: string } =>
    typeof search.order === "string" ? { order: search.order } : {},
  component: Report,
});

function Report() {
  const navigate = useNavigate();
  const { order: orderId } = Route.useSearch();
  const [result, setResult] = useState<ReportResult | null>(null);
  const [shareMsg, setShareMsg] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);
  const cardRef = useRef<HTMLDivElement | null>(null);
  const cachedRef = useRef<{ blob: Blob; file: File } | null>(null);
  const [, setCardReady] = useState(false);

  const load = useCallback(async () => {
    const saved = loadOrder();
    const order = orderId && saved?.orderId !== orderId ? { orderId } : saved;
    if (!order) {
      navigate({ to: "/" });
      return;
    }
    setResult(null);
    setResult(await fetchReport(order));
  }, [navigate, orderId]);

  useEffect(() => {
    void load();
  }, [load]);

  const report = result?.status === "ok" ? result.report : null;
  const info = report?.season ?? null;

  // Pre-render share-card PNG once mounted so click handlers can call
  // navigator.share() with a cached file (browsers block share() when it's
  // invoked after a long async gap after the user gesture).
  useEffect(() => {
    if (!info || !cardRef.current) return;
    let cancelled = false;
    const run = async () => {
      const html = document.documentElement;
      const body = document.body;
      const prevHtmlBg = html.style.backgroundColor;
      const prevBodyBg = body.style.backgroundColor;
      try {
        const { default: html2canvas } = await import("html2canvas");
        if (cancelled || !cardRef.current) return;
        // html2canvas reads html/body background-color, which resolves to an
        // oklch() token in this app and makes its color parser throw.
        html.style.backgroundColor = "#faf5ec";
        body.style.backgroundColor = "#faf5ec";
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
      } finally {
        html.style.backgroundColor = prevHtmlBg;
        body.style.backgroundColor = prevBodyBg;
      }
    };

    const t = setTimeout(run, 200);
    return () => {
      cancelled = true;
      clearTimeout(t);
    };
  }, [info]);

  if (!report || !info) {
    return (
      <main className="flex min-h-screen items-center justify-center bg-background px-6 text-center">
        <div className="max-w-sm">
          <h1 className="font-display text-3xl leading-tight">
            {!result
              ? "Opening your report…"
              : result.status === "not_paid"
                ? "We can't see a payment for this report yet"
                : "Your report didn't load"}
          </h1>
          {result && (
            <>
              <p className="mt-3 text-sm text-muted-foreground">
                If you've paid, don't pay again. UPI can take a minute to confirm, so check again
                shortly.
              </p>
              <button
                onClick={() => void load()}
                className="mt-6 inline-flex w-full items-center justify-center rounded-full bg-primary px-5 py-3.5 text-sm font-medium text-primary-foreground"
              >
                Check again
              </button>
              <a
                href="/contact"
                className="mt-4 inline-block text-xs text-muted-foreground underline"
              >
                Get help
              </a>
            </>
          )}
        </div>
      </main>
    );
  }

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
            {report.explanation}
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
            {/* Scoped overrides so html2canvas never sees an oklch() value
                inherited from the global `* { border-color: var(--border) }`
                rule or any Tailwind color utility. */}
            <style>{`
              .share-card, .share-card * {
                border-color: #d9cfc0 !important;
                text-decoration-color: #3a2e22 !important;
              }
            `}</style>
            <div className="share-card">
              <ShareCard ref={cardRef} season={info} />
            </div>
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
            {shareMsg && <p className="text-center text-xs text-muted-foreground">{shareMsg}</p>}
          </div>
        </section>

        <p className="mt-10 text-center text-xs text-muted-foreground">
          Bookmark this page to come back to your report anytime.
        </p>
        <div className="mt-4 flex flex-col gap-3">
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

function InfoCard({ title, body, span }: { title: string; body: string; span?: boolean }) {
  return (
    <div className={`rounded-2xl border border-border bg-card p-4 ${span ? "col-span-2" : ""}`}>
      <p className="text-[10px] font-medium uppercase tracking-widest text-muted-foreground">
        {title}
      </p>
      <p className="mt-1.5 text-sm leading-relaxed text-foreground">{body}</p>
    </div>
  );
}

// ShareCard uses only hex/rgb colors (no oklch, no Tailwind color tokens)
// because html2canvas cannot parse oklch() and throws
// "Attempting to parse an unsupported color function 'oklch'".
const INK = "#3a2e22";
const CREAM = "#faf5ec";
const CLAY = "#b96a3d";
const MUTED = "#8a7a68";
const BORDER = "#d9cfc0";

const ShareCard = forwardRef<HTMLDivElement, { season: SeasonReport }>(function ShareCard(
  { season },
  ref,
) {
  return (
    <div
      ref={ref}
      style={{
        width: 280,
        aspectRatio: "9 / 16",
        borderRadius: 24,
        overflow: "hidden",
        border: `1px solid ${BORDER}`,
        background: `linear-gradient(160deg, ${CREAM}, #f0e4d1)`,
        color: INK,
        fontFamily: "Inter, ui-sans-serif, system-ui, sans-serif",
      }}
    >
      <div style={{ display: "flex", flexDirection: "column", height: "100%", padding: 24 }}>
        <p
          style={{
            fontSize: 10,
            letterSpacing: "0.3em",
            textTransform: "uppercase",
            color: MUTED,
            margin: 0,
          }}
        >
          Undertone
        </p>
        <div style={{ marginTop: 8 }}>
          <p
            style={{
              fontFamily: "Fraunces, ui-serif, Georgia, serif",
              fontSize: 34,
              lineHeight: 1.05,
              margin: 0,
              color: INK,
            }}
          >
            {season.name}
          </p>
          <p
            style={{
              fontFamily: "Fraunces, ui-serif, Georgia, serif",
              fontSize: 14,
              marginTop: 4,
              color: CLAY,
            }}
          >
            {season.subtitle}
          </p>
        </div>

        <div
          style={{ marginTop: 20, display: "grid", gridTemplateColumns: "repeat(5, 1fr)", gap: 6 }}
        >
          {season.palette.map((c) => (
            <div
              key={c.hex}
              style={{
                aspectRatio: "2 / 3",
                borderRadius: 6,
                backgroundColor: c.hex,
                boxShadow: "inset 0 0 0 1px rgba(0,0,0,0.06)",
              }}
            />
          ))}
        </div>

        <div style={{ marginTop: "auto", fontSize: 11, lineHeight: 1.35, color: INK }}>
          <p style={{ margin: "0 0 8px 0" }}>
            <span style={{ color: MUTED }}>Statement · </span>
            {season.statement}
          </p>
          <p style={{ margin: 0 }}>
            <span style={{ color: MUTED }}>Metal · </span>
            {season.metal}
          </p>
        </div>

        <p
          style={{
            marginTop: 16,
            fontSize: 9,
            letterSpacing: "0.3em",
            textTransform: "uppercase",
            color: MUTED,
          }}
        >
          undertone · color analysis
        </p>
      </div>
    </div>
  );
});
