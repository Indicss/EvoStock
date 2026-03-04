import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

const products = [
  {
    id: 1,
    name: 'Air Classic White',
    brand: 'Premium',
    price: '$129',
    stock: 45,
  },
  {
    id: 2,
    name: 'Shadow Runner Pro',
    brand: 'SportLine',
    price: '$159',
    stock: 32,
  },
  { id: 3, name: 'Velocity Red', brand: 'AthleteX', price: '$145', stock: 28 },
];

export default function ProductTable() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Product Inventory</Text>

      {products.map(p => (
        <View key={p.id} style={styles.row}>
          <Text style={styles.cell}>{p.name}</Text>
          <Text style={styles.cell}>{p.brand}</Text>
          <Text style={styles.cell}>{p.price}</Text>
          <Text style={styles.cell}>{p.stock}</Text>
        </View>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: '#ffffff',
    padding: 20,
    borderRadius: 12,
  },
  title: {
    fontWeight: '700',
    marginBottom: 16,
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderColor: '#e5e7eb',
  },
  cell: {
    flex: 1,
  },
});
