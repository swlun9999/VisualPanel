import React from 'react';
import { View, Text, StyleSheet, ScrollView } from 'react-native';
import { Colors, Typography, Spacing } from '../theme/DesignSystem';

export const DashboardView = () => {
  return (
    <ScrollView showsVerticalScrollIndicator={false}>
      <View style={styles.header}>
        <Text style={styles.title}>Overview</Text>
        <Text style={styles.subtitle}>Welcome back, Admin</Text>
      </View>

      <View style={styles.statsRow}>
        <View style={styles.statCard}>
          <Text style={styles.statLabel}>Total Listings</Text>
          <Text style={styles.statValue}>124</Text>
        </View>
        <View style={styles.statCard}>
          <Text style={styles.statLabel}>Active Promotions</Text>
          <Text style={styles.statValue}>3</Text>
        </View>
        <View style={styles.statCard}>
          <Text style={styles.statLabel}>Monthly Sales</Text>
          <Text style={styles.statValue}>$12,450</Text>
        </View>
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>System Status</Text>
        <View style={styles.statusItem}>
          <View style={[styles.statusDot, { backgroundColor: Colors.status.success }]} />
          <Text style={styles.statusText}>Inventory Engine: Operational</Text>
        </View>
        <View style={styles.statusItem}>
          <View style={[styles.statusDot, { backgroundColor: Colors.status.success }]} />
          <Text style={styles.statusText}>LiDAR Hardware: Connected</Text>
        </View>
      </View>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  header: {
    marginBottom: Spacing.xl,
  },
  title: {
    ...Typography.h1,
    color: Colors.text.primary,
  },
  subtitle: {
    ...Typography.body,
    color: Colors.text.secondary,
  },
  statsRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    marginHorizontal: -Spacing.sm,
    marginBottom: Spacing.lg,
  },
  statCard: {
    flex: 1,
    minWidth: 160,
    backgroundColor: Colors.surface,
    padding: Spacing.lg,
    borderRadius: 12,
    margin: Spacing.sm,
    borderWidth: 1,
    borderColor: Colors.border,
  },
  statLabel: {
    ...Typography.caption,
    color: Colors.text.muted,
    marginBottom: Spacing.xs,
  },
  statValue: {
    ...Typography.h1,
    color: Colors.primary,
  },
  section: {
    backgroundColor: Colors.surface,
    padding: Spacing.lg,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: Colors.border,
  },
  sectionTitle: {
    ...Typography.h2,
    color: Colors.text.primary,
    marginBottom: Spacing.md,
  },
  statusItem: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: Spacing.sm,
  },
  statusDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    marginRight: Spacing.sm,
  },
  statusText: {
    ...Typography.body,
    color: Colors.text.secondary,
    fontSize: 14,
  },
});
