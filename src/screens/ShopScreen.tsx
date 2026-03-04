import React, { useMemo, useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TextInput,
  Pressable,
  Image,
  ScrollView,
} from 'react-native';

import Navbar from '../components/Navbar';
import type { NavKey } from '../types/navigation';

type Props = {
  active: NavKey;
  cartCount: number;
  onNavigate: (key: NavKey) => void;
};

type Product = {
  id: string;
  brandTag: string;
  name: string;
  category: string;
  price: number;
  imageUri: string;
  isNew?: boolean;
};

const CATEGORIES = ['All', 'Running', 'Basketball', 'Training', 'Lifestyle'];

const PRODUCTS: Product[] = [
  {
    id: '1',
    brandTag: 'PREMIUM',
    name: 'Air Classic White',
    category: 'Lifestyle',
    price: 129,
    isNew: true,
    imageUri:
      'https://images.unsplash.com/photo-1528701800489-20be3c1ea6f6?auto=format&fit=crop&w=1400&q=80',
  },
  {
    id: '2',
    brandTag: 'SPORTLINE',
    name: 'Shadow Runner Pro',
    category: 'Running',
    price: 159,
    imageUri:
      'https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=1400&q=80',
  },
  {
    id: '3',
    brandTag: 'ATHLETEX',
    name: 'Velocity Red',
    category: 'Training',
    price: 145,
    isNew: true,
    imageUri:
      'https://images.unsplash.com/photo-1528701800489-20be3c1ea6f6?auto=format&fit=crop&w=1400&q=80',
  },
  {
    id: '4',
    brandTag: 'COURT',
    name: 'Dunk High Blue',
    category: 'Basketball',
    price: 189,
    imageUri:
      'https://images.unsplash.com/photo-1525966222134-fcfa99b8ae77?auto=format&fit=crop&w=1400&q=80',
  },
  {
    id: '5',
    brandTag: 'LIFESTYLE',
    name: 'Urban Grey',
    category: 'Lifestyle',
    price: 119,
    imageUri:
      'https://images.unsplash.com/photo-1460353581641-37baddab0fa2?auto=format&fit=crop&w=1400&q=80',
  },
  {
    id: '6',
    brandTag: 'RUN',
    name: 'Sprint Black',
    category: 'Running',
    price: 139,
    imageUri:
      'https://images.unsplash.com/photo-1528701800489-20be3c1ea6f6?auto=format&fit=crop&w=1400&q=80',
  },
];

