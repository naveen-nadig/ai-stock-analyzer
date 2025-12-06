import { useRouter } from "next/router";
import { useState, useEffect } from "react";
import Chart from "../../components/Chart";
import AIAnalysisPanel from "../../components/AIAnalysisPanel";

const API_BASE = process.env.NEXT_PUBLIC_API_BASE_URL || "http://localhost:8000";

export default function Stock() {
  const router = useRouter();
  const { symbol } = router.query;

  const [analysis, setAnalysis] = useState(null);
  const [aiScore, setAiScore] = useState(null);

  useEffect(() => {
    if (!symbol) return;
    const load = async () => {
      try {
        const [aRes, sRes] = await Promise.all([
          fetch(`${API_BASE}/analysis/${symbol}?timeframe=5m`),
          fetch(`${API_BASE}/ai/${symbol}?timeframe=5m`)
        ]);
        const aJson = await aRes.json();
        const sJson = await sRes.json();
        setAnalysis(aJson);
        setAiScore(sJson.score);
      } catch (err) {
        console.error(err);
      }
    };
    load();
  }, [symbol]);

  if (!symbol) return <div style={{ padding: 20 }}>Loading...</div>;

  return (
    <div style={{ padding: 20 }}>
      <h2>{symbol} — Chart &amp; AI Analysis</h2>
      <Chart symbol={symbol} />
      <AIAnalysisPanel analysis={analysis} aiScore={aiScore} />
    </div>
  );
}
