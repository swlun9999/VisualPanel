import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { Colors, Typography, Spacing } from '../theme/DesignSystem';

export const InventoryView = () => {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Inventory Management</Text>
      <View style={styles.placeholderCard}>
        <Text style={styles.placeholderText}>Manage your stock and product details here.</Text>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  title: {
    ...Typography.h1,
    color: Colors.text.primary,
    marginBottom: Spacing.xl,
  },
  placeholderCard: {
    height: 300,
    borderWidth: 2,
    borderStyle: 'dashed',
    borderColor: Colors.border,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
    padding: Spacing.xl,
  },
  placeholderText: {
    ...Typography.body,
    color: Colors.text.muted,
    textAlign: 'center',
  },
});
