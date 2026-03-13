import React, { useEffect, useState } from 'react';
import { ActivityIndicator, View, StyleSheet } from 'react-native';

import Login from './src/screens/Login';
import Register from './src/screens/Register';
import ShopScreen from './src/screens/ShopScreen';
import HomeScreen from './src/screens/HomeScreen';
import CartScreen from './src/screens/CartScreen';
import AdminScreen from './src/screens/AdminScreen';
import ProfileScreen from './src/screens/ProfileScreen';
import type { NavKey } from './src/types/navigation';
import { getUser } from './src/utils/auth';

export default function App() {
  const [active, setActive] = useState<NavKey>('login');
  const [bootLoading, setBootLoading] = useState(true);

  const [cartCount] = useState(0);

  useEffect(() => {
    const checkUserSession = async () => {
      try {
        const user = await getUser();

        if (user) {
          setActive('home');
        } else {
          setActive('login');
        }
      } catch (error) {
        console.error('Session check error:', error);
        setActive('login');
      } finally {
        setBootLoading(false);
      }
    };

    checkUserSession();
  }, []);

  const handleNavigate = (key: NavKey) => {
    setActive(key);
  };

  if (bootLoading) {
    return (
      <View style={styles.loader}>
        <ActivityIndicator size="large" color="#0b1220" />
      </View>
    );
  }

  if (active === 'login') {
    return <Login onNavigate={handleNavigate} />;
  }

  if (active === 'register') {
    return <Register onNavigate={handleNavigate} />;
  }

  if (active === 'shop') {
    return (
      <ShopScreen
        active={active}
        cartCount={cartCount}
        onNavigate={handleNavigate}
      />
    );
  }

  if (active === 'cart') {
    return (
      <CartScreen
        active={active}
        cartCount={cartCount}
        onNavigate={handleNavigate}
      />
    );
  }

  if (active === 'admin') {
    return (
      <AdminScreen
        active={active}
        cartCount={cartCount}
        onNavigate={handleNavigate}
      />
    );
  }

  if (active === 'profile') {
    return (
      <ProfileScreen
        active={active}
        cartCount={cartCount}
        onNavigate={handleNavigate}
      />
    );
  }

  return (
    <HomeScreen
      active={active}
      cartCount={cartCount}
      onNavigate={handleNavigate}
    />
  );
}

const styles = StyleSheet.create({
  loader: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#ffffff',
  },
});
