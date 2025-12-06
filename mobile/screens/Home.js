import React, { useState } from 'react';
import { View, Text, TextInput, Button } from 'react-native';

export default function Home({ navigation }) {
  const [symbol, setSymbol] = useState('RELIANCE');

  return (
    <View style={{ flex: 1, padding: 16, justifyContent: 'center' }}>
      <Text style={{ fontSize: 24, marginBottom: 12 }}>AI Stock Analyzer (Mobile)</Text>
      <Text>Enter NSE symbol:</Text>
      <TextInput
        value={symbol}
        onChangeText={(t) => setSymbol(t.toUpperCase())}
        style={{
          borderWidth: 1,
          borderColor: '#ccc',
          padding: 8,
          marginVertical: 12
        }}
      />
      <Button
        title="Analyze"
        onPress={() => navigation.navigate('Stock', { symbol })}
      />
    </View>
  );
}
