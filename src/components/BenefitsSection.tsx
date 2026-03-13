import React from 'react';
import { View, Text, StyleSheet, Image } from 'react-native';

const BENEFITS = [
  {
    key: 'shipping',
    title: 'Livrare Gratuită',
    subtitle: 'Comenzi de la $100',
    icon: require('../assets/icons/fast.png'),
  },
  {
    key: 'payment',
    title: 'Achitare Securizată',
    subtitle: '100% tranzacții securizate',
    icon: require('../assets/icons/credit-card.png'),
  },
  {
    key: 'trends',
    title: 'Ultima Modă',
    subtitle: 'Stiluri mereu la modă',
    icon: require('../assets/icons/trending.png'),
  },
];

export default function BenefitsSection() {
  return (
    <View style={styles.section}>
      <View style={styles.row}>
        {BENEFITS.map(b => (
          <View key={b.key} style={styles.item}>
            <View style={styles.iconCircle}>
              <Image source={b.icon} style={styles.icon} />
            </View>

            <Text style={styles.title}>{b.title}</Text>
            <Text style={styles.subtitle}>{b.subtitle}</Text>
          </View>
        ))}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  section: {
    paddingVertical: 40,
    backgroundColor: '#ffffff',
  },

  row: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    gap: 24,
  },

  item: {
    alignItems: 'center',
    width: 220,
  },

  iconCircle: {
    width: 56,
    height: 56,
    borderRadius: 28,
    backgroundColor: '#eef2ff', // deschis
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 12,
  },

  icon: {
    width: 24,
    height: 24,
    resizeMode: 'contain',
  },

  title: {
    fontSize: 16,
    fontWeight: '700',
    marginBottom: 4,
    color: '#0b1220',
  },

  subtitle: {
    fontSize: 13,
    color: '#6b7280',
    textAlign: 'center',
  },
});
