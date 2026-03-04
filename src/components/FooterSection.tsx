import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

export default function FooterSection() {
  return (
    <View style={styles.wrapper}>
      <View style={styles.container}>
        <View style={styles.column}>
          <Text style={styles.title}>About SneakerHub</Text>
          <Text style={styles.text}>
            Your premier destination for the latest and greatest in sneaker
            culture.
          </Text>
        </View>

        <View style={styles.column}>
          <Text style={styles.title}>Shop</Text>
          <Text style={styles.link}>New Arrivals</Text>
          <Text style={styles.link}>Best Sellers</Text>
          <Text style={styles.link}>Sale</Text>
        </View>

        <View style={styles.column}>
          <Text style={styles.title}>Support</Text>
          <Text style={styles.link}>Contact Us</Text>
          <Text style={styles.link}>Shipping Info</Text>
          <Text style={styles.link}>Returns</Text>
        </View>

        <View style={styles.column}>
          <Text style={styles.title}>Follow Us</Text>
          <Text style={styles.link}>Instagram</Text>
          <Text style={styles.link}>Twitter</Text>
          <Text style={styles.link}>Facebook</Text>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  wrapper: {
    paddingVertical: 60,
    paddingHorizontal: 40,
  },

  container: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    maxWidth: 1100,
    alignSelf: 'center',
    width: '100%',
  },

  column: {
    width: 220,
  },

  title: {
    color: '#ffffff',
    fontSize: 16,
    fontWeight: '600',
    marginBottom: 16,
  },

  text: {
    color: '#9ca3af',
    fontSize: 14,
    lineHeight: 22,
  },

  link: {
    color: '#9ca3af',
    fontSize: 14,
    marginBottom: 10,
  },
});
