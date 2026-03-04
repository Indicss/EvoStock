import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  Pressable,
  Image,
  useWindowDimensions,
} from 'react-native';

import { HOME_PROMO } from '../data/promo';

type Props = {
  onViewCollection?: () => void;
};

export default function PromoSection({ onViewCollection }: Props) {
  const { width } = useWindowDimensions();
  const isNarrow = width < 900;

  return (
    <View style={styles.section}>
      <View style={[styles.inner, isNarrow && styles.innerNarrow]}>
        {/* Left */}
        <View style={[styles.left, isNarrow && styles.leftNarrow]}>
          <Text style={styles.title}>{HOME_PROMO.title}</Text>
          <Text style={styles.desc}>{HOME_PROMO.description}</Text>

          <Pressable style={styles.button} onPress={onViewCollection}>
            <Text style={styles.buttonText}>{HOME_PROMO.ctaLabel}</Text>
          </Pressable>
        </View>

        {/* Right */}
        <View style={[styles.right, isNarrow && styles.rightNarrow]}>
          <Image
            source={{ uri: HOME_PROMO.imageUrl }}
            style={styles.image}
            resizeMode="cover"
          />
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  section: {
    backgroundColor: '#ffffff',
    paddingHorizontal: 72,
    paddingVertical: 46,
  },
  inner: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 32,
  },
  innerNarrow: {
    flexDirection: 'column',
    alignItems: 'stretch',
  },

  left: {
    flex: 1,
    maxWidth: 520,
  },
  leftNarrow: {
    maxWidth: '100%',
  },

  title: {
    fontSize: 44,
    fontWeight: '800',
    color: '#0f172a',
    marginBottom: 14,
  },
  desc: {
    fontSize: 18,
    lineHeight: 28,
    color: 'rgba(15, 23, 42, 0.70)',
    marginBottom: 22,
  },

  button: {
    alignSelf: 'flex-start',
    backgroundColor: '#0f172a',
    paddingVertical: 12,
    paddingHorizontal: 18,
    borderRadius: 14,
  },
  buttonText: {
    color: '#ffffff',
    fontSize: 15,
    fontWeight: '800',
  },

  right: {
    flex: 1,
    alignItems: 'flex-end',
  },
  rightNarrow: {
    alignItems: 'stretch',
  },
  image: {
    width: '100%',
    maxWidth: 720,
    height: 420,
    borderRadius: 22,
  },
});
