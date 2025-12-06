import React, { useEffect, useState } from 'react';
import { View, Text } from 'react-native';

const API_BASE = 'http://localhost:8000'; // change to your backend URL when deployed

export default function AIBox({ symbol }) {
  const [score, setScore] = useState(null);
  const [analysis, setAnalysis] = useState(null);

  useEffect(() => {
    const load = async () => {
      try {
        const [aRes, sRes] = await Promise.all([
          fetch(`${API_BASE}/analysis/${symbol}?timeframe=5m`),
          fetch(`${API_BASE}/ai/${symbol}?timeframe=5m`)
        ]);
        const aJson = await aRes.json();
        const sJson = await sRes.json();
        setAnalysis(aJson);
        setScore(sJson.score);
      } catch (err) {
        console.error(err);
      }
    };
    load();
  }, [symbol]);

  if (!score || !analysis) {
    return <Text style={{ marginTop: 16 }}>Loading AI analysis…</Text>;
  }

  return (
    <View
      style={{
        marginTop: 16,
        padding: 12,
        borderWidth: 1,
        borderColor: '#ccc',
        borderRadius: 8
      }}
    >
      <Text style={{ fontWeight: 'bold', marginBottom: 8 }}>AI Probability (Next Move)</Text>
      <Text>Bullish: {score.bullish}</Text>
      <Text>Bearish: {score.bearish}</Text>
      <Text>Sideways: {score.sideways}</Text>
      <Text style={{ marginTop: 8, fontSize: 12 }}>
        Educational only, not trading advice.
      </Text>
    </View>
  );
}
