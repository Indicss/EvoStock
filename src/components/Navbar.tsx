import React from 'react';
import { View, Text, StyleSheet, Pressable, Image } from 'react-native';
import type { NavKey } from '../types/navigation';

type NavbarProps = {
  active?: NavKey;
  cartCount?: number;
  onNavigate?: (key: NavKey) => void;
};

const CART_ICON = require('../assets/icons/shopping-cart.png');

export default function Navbar({
  active = 'home',
  cartCount = 0,
  onNavigate,
}: NavbarProps) {
  return (
    <View style={styles.wrap}>
      <View style={styles.left}>
        <Text style={styles.brand}>SneakerHub</Text>
      </View>

      <View style={styles.right}>
        {(['home', 'shop', 'admin', 'login', 'register'] as NavKey[]).map(
          item => (
            <Pressable
              key={item}
              onPress={() => onNavigate?.(item)}
              style={[styles.navItem, active === item && styles.activeItem]}
            >
              <Text
                style={[styles.navText, active === item && styles.activeText]}
              >
                {item.charAt(0).toUpperCase() + item.slice(1)}
              </Text>
            </Pressable>
          ),
        )}

        <View style={styles.cart}>
          <Image source={CART_ICON} style={styles.cartIcon} />

          <View style={styles.badge}>
            <Text style={styles.badgeText}>{cartCount}</Text>
          </View>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: {
    height: 72,
    paddingHorizontal: 32,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: '#ffffff',
  },
  left: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  brand: {
    fontSize: 22,
    fontWeight: '700',
    color: '#0f172a',
  },
  right: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  navItem: {
    paddingVertical: 8,
    paddingHorizontal: 14,
    borderRadius: 12,
  },
  navText: {
    fontSize: 15,
    fontWeight: '600',
    color: '#0f172a',
  },
  activeItem: {
    backgroundColor: '#0f172a',
  },
  activeText: {
    color: '#ffffff',
  },
  cart: {
    marginLeft: 10,
    position: 'relative',
  },
  cartIcon: {
    width: 22,
    height: 22,
    resizeMode: 'contain',
  },
  badge: {
    position: 'absolute',
    top: -6,
    right: -10,
    backgroundColor: 'red',
    borderRadius: 10,
    paddingHorizontal: 6,
    minWidth: 18,
    height: 18,
    alignItems: 'center',
    justifyContent: 'center',
  },
  badgeText: {
    color: '#fff',
    fontSize: 12,
    fontWeight: '700',
  },
});
