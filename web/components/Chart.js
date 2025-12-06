import { useEffect, useRef } from "react";

export default function Chart({ symbol }) {
  const containerRef = useRef(null);

  useEffect(() => {
    if (!symbol) return;
    const container = containerRef.current;
    if (!container) return;

    const script = document.createElement("script");
    script.src = "https://s3.tradingview.com/tv.js";
    script.async = true;
    script.onload = () => {
      if (window.TradingView) {
        new window.TradingView.widget({
          symbol: `NSE:${symbol}`,
          interval: "5",
          container_id: container.id,
          timezone: "Asia/Kolkata",
          theme: "light",
          style: "1",
          locale: "en",
          toolbar_bg: "#f1f3f6",
          enable_publishing: false,
          hide_top_toolbar: false,
          hide_legend: false,
          save_image: false,
          studies: ["MASimple@tv-basicstudies"],
          withdateranges: true,
          details: true,
          hotlist: false,
          calendar: false,
          autosize: true
        });
      }
    };
    container.innerHTML = "";
    container.appendChild(script);

    return () => {
      container.innerHTML = "";
    };
  }, [symbol]);

  return (
    <div
      id={`tv_chart_${symbol}`}
      ref={containerRef}
      style={{ height: "500px", width: "100%", marginTop: 20 }}
    />
  );
}