export default function ShopScreen({ active, cartCount, onNavigate }: Props) {
  const [query, setQuery] = useState('');
  const [activeCategory, setActiveCategory] = useState<string>('All');
  const [favorites, setFavorites] = useState<Record<string, boolean>>({});

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return PRODUCTS.filter(p => {
      const matchesCategory =
        activeCategory === 'All' ? true : p.category === activeCategory;

      const matchesQuery =
        q.length === 0
          ? true
          : (p.name + ' ' + p.brandTag + ' ' + p.category)
              .toLowerCase()
              .includes(q);

      return matchesCategory && matchesQuery;
    });
  }, [query, activeCategory]);

  const toggleFav = (id: string) => {
    setFavorites(prev => ({ ...prev, [id]: !prev[id] }));
  };

  return (
    <View style={styles.page}>
      <Navbar active={active} cartCount={cartCount} onNavigate={onNavigate} />

      <ScrollView style={styles.scroll} contentContainerStyle={styles.content}>
        {/* Banner */}
        <View style={styles.banner}>
          <View style={styles.bannerInner}>
            <Text style={styles.bannerTitle}>Sneaker Collection</Text>
            <Text style={styles.bannerSubtitle}>
              Browse our complete selection of premium sneakers
            </Text>
          </View>
        </View>

        {/* Search */}
        <View style={styles.section}>
          <View style={styles.searchBox}>
            <Text style={styles.searchIcon}>🔍</Text>
            <TextInput
              value={query}
              onChangeText={setQuery}
              placeholder="Search sneakers by name or brand..."
              placeholderTextColor="#9ca3af"
              style={styles.searchInput}
            />
          </View>
        </View>

        {/* Filters */}
        <View style={[styles.section, styles.filters]}>
          <Text style={styles.filtersLabel}>Filter by Category</Text>

          <View style={styles.pillsRow}>
            {CATEGORIES.map(c => {
              const isActive = c === activeCategory;
              return (
                <Pressable
                  key={c}
                  onPress={() => setActiveCategory(c)}
                  style={({ pressed }) => [
                    styles.pill,
                    isActive && styles.pillActive,
                    pressed && styles.pillPressed,
                  ]}
                >
                  <Text
                    style={[styles.pillText, isActive && styles.pillTextActive]}
                  >
                    {c}
                  </Text>
                </Pressable>
              );
            })}
          </View>
        </View>

        {/* Title */}
        <View style={styles.section}>
          <Text style={styles.h2}>All Sneakers</Text>
          <Text style={styles.muted}>{filtered.length} products available</Text>
        </View>

        {/* Grid */}
        <View style={styles.grid}>
          {filtered.map(p => (
            <View key={p.id} style={styles.card}>
              <View style={styles.imageWrap}>
                <Image source={{ uri: p.imageUri }} style={styles.image} />

                {p.isNew ? (
                  <View style={styles.badge}>
                    <Text style={styles.badgeText}>New</Text>
                  </View>
                ) : null}

                <Pressable
                  onPress={() => toggleFav(p.id)}
                  style={styles.favBtn}
                >
                  <Text style={styles.favText}>
                    {favorites[p.id] ? '♥' : '♡'}
                  </Text>
                </Pressable>
              </View>

              <View style={styles.cardBody}>
                <Text style={styles.brandTag}>{p.brandTag}</Text>
                <Text style={styles.name}>{p.name}</Text>
                <Text style={styles.category}>{p.category}</Text>

                <View style={styles.cardBottom}>
                  <Text style={styles.price}>${p.price}</Text>

                  <Pressable
                    onPress={() => console.log('Add to cart', p.id)}
                    style={styles.addBtn}
                  >
                    <Text style={styles.addBtnText}>🛒 Add to Cart</Text>
                  </Pressable>
                </View>
              </View>
            </View>
          ))}
        </View>

        {/* Footer dark (opțional) */}
        {/* Dacă vrei și aici footer, îl adaugi ca la Home */}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  page: { flex: 1, backgroundColor: '#ffffff' },
  scroll: { flex: 1, backgroundColor: '#ffffff' },
  content: { paddingBottom: 40 },

  banner: {
    backgroundColor: '#334155',
    paddingVertical: 46,
    paddingHorizontal: 28,
  },
  bannerInner: { maxWidth: 1100, width: '100%', alignSelf: 'center' },
  bannerTitle: {
    color: '#fff',
    fontSize: 44,
    fontWeight: '800',
    marginBottom: 8,
  },
  bannerSubtitle: { color: 'rgba(255,255,255,0.75)', fontSize: 16 },

  section: { maxWidth: 1100, width: '100%', alignSelf: 'center', padding: 24 },

  searchBox: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#f3f4f6',
    borderRadius: 10,
    paddingHorizontal: 12,
    height: 44,
  },
  searchIcon: { fontSize: 16, marginRight: 8, opacity: 0.65 },
  searchInput: { flex: 1, fontSize: 14, color: '#111827' },

  filters: { paddingTop: 10 },
  filtersLabel: {
    color: '#6b7280',
    fontSize: 12,
    fontWeight: '600',
    marginBottom: 10,
  },
  pillsRow: { flexDirection: 'row', gap: 10, flexWrap: 'wrap' },

  pill: {
    height: 34,
    paddingHorizontal: 14,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: '#e5e7eb',
    backgroundColor: '#ffffff',
    alignItems: 'center',
    justifyContent: 'center',
  },
  pillActive: { backgroundColor: '#0b1220', borderColor: '#0b1220' },
  pillPressed: { opacity: 0.9, transform: [{ scale: 0.99 }] },
  pillText: { color: '#111827', fontSize: 13, fontWeight: '600' },
  pillTextActive: { color: '#ffffff' },

  h2: { fontSize: 22, fontWeight: '800', color: '#111827', marginBottom: 6 },
  muted: { color: '#6b7280', fontSize: 13 },

  grid: {
    maxWidth: 1100,
    width: '100%',
    alignSelf: 'center',
    paddingHorizontal: 24,
    paddingBottom: 24,
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 18,
  },

  card: {
    width: 340,
    borderRadius: 16,
    backgroundColor: '#ffffff',
    borderWidth: 1,
    borderColor: '#eef2f7',
    overflow: 'hidden',
  },

  imageWrap: { height: 230, backgroundColor: '#f3f4f6' },
  image: { width: '100%', height: '100%' },

  badge: {
    position: 'absolute',
    left: 12,
    top: 12,
    backgroundColor: '#ef4444',
    borderRadius: 999,
    paddingHorizontal: 10,
    paddingVertical: 4,
  },
  badgeText: { color: '#fff', fontSize: 12, fontWeight: '700' },

  favBtn: {
    position: 'absolute',
    right: 12,
    top: 12,
    width: 34,
    height: 34,
    borderRadius: 17,
    backgroundColor: 'rgba(255,255,255,0.9)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  favText: { fontSize: 16, color: '#111827' },

  cardBody: { padding: 16 },
  brandTag: {
    fontSize: 12,
    fontWeight: '800',
    color: '#9ca3af',
    marginBottom: 6,
  },
  name: { fontSize: 18, fontWeight: '800', color: '#111827', marginBottom: 4 },
  category: { fontSize: 13, color: '#6b7280', marginBottom: 12 },

  cardBottom: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 12,
  },
  price: { fontSize: 20, fontWeight: '900', color: '#111827' },

  addBtn: {
    backgroundColor: '#0b1220',
    borderRadius: 10,
    paddingHorizontal: 14,
    paddingVertical: 10,
  },
  addBtnText: { color: '#fff', fontSize: 13, fontWeight: '700' },
});
