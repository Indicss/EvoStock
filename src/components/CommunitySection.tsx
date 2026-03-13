import React from 'react';
import { View, Text, StyleSheet, Pressable } from 'react-native';

export default function CommunitySection() {
  return (
    <View style={styles.wrapper}>
      <View style={styles.card}>
        <Text style={styles.title}>Alătură-te comunității EvoStock</Text>

        <Text style={styles.subtitle}>
          Obțineți acces exclusiv la lansări noi, oferte speciale și știri
          despre cultura adidașilor
        </Text>

        <Pressable
          onPress={() => {
            // TODO: aici vei deschide un modal / navigare / link
            console.log('Sign Up Now');
          }}
          style={({ pressed }) => [
            styles.button,
            pressed && styles.buttonPressed,
          ]}
        >
          <Text style={styles.buttonText}>Înregistrează-te acum</Text>
        </Pressable>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  wrapper: {
    paddingVertical: 80,
    paddingHorizontal: 24,
    backgroundColor: 'transparent',
  },

  card: {
    alignSelf: 'center',
    width: '100%',
    maxWidth: 1100,
    borderRadius: 24,
    paddingVertical: 56,
    paddingHorizontal: 24,

    backgroundColor: '#0b1220',
  },

  title: {
    textAlign: 'center',
    color: '#ffffff',
    fontSize: 42,
    fontWeight: '800',
    letterSpacing: -0.5,
    marginBottom: 12,
  },

  subtitle: {
    textAlign: 'center',
    color: 'rgba(255,255,255,0.72)',
    fontSize: 16,
    lineHeight: 24,
    maxWidth: 720,
    alignSelf: 'center',
    marginBottom: 22,
  },

  button: {
    alignSelf: 'center',
    borderRadius: 12,
    paddingVertical: 12,
    paddingHorizontal: 18,
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.35)',
  },

  buttonPressed: {
    opacity: 0.85,
    transform: [{ scale: 0.98 }],
  },

  buttonText: {
    color: '#ffffff',
    fontSize: 14,
    fontWeight: '700',
  },
});
