import React, { useEffect, useState } from 'react';
import { StyleSheet, Text, View, ScrollView, SafeAreaView } from 'react-native';
import { checkDeviceCapability } from './Modules/LiDarScanner/Index';

export default function App() {
  const [hasLiDAR, setHasLiDAR] = useState<boolean | null>(null);

  useEffect(() => {
    async function checkCapability() {
      try {
        const result = await checkDeviceCapability();
        setHasLiDAR(result);
      } catch (e) {
        console.error("Failed to check LiDAR capability", e);
        setHasLiDAR(false);
      }
    }
    checkCapability();
  }, []);

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView contentContainerStyle={styles.scrollContent}>
        <Text style={styles.title}>VisualPanel VisualSystem</Text>

        {/* Admin Portal Section - Always Visible */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Admin Portal</Text>
          <Text style={styles.description}>
            Manage your inventory, view sales data, and update store settings from this unified dashboard.
          </Text>
          <View style={styles.card}>
            <Text style={styles.cardText}>Total Listings: 124</Text>
            <Text style={styles.cardText}>Active Promotions: 3</Text>
          </View>
        </View>

        {/* LiDAR Scanner Section - Conditionally Visible */}
        {hasLiDAR === true && (
          <View style={[styles.section, styles.lidarSection]}>
            <Text style={styles.sectionTitle}>LiDAR Scanner</Text>
            <Text style={styles.description}>
              Native LiDAR hardware detected. You can now perform high-precision 3D scans of your products.
            </Text>
            <View style={styles.scanButton}>
              <Text style={styles.scanButtonText}>Start 3D Scan</Text>
            </View>
          </View>
        )}

        {hasLiDAR === false && (
          <View style={styles.section}>
            <Text style={styles.infoText}>
              LiDAR Scanning is not available on this device/platform. Using standard image upload mode.
            </Text>
          </View>
        )}

        {hasLiDAR === null && (
          <Text style={styles.infoText}>Checking device capabilities...</Text>
        )}
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#0f172a',
  },
  scrollContent: {
    padding: 24,
  },
  title: {
    fontSize: 32,
    fontWeight: 'bold',
    color: '#f8fafc',
    marginBottom: 32,
    textAlign: 'center',
  },
  section: {
    backgroundColor: '#1e293b',
    borderRadius: 16,
    padding: 20,
    marginBottom: 24,
    borderWidth: 1,
    borderColor: '#334155',
  },
  lidarSection: {
    borderColor: '#3b82f6',
    borderWidth: 2,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: '600',
    color: '#3b82f6',
    marginBottom: 12,
  },
  description: {
    fontSize: 16,
    color: '#94a3b8',
    lineHeight: 24,
    marginBottom: 16,
  },
  card: {
    backgroundColor: '#0f172a',
    borderRadius: 8,
    padding: 16,
  },
  cardText: {
    color: '#cbd5e1',
    fontSize: 14,
    marginBottom: 4,
  },
  scanButton: {
    backgroundColor: '#3b82f6',
    borderRadius: 8,
    padding: 16,
    alignItems: 'center',
  },
  scanButtonText: {
    color: '#ffffff',
    fontWeight: 'bold',
    fontSize: 16,
  },
  infoText: {
    color: '#64748b',
    textAlign: 'center',
    fontStyle: 'italic',
  }
});
