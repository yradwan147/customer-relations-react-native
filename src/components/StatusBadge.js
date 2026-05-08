import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

const COLORS = {
  Lead:     { bg: '#fde9e0', fg: '#c0392b' },
  Customer: { bg: '#e0f2e9', fg: '#1e7e4f' },
  Inactive: { bg: '#eaeaea', fg: '#666'    },
};

export default function StatusBadge({ status }) {
  const c = COLORS[status] || COLORS.Inactive;
  return (
    <View style={[styles.pill, { backgroundColor: c.bg }]}>
      <Text style={[styles.text, { color: c.fg }]}>{status || 'Unknown'}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  pill: { paddingHorizontal: 10, paddingVertical: 3, borderRadius: 999, alignSelf: 'flex-start' },
  text: { fontSize: 12, fontWeight: '700', letterSpacing: 0.5 },
});
