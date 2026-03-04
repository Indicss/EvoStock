import React from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  SafeAreaView,
} from 'react-native';
import { NavKey } from '../types/navigation';

type Props = {
  onNavigate: (key: NavKey) => void;
};

const Login = ({ onNavigate }: Props) => {
  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.content}>
        <View style={styles.card}>
          <Text style={styles.title}>EvoStock</Text>
          <Text style={styles.subtitle}>Autentificare</Text>

          <TextInput
            style={styles.input}
            placeholder="Email"
            placeholderTextColor="#94a3b8"
            keyboardType="email-address"
            autoCapitalize="none"
          />

          <TextInput
            style={styles.input}
            placeholder="Parolă"
            placeholderTextColor="#94a3b8"
            secureTextEntry
          />

          <TouchableOpacity
            style={styles.button}
            onPress={() => onNavigate('home')}
            activeOpacity={0.85}
          >
            <Text style={styles.buttonText}>Loghează-te</Text>
          </TouchableOpacity>

          <TouchableOpacity
            onPress={() => onNavigate('register')}
            activeOpacity={0.85}
          >
            <Text style={styles.linkText}>Nu ai un cont? Înregistrează-te</Text>
          </TouchableOpacity>
        </View>
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  // fundal app
  container: {
    flex: 1,
    backgroundColor: '#0b1220',
  },

  content: {
    flex: 1,
    justifyContent: 'center',
    padding: 20,
  },

  // card central (ca în stilul vostru)
  card: {
    backgroundColor: '#0f172a',
    borderWidth: 1,
    borderColor: '#1f2a44',
    borderRadius: 18,
    padding: 22,
  },

  title: {
    fontSize: 30,
    fontWeight: '800',
    textAlign: 'center',
    color: '#ffffff',
    letterSpacing: 0.5,
  },

  subtitle: {
    marginTop: 6,
    marginBottom: 18,
    textAlign: 'center',
    color: '#94a3b8',
    fontWeight: '600',
  },

  input: {
    borderWidth: 1,
    borderColor: '#1f2a44',
    backgroundColor: '#0b1220',
    paddingVertical: 12,
    paddingHorizontal: 14,
    borderRadius: 14,
    marginBottom: 12,
    color: '#ffffff',
    fontWeight: '600',
  },

  button: {
    backgroundColor: '#38bdf8',
    paddingVertical: 13,
    borderRadius: 14,
    alignItems: 'center',
    marginTop: 8,
  },

  buttonText: {
    color: '#07101f',
    fontWeight: '900',
    fontSize: 16,
  },

  linkText: {
    marginTop: 16,
    color: '#93c5fd',
    textAlign: 'center',
    fontWeight: '700',
  },
});

export default Login;
