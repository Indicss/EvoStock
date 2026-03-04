import React from 'react';
import { View, StyleSheet, ViewProps } from 'react-native';
import { spacing } from '../theme/spacing';

type Props = ViewProps & { children: React.ReactNode };

export default function Container({ children, style, ...rest }: Props) {
  return (
    <View style={[styles.container, style]} {...rest}>
      {children}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: spacing.lg,
  },
});
