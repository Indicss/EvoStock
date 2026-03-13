import React, { useEffect, useState } from 'react';
import { View, Text, StyleSheet, Pressable, ScrollView } from 'react-native';
import Navbar from '../components/Navbar';
import type { NavKey } from '../types/navigation';
import { getUser, removeUser, type StoredUser } from '../utils/auth';

type Props = {
  active: NavKey;
  cartCount: number;
  onNavigate: (key: NavKey) => void;
};

export default function ProfileScreen({
  active,
  cartCount,
  onNavigate,
}: Props) {
  const [user, setUser] = useState<StoredUser | null>(null);

  useEffect(() => {
    const loadUser = async () => {
      const currentUser = await getUser();
      setUser(currentUser);
    };

    loadUser();
  }, []);

  const handleLogout = async () => {
    await removeUser();
    onNavigate('login');
  };

  return (
    <View style={styles.page}>
      <Navbar active={active} cartCount={cartCount} onNavigate={onNavigate} />

      <ScrollView contentContainerStyle={styles.content}>
        <Text style={styles.title}>Profilul meu</Text>
        <Text style={styles.subtitle}>
          Informațiile contului și opțiunile utilizatorului
        </Text>

        <View style={styles.card}>
          <Text style={styles.sectionTitle}>Date personale</Text>

          <View style={styles.row}>
            <Text style={styles.label}>Nume</Text>
            <Text style={styles.value}>{user?.name ?? '-'}</Text>
          </View>

          <View style={styles.row}>
            <Text style={styles.label}>Email</Text>
            <Text style={styles.value}>{user?.email ?? '-'}</Text>
          </View>

          <View style={styles.row}>
            <Text style={styles.label}>Status cont</Text>
            <Text style={styles.value}>{user ? 'Autentificat' : 'Guest'}</Text>
          </View>
        </View>

        <View style={styles.card}>
          <Text style={styles.sectionTitle}>Opțiuni utile</Text>

          <View style={styles.infoBox}>
            <Text style={styles.infoTitle}>Comenzi</Text>
            <Text style={styles.infoText}>
              Aici poți afișa ulterior istoricul comenzilor.
            </Text>
          </View>

          <View style={styles.infoBox}>
            <Text style={styles.infoTitle}>Adrese de livrare</Text>
            <Text style={styles.infoText}>
              Aici poți adăuga mai târziu adresa principală și adrese secundare.
            </Text>
          </View>

          <View style={styles.infoBox}>
            <Text style={styles.infoTitle}>Favorite</Text>
            <Text style={styles.infoText}>
              Aici poți afișa produsele salvate de utilizator.
            </Text>
          </View>
        </View>

        <View style={styles.actions}>
          <Pressable
            style={styles.secondaryBtn}
            onPress={() => onNavigate('shop')}
          >
            <Text style={styles.secondaryBtnText}>Continuă cumpărăturile</Text>
          </Pressable>

          <Pressable style={styles.logoutBtn} onPress={handleLogout}>
            <Text style={styles.logoutBtnText}>Deconectare</Text>
          </Pressable>
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  page: {
    flex: 1,
    backgroundColor: '#f8fafc',
  },
  content: {
    padding: 24,
    gap: 18,
  },
  title: {
    fontSize: 30,
    fontWeight: '800',
    color: '#111827',
  },
  subtitle: {
    fontSize: 14,
    color: '#6b7280',
    marginBottom: 4,
  },
  card: {
    backgroundColor: '#ffffff',
    borderRadius: 18,
    padding: 20,
    borderWidth: 1,
    borderColor: '#e5e7eb',
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '800',
    color: '#111827',
    marginBottom: 16,
  },
  row: {
    marginBottom: 14,
  },
  label: {
    fontSize: 12,
    fontWeight: '700',
    color: '#6b7280',
    marginBottom: 4,
    textTransform: 'uppercase',
  },
  value: {
    fontSize: 16,
    color: '#111827',
    fontWeight: '600',
  },
  infoBox: {
    padding: 14,
    backgroundColor: '#f8fafc',
    borderRadius: 12,
    marginBottom: 12,
  },
  infoTitle: {
    fontSize: 15,
    fontWeight: '800',
    color: '#111827',
    marginBottom: 4,
  },
  infoText: {
    fontSize: 13,
    color: '#6b7280',
    lineHeight: 19,
  },
  actions: {
    flexDirection: 'row',
    gap: 12,
  },
  secondaryBtn: {
    backgroundColor: '#e5e7eb',
    borderRadius: 12,
    paddingHorizontal: 18,
    paddingVertical: 14,
  },
  secondaryBtnText: {
    color: '#111827',
    fontWeight: '700',
  },
  logoutBtn: {
    backgroundColor: '#dc2626',
    borderRadius: 12,
    paddingHorizontal: 18,
    paddingVertical: 14,
  },
  logoutBtnText: {
    color: '#ffffff',
    fontWeight: '800',
  },
});
