import Link from "next/link";
import { useState } from "react";

export default function Home() {
  const [symbol, setSymbol] = useState("RELIANCE");

  return (
    <div style={{ padding: 20, fontFamily: "sans-serif" }}>
      <h1>AI Stock Analyzer (Web)</h1>
      <p>Enter NSE symbol and view chart + AI analysis.</p>
      <input
        value={symbol}
        onChange={(e) => setSymbol(e.target.value.toUpperCase())}
        placeholder="RELIANCE"
        style={{ padding: 8, marginRight: 8 }}
      />
      <Link href={`/stock/${symbol}`}>
        <button style={{ padding: "8px 16px" }}>Analyze</button>
      </Link>
    </div>
  );
}
