export default function AIAnalysisPanel({ analysis, aiScore }) {
  if (!analysis) return <div style={{ marginTop: 20 }}>Loading analysis…</div>;

  const { latest, supports, resistances } = analysis;

  return (
    <div
      style={{
        marginTop: 20,
        padding: 16,
        border: "1px solid #ddd",
        borderRadius: 8
      }}
    >
      <h3>AI Analysis Summary</h3>
      {latest && (
        <div>
          <p>
            <strong>Last Close:</strong> {latest.close}
          </p>
          <p>
            <strong>RSI:</strong> {latest.rsi && latest.rsi.toFixed ? latest.rsi.toFixed(2) : latest.rsi}
          </p>
          <p>
            <strong>EMA20 vs EMA50:</strong>{" "}
            {latest.ema20 && latest.ema50
              ? latest.ema20 > latest.ema50
                ? "Bullish"
                : "Bearish"
              : "n/a"}
          </p>
        </div>
      )}

      <div style={{ marginTop: 10 }}>
        <strong>Support Zones:</strong> {supports && supports.join(", ")}
      </div>
      <div style={{ marginTop: 10 }}>
        <strong>Resistance Zones:</strong> {resistances && resistances.join(", ")}
      </div>

      {aiScore && (
        <div style={{ marginTop: 16 }}>
          <h4>AI Probability (Next Move)</h4>
          <p>Bullish: {Math.round(aiScore.bullish * 100) / 100}</p>
          <p>Bearish: {Math.round(aiScore.bearish * 100) / 100}</p>
          <p>Sideways: {Math.round(aiScore.sideways * 100) / 100}</p>
          <small>
            This is a probabilistic signal for educational use only, not financial advice.
          </small>
        </div>
      )}
    </div>
  );
}
