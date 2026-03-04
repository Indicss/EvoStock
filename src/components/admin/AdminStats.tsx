import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

const stats = [
  { label: 'Total Products', value: '6' },
  { label: 'Total Revenue', value: '$20 856' },
  { label: 'Active Products', value: '5' },
  { label: 'Low Stock', value: '1' },
];

export default function AdminStats() {
  return (
    <View style={styles.grid}>
      {stats.map((s, i) => (
        <View key={i} style={styles.card}>
          <Text style={styles.label}>{s.label}</Text>
          <Text style={styles.value}>{s.value}</Text>
        </View>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  grid: {
    flexDirection: 'row',
    gap: 16,
    marginBottom: 24,
  },
  card: {
    flex: 1,
    backgroundColor: '#f8fafc',
    padding: 20,
    borderRadius: 12,
  },
  label: {
    color: '#64748b',
    marginBottom: 4,
  },
  value: {
    fontSize: 20,
    fontWeight: '700',
  },
});
