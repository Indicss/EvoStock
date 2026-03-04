import React, { useState } from 'react';
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context';

import type { NavKey } from './src/types/navigation';
import HomeScreen from './src/screens/HomeScreen';
import ShopScreen from './src/screens/ShopScreen';
import AdminScreen from './src/screens/AdminScreen';
// Importăm noile ecrane
import Login from './src/screens/Login';
import Register from './src/screens/Register';

export default function App(): React.JSX.Element {
  // Setăm 'login' ca pagină de start
  const [route, setRoute] = useState<NavKey>('login');

  const cartCount = 0;

  return (
    <SafeAreaProvider>
      <SafeAreaView style={{ flex: 1, backgroundColor: '#ffffff' }}>
        {/* Rute pentru Autentificare */}
        {route === 'login' && <Login onNavigate={setRoute} />}

        {route === 'register' && <Register onNavigate={setRoute} />}

        {/* Rute principale Aplicație */}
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
