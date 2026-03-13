import React, { useEffect, useMemo, useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TextInput,
  Pressable,
  Image,
  ScrollView,
  ActivityIndicator,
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
  name: string;
  category: string;
  description: string;
  price: number;
  imageUri: string;
  quantity: number;
};

const CATEGORIES = ['Toate', 'Alergare', 'Baschet', 'Antrenament', 'Lifestyle'];

export default function ShopScreen({ active, cartCount, onNavigate }: Props) {
  const [query, setQuery] = useState('');
  const [activeCategory, setActiveCategory] = useState<string>('Toate');
  const [favorites, setFavorites] = useState<Record<string, boolean>>({});
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const loadProducts = async () => {
      try {
        setLoading(true);
        setError(null);

        const response = await fetch('http://localhost:5100/api/Products');

        if (!response.ok) {
          throw new Error(`HTTP error: ${response.status}`);
        }

        const data = await response.json();

        const mappedProducts: Product[] = data.map((item: any) => ({
          id: String(item.id ?? item.Id),
          name: item.name ?? item.Name ?? 'Produs fără nume',
          category: item.category ?? item.Category ?? 'Fără categorie',
          description:
            item.description ?? item.Description ?? 'Nu există descriere',
          price: Number(item.price ?? item.Price ?? 0),
          quantity: Number(item.quantity ?? item.Quantity ?? 0),
          imageUri:
            item.image ??
            item.Image ??
            'https://via.placeholder.com/400x300?text=No+Image',
        }));

        setProducts(mappedProducts);
      } catch (err) {
        console.error('Failed to load products:', err);
        setError('Nu s-au putut încărca produsele din API.');
      } finally {
        setLoading(false);
      }
    };

    loadProducts();
  }, []);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();

    return products.filter(p => {
      const matchesCategory =
        activeCategory === 'Toate' ? true : p.category === activeCategory;

      const matchesQuery =
        q.length === 0
          ? true
          : `${p.name} ${p.category} ${p.description}`
              .toLowerCase()
              .includes(q);

      return matchesCategory && matchesQuery;
    });
  }, [products, query, activeCategory]);

  const toggleFav = (id: string) => {
    setFavorites(prev => ({ ...prev, [id]: !prev[id] }));
  };

  return (
    <View style={styles.page}>
      <Navbar active={active} cartCount={cartCount} onNavigate={onNavigate} />

      <ScrollView style={styles.scroll} contentContainerStyle={styles.content}>
        <View style={styles.banner}>
          <View style={styles.bannerInner}>
            <Text style={styles.bannerTitle}>Colecție de sneakers</Text>
            <Text style={styles.bannerSubtitle}>
              Descoperă întreaga noastră selecție de sneakers premium
            </Text>
          </View>
        </View>

        <View style={styles.section}>
          <View style={styles.searchBox}>
            <Text style={styles.searchIcon}>🔍</Text>
            <TextInput
              value={query}
              onChangeText={setQuery}
              placeholder="Caută sneakers..."
              placeholderTextColor="#9ca3af"
              style={styles.searchInput}
            />
          </View>
        </View>

        <View style={[styles.section, styles.filters]}>
          <Text style={styles.filtersLabel}>Filtrează după categorie</Text>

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

        <View style={styles.section}>
          <Text style={styles.h2}>Toți sneakersii</Text>
          <Text style={styles.muted}>
            {loading
              ? 'Se încarcă produsele...'
              : `${filtered.length} produse disponibile`}
          </Text>
        </View>

        {loading ? (
          <View style={styles.stateBox}>
            <ActivityIndicator size="large" color="#0b1220" />
            <Text style={styles.stateText}>Se încarcă produsele...</Text>
          </View>
        ) : error ? (
          <View style={styles.stateBox}>
            <Text style={styles.errorText}>{error}</Text>
          </View>
        ) : (
          <View style={styles.grid}>
            {filtered.map(p => (
              <View key={p.id} style={styles.card}>
                <View style={styles.imageWrap}>
                  <Image
                    source={{ uri: p.imageUri }}
                    style={styles.image}
                    resizeMode="cover"
                  />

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
                  <View>
                    <Text style={styles.name} numberOfLines={1}>
                      {p.name}
                    </Text>

                    <Text style={styles.category} numberOfLines={1}>
                      {p.category}
                    </Text>

                    <Text style={styles.description} numberOfLines={3}>
                      {p.description}
                    </Text>
                  </View>

                  <View style={styles.cardBottom}>
                    <Text style={styles.price}>${p.price}</Text>

                    <Pressable
                      onPress={() => console.log('Add to cart', p.id)}
                      style={styles.addBtn}
                    >
                      <Text style={styles.addBtnText}>🛒 Adaugă în coș</Text>
                    </Pressable>
                  </View>
                </View>
              </View>
            ))}
          </View>
        )}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  page: {
    flex: 1,
    backgroundColor: '#ffffff',
  },
  scroll: {
    flex: 1,
    backgroundColor: '#ffffff',
  },
  content: {
    paddingBottom: 40,
  },

  banner: {
    backgroundColor: '#334155',
    paddingVertical: 46,
    paddingHorizontal: 28,
  },
  bannerInner: {
    maxWidth: 1100,
    width: '100%',
    alignSelf: 'center',
  },
  bannerTitle: {
    color: '#fff',
    fontSize: 44,
    fontWeight: '800',
    marginBottom: 8,
  },
  bannerSubtitle: {
    color: 'rgba(255,255,255,0.75)',
    fontSize: 16,
  },

  section: {
    width: '100%',
    padding: 24,
  },

  searchBox: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#f3f4f6',
    borderRadius: 10,
    paddingHorizontal: 12,
    height: 44,
  },
  searchIcon: {
    fontSize: 16,
    marginRight: 8,
    opacity: 0.65,
  },
  searchInput: {
    flex: 1,
    fontSize: 14,
    color: '#111827',
  },

  filters: {
    paddingTop: 10,
  },
  filtersLabel: {
    color: '#6b7280',
    fontSize: 12,
    fontWeight: '600',
    marginBottom: 10,
  },
  pillsRow: {
    flexDirection: 'row',
    gap: 10,
    flexWrap: 'wrap',
  },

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
  pillActive: {
    backgroundColor: '#0b1220',
    borderColor: '#0b1220',
  },
  pillPressed: {
    opacity: 0.9,
    transform: [{ scale: 0.99 }],
  },
  pillText: {
    color: '#111827',
    fontSize: 13,
    fontWeight: '600',
  },
  pillTextActive: {
    color: '#ffffff',
  },

  h2: {
    fontSize: 22,
    fontWeight: '800',
    color: '#111827',
    marginBottom: 6,
  },
  muted: {
    color: '#6b7280',
    fontSize: 13,
  },

  stateBox: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 40,
    paddingHorizontal: 24,
  },
  stateText: {
    marginTop: 12,
    fontSize: 14,
    color: '#6b7280',
  },
  errorText: {
    fontSize: 14,
    color: '#dc2626',
    fontWeight: '600',
  },

  grid: {
    width: '100%',
    paddingHorizontal: 24,
    paddingBottom: 24,
    flexDirection: 'row',
    flexWrap: 'wrap',
    alignItems: 'flex-start',
    gap: 18,
  },

  card: {
    width: 340,
    height: 420,
    borderRadius: 16,
    backgroundColor: '#ffffff',
    borderWidth: 1,
    borderColor: '#eef2f7',
    overflow: 'hidden',
  },

  imageWrap: {
    height: 230,
    backgroundColor: '#f3f4f6',
  },
  image: {
    width: '100%',
    height: '100%',
  },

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
  favText: {
    fontSize: 16,
    color: '#111827',
  },

  cardBody: {
    flex: 1,
    padding: 16,
    justifyContent: 'space-between',
  },
  name: {
    fontSize: 22,
    fontWeight: '800',
    color: '#111827',
    marginBottom: 6,
    minHeight: 28,
  },
  category: {
    fontSize: 14,
    color: '#6b7280',
    fontWeight: '600',
    marginBottom: 8,
    minHeight: 20,
  },
  description: {
    fontSize: 13,
    color: '#6b7280',
    lineHeight: 18,
    height: 54,
    marginBottom: 14,
  },

  cardBottom: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 12,
  },
  price: {
    fontSize: 20,
    fontWeight: '900',
    color: '#111827',
  },

  addBtn: {
    backgroundColor: '#0b1220',
    borderRadius: 10,
    paddingHorizontal: 14,
    paddingVertical: 10,
  },
  addBtnText: {
    color: '#fff',
    fontSize: 13,
    fontWeight: '700',
  },
});
