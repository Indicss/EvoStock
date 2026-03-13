import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import type { NavKey } from '../types/navigation';

type Props = {
  active: NavKey;
  cartCount: number;
  onNavigate: (key: NavKey) => void;
};

const CartScreen = ({ active, cartCount, onNavigate }: Props) => {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Cart Screen</Text>
      <Text>Active: {active}</Text>
      <Text>Cart count: {cartCount}</Text>
    </View>
  );
};

export default CartScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  title: {
    fontSize: 24,
    fontWeight: '700',
    marginBottom: 12,
  },
});
