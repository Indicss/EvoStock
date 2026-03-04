import React, { useState } from 'react';
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context';

import type { NavKey } from './src/types/navigation';
import HomeScreen from './src/screens/HomeScreen';
import ShopScreen from './src/screens/ShopScreen';
import AdminScreen from './src/screens/AdminScreen';

export default function App(): React.JSX.Element {
  const [route, setRoute] = useState<NavKey>('home');

  // pe viitor o să fie din state (cart)
  const cartCount = 0;

  return (
    <SafeAreaProvider>
      <SafeAreaView style={{ flex: 1, backgroundColor: '#ffffff' }}>
        {route === 'home' && (
          <HomeScreen
            active={route}
            cartCount={cartCount}
            onNavigate={setRoute}
          />
        )}

        {route === 'shop' && (
          <ShopScreen
            active={route}
            cartCount={cartCount}
            onNavigate={setRoute}
          />
        )}

        {route === 'admin' && (
          <AdminScreen
            active={route}
            cartCount={cartCount}
            onNavigate={setRoute}
          />
        )}
      </SafeAreaView>
    </SafeAreaProvider>
  );
}
