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

const Register = ({ onNavigate }: Props) => {
  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.content}>
        <View style={styles.card}>
          <Text style={styles.title}>Cont Nou</Text>
          <Text style={styles.subtitle}>Creează un cont pentru EvoStock</Text>

          <TextInput
            style={styles.input}
            placeholder="Nume complet"
            placeholderTextColor="#94a3b8"
          />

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
            style={[styles.button, styles.buttonGreen]}
            onPress={() => onNavigate('home')}
            activeOpacity={0.85}
          >
            <Text style={styles.buttonText}>Creează Cont</Text>
          </TouchableOpacity>

          <TouchableOpacity
            onPress={() => onNavigate('login')}
            activeOpacity={0.85}
          >
            <Text style={styles.linkText}>Ai deja cont? Loghează-te</Text>
          </TouchableOpacity>
        </View>
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#0b1220',
  },

  content: {
    flex: 1,
    justifyContent: 'center',
    padding: 20,
  },

  card: {
    backgroundColor: '#0f172a',
    borderWidth: 1,
    borderColor: '#1f2a44',
    borderRadius: 18,
    padding: 22,
  },

  title: {
    fontSize: 28,
    fontWeight: '800',
    marginBottom: 6,
    textAlign: 'center',
    color: '#ffffff',
  },

  subtitle: {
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
    paddingVertical: 13,
    borderRadius: 14,
    alignItems: 'center',
    marginTop: 8,
  },

  buttonGreen: {
    backgroundColor: '#34d399',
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

export default Register;
