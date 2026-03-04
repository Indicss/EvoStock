import React, { useState } from 'react';
import { View, ScrollView, StyleSheet } from 'react-native';
import Navbar from '../components/Navbar';
import HeroSection from '../components/HeroSection';
import PromoSection from '../components/PromoSection';
import CategorySection from '../components/CategorySection';
import type { NavKey } from '../types/navigation';
import type { CategoryKey } from '../types/shop';
import BenefitsSection from '../components/BenefitsSection';

export default function HomeScreen() {
  const [active, setActive] = useState<NavKey>('home');

  const handleCategory = (key: CategoryKey) => {
    console.log('Selected:', key);
    setActive('shop');
  };

  return (
    <View style={styles.page}>
      <Navbar active={active} cartCount={0} onNavigate={setActive} />

      <ScrollView>
        <HeroSection onShop={() => setActive('shop')} />

        <CategorySection onSelect={handleCategory} />
        <PromoSection onViewCollection={() => setActive('shop')} />
        <BenefitsSection />
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  page: {
    flex: 1,
    backgroundColor: '#0b1220',
  },
});
