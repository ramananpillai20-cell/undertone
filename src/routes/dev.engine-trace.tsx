import { createFileRoute } from "@tanstack/react-router";
import { runAllScenarios } from "@/lib/undertone/engine.test-harness";

export const Route = createFileRoute("/dev/engine-trace")({
  component: EngineTracePage,
  head: () => ({ meta: [{ title: "Engine trace (dev)" }] }),
});

function EngineTracePage() {
  const results = runAllScenarios();
  return (
    <div style={{ padding: 24, fontFamily: "ui-monospace, Menlo, monospace", fontSize: 12, lineHeight: 1.4, background: "#fafaf7", color: "#111", minHeight: "100vh" }}>
      <h1 style={{ fontFamily: "Fraunces, serif", fontSize: 28, marginBottom: 4 }}>Adaptive Engine — Stage 1 Trace</h1>
      <p style={{ marginBottom: 24, color: "#666" }}>
        Rules: opening set T1_F/T1_M→T2→D1→D2, then pick axis with lowest margin (ties: chroma → temperature → depth). Resolved ≥4. Min 8 / Max 16.
      </p>
      {results.map((r) => (
        <section key={r.scenario} style={{ marginBottom: 32, background: "#fff", padding: 16, border: "1px solid #e5e0d5", borderRadius: 8 }}>
          <h2 style={{ fontFamily: "Fraunces, serif", fontSize: 18, marginBottom: 8 }}>
            {r.scenario} <span style={{ color: "#888", fontFamily: "inherit", fontSize: 12 }}>[{r.gender}]</span>
          </h2>
          <div style={{ marginBottom: 8 }}>
            <strong>Total asked:</strong> {r.totalQuestions} &nbsp;|&nbsp;
            <strong>Estimate at start:</strong> {r.estimateAtStart} &nbsp;|&nbsp;
            <strong>Stop:</strong> {r.stopReason}
          </div>
          <table style={{ width: "100%", borderCollapse: "collapse" }}>
            <thead>
              <tr style={{ textAlign: "left", background: "#f2ede2" }}>
                <th style={th}>#</th>
                <th style={th}>Q</th>
                <th style={th}>Axis</th>
                <th style={th}>Answer</th>
                <th style={th}>Margins before (T / D / C)</th>
                <th style={th}>Margins after (T / D / C)</th>
              </tr>
            </thead>
            <tbody>
              {r.steps.map((s) => (
                <tr key={s.step} style={{ borderTop: "1px solid #f0ebe0" }}>
                  <td style={td}>{s.step}</td>
                  <td style={td}><strong>{s.qid}</strong></td>
                  <td style={td}>{s.axis}</td>
                  <td style={td}>[{s.chosenOptionIndex}] {s.chosenOptionLabel}</td>
                  <td style={td}>{fmt(s.marginsBefore)}</td>
                  <td style={td}>{fmt(s.marginsAfter)}</td>
                </tr>
              ))}
            </tbody>
          </table>
          <div style={{ marginTop: 8 }}>
            <strong>Final scores:</strong> {JSON.stringify(r.finalScores)}<br />
            <strong>Final margins:</strong> {fmt(r.finalMargins)}
          </div>
        </section>
      ))}
    </div>
  );
}

const th: React.CSSProperties = { padding: "6px 8px", fontWeight: 600, fontSize: 11 };
const td: React.CSSProperties = { padding: "6px 8px", verticalAlign: "top" };

function fmt(m: Record<string, number>) {
  return `${m.temperature} / ${m.depth} / ${m.chroma}`;
}
