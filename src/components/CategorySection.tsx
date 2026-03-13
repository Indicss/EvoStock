import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  ImageBackground,
  Pressable,
} from 'react-native';

import { CATEGORIES } from '../data/categories';
import type { CategoryKey } from '../types/shop';

type Props = {
  onSelect?: (key: CategoryKey) => void;
};

export default function CategorySection({ onSelect }: Props) {
  return (
    <View style={styles.section}>
      <Text style={styles.heading}>Cumpărături după categorie</Text>

      <View style={styles.grid}>
        {CATEGORIES.map(c => (
          <Pressable
            key={c.key}
            onPress={() => onSelect?.(c.key)}
            style={styles.cardWrap}
          >
            <ImageBackground
              source={{ uri: c.imageUrl }}
              style={styles.card}
              imageStyle={styles.image}
            >
              <View style={styles.overlay} />
              <Text style={styles.cardTitle}>{c.title}</Text>
            </ImageBackground>
          </Pressable>
        ))}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  section: {
    backgroundColor: '#ffffff',
    paddingVertical: 60,
    paddingHorizontal: 72,
  },
  heading: {
    fontSize: 32,
    fontWeight: '800',
    textAlign: 'center',
    marginBottom: 40,
  },
  grid: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  cardWrap: {
    width: 260,
    height: 220,
    borderRadius: 20,
    overflow: 'hidden',
  },
  card: {
    flex: 1,
    justifyContent: 'flex-end',
  },
  image: {
    borderRadius: 20,
  },
  overlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: 'rgba(0,0,0,0.25)',
  },
  cardTitle: {
    color: '#fff',
    fontSize: 20,
    fontWeight: '700',
    padding: 16,
  },
});
