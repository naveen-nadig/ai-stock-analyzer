import React from 'react';
import { View, Dimensions } from 'react-native';
import { WebView } from 'react-native-webview';

export default function Chart({ symbol }) {
  const html = `
    <html>
      <head>
        <meta name="viewport" content="width=device-width, initial-scale=1" />
      </head>
      <body style="margin:0;padding:0;">
        <div id="tv_chart" style="width:100%;height:100%;"></div>
        <script type="text/javascript" src="https://s3.tradingview.com/tv.js"></script>
        <script type="text/javascript">
          new TradingView.widget({
            symbol: "NSE:${symbol}",
            interval: "5",
            container_id: "tv_chart",
            timezone: "Asia/Kolkata",
            theme: "light",
            style: "1",
            locale: "en",
            toolbar_bg: "#f1f3f6",
            enable_publishing: false,
            hide_top_toolbar: false,
            hide_legend: false,
            autosize: true
          });
        </script>
      </body>
    </html>
  `;

  return (
    <View style={{ height: 400, marginTop: 16 }}>
      <WebView originWhitelist={['*']} source={{ html }} />
    </View>
  );
}
