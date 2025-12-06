import React from 'react';
import { View, Text, ScrollView } from 'react-native';
import Chart from '../components/Chart';
import AIBox from '../components/AIBox';

export default function Stock({ route }) {
  const { symbol } = route.params;

  return (
    <ScrollView style={{ flex: 1, padding: 16 }}>
      <Text style={{ fontSize: 22, fontWeight: 'bold' }}>{symbol}</Text>
      <Chart symbol={symbol} />
      <AIBox symbol={symbol} />
    </ScrollView>
  );
}
