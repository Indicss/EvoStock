import React from 'react';
import { View, ScrollView, StyleSheet } from 'react-native';

import Navbar from '../components/Navbar';
import HeroSection from '../components/HeroSection';
import PromoSection from '../components/PromoSection';
import CategorySection from '../components/CategorySection';
import BenefitsSection from '../components/BenefitsSection';
import CommunitySection from '../components/CommunitySection';
import FooterSection from '../components/FooterSection';

import type { NavKey } from '../types/navigation';
import type { CategoryKey } from '../types/shop';

type Props = {
  active: NavKey;
  cartCount: number;
  onNavigate: (key: NavKey) => void;
};

export default function HomeScreen({ active, cartCount, onNavigate }: Props) {
  const handleCategory = (key: CategoryKey) => {
    console.log('Selected:', key);
    onNavigate('shop');
  };

  return (
    <View style={styles.page}>
      <Navbar active={active} cartCount={cartCount} onNavigate={onNavigate} />

      <ScrollView>
        <HeroSection onShop={() => onNavigate('shop')} />

        <CategorySection onSelect={handleCategory} />
        <PromoSection onViewCollection={() => onNavigate('shop')} />

        <BenefitsSection />
        <CommunitySection />
        <FooterSection />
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
