import React from 'react';
import { View, Text, StyleSheet, Pressable } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';

type Props = {
  onShop?: () => void;
};

export default function HeroSection({ onShop }: Props) {
  return (
    <LinearGradient
      colors={['#0b1220', '#334155']}
      start={{ x: 0, y: 0 }}
      end={{ x: 1, y: 0 }}
      style={styles.container}
    >
      <View style={styles.content}>
        <Text style={styles.title}>Pășește În Stilul Tău</Text>
        <Text style={styles.subtitle}>
          Descoperă încălțămintea perfectă pentru fiecare ocazie.
        </Text>

        <Pressable style={styles.button} onPress={onShop}>
          <Text style={styles.buttonText}>Cumpără acum →</Text>
        </Pressable>
      </View>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  container: {
    height: 600,
    justifyContent: 'center',
    paddingHorizontal: 72,
  },
  content: {
    maxWidth: 700,
  },
  title: {
    fontSize: 72,
    fontWeight: '800',
    color: '#fff',
    marginBottom: 20,
  },
  subtitle: {
    fontSize: 20,
    color: '#cbd5e1',
    marginBottom: 30,
  },
  button: {
    backgroundColor: '#ffffff',
    paddingVertical: 14,
    paddingHorizontal: 22,
    borderRadius: 12,
    alignSelf: 'flex-start',
  },
  buttonText: {
    fontWeight: '700',
    color: '#0b1220',
  },
});
