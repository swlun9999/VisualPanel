import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { Colors, Typography, Spacing } from '../theme/DesignSystem';

export const ScannerView = () => {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>3D Scanner</Text>
      <View style={styles.placeholderCard}>
        <Text style={styles.placeholderText}>LiDAR Scanning interface will be initialized here on compatible devices.</Text>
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
    height: 400,
    backgroundColor: '#000', // Dark camera-like preview area
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
    padding: Spacing.xl,
  },
  placeholderText: {
    ...Typography.body,
    color: '#FFF',
    textAlign: 'center',
  },
});
