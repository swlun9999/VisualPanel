import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, useWindowDimensions } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { Colors, Spacing, Typography } from '../../theme/DesignSystem';

interface SidebarProps {
  isCollapsed: boolean;
  onToggle: () => void;
  activeRouteName: string;
}

const NAV_ITEMS = [
  { id: 'Dashboard', label: 'Dashboard', icon: '📊' },
  { id: 'Inventory', label: 'Inventory', icon: '📦' },
  { id: 'Scanner', label: 'Scanner', icon: '📷' },
  { id: 'Settings', label: 'Settings', icon: '⚙️' },
];

export const Sidebar: React.FC<SidebarProps> = ({ isCollapsed, onToggle, activeRouteName }) => {
  const { width } = useWindowDimensions();
  const navigation = useNavigation<any>();
  
  const isMobile = width < 768;
  
  const sidebarWidth = isCollapsed ? 80 : 240;

  if (isMobile && isCollapsed) {
    return null;
  }

  const handleNavigate = (routeName: string) => {
    navigation.navigate(routeName);
    if (isMobile) {
      onToggle(); // Auto-close on mobile after navigation
    }
  };

  return (
    <View style={[styles.container, { width: sidebarWidth }, isMobile && styles.mobileOverlay]}>
      <View style={styles.header}>
        {!isCollapsed && <Text style={styles.logoText}>VisualPanel</Text>}
        <TouchableOpacity onPress={onToggle} style={styles.toggleBtn}>
          <Text style={styles.toggleIcon}>{isCollapsed ? '→' : '←'}</Text>
        </TouchableOpacity>
      </View>

      <View style={styles.navContainer}>
        {NAV_ITEMS.map((item) => {
          const isActive = activeRouteName === item.id;
          return (
            <TouchableOpacity 
              key={item.id} 
              style={[styles.navItem, isActive && styles.navItemActive]}
              onPress={() => handleNavigate(item.id)}
            >
              <Text style={[styles.itemIcon, isActive && styles.itemIconActive]}>{item.icon}</Text>
              {!isCollapsed && (
                <Text style={[styles.itemLabel, isActive && styles.itemLabelActive]}>
                  {item.label}
                </Text>
              )}
            </TouchableOpacity>
          );
        })}
      </View>

      <View style={styles.footer}>
        {!isCollapsed && (
          <View style={styles.userProfile}>
            <View style={styles.avatarPlaceholder} />
            <View>
              <Text style={styles.userName}>Admin User</Text>
              <Text style={styles.userRole}>Store Owner</Text>
            </View>
          </View>
        )}
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    height: '100%',
    backgroundColor: Colors.sidebar,
    borderRightWidth: 1,
    borderRightColor: Colors.border,
    paddingVertical: Spacing.lg,
    zIndex: 100,
  },
  mobileOverlay: {
    position: 'absolute',
    left: 0,
    top: 0,
    bottom: 0,
    backgroundColor: Colors.surface,
    shadowColor: '#000',
    shadowOffset: { width: 2, height: 0 },
    shadowOpacity: 0.1,
    shadowRadius: 10,
    elevation: 5,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: Spacing.md,
    marginBottom: Spacing.xxl,
    height: 40,
  },
  logoText: {
    ...Typography.h2,
    color: Colors.primary,
  },
  toggleBtn: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: Colors.background,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
    borderColor: Colors.border,
  },
  toggleIcon: {
    fontSize: 14,
    color: Colors.primary,
  },
  navContainer: {
    flex: 1,
    paddingHorizontal: Spacing.sm,
  },
  navItem: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: Spacing.md,
    borderRadius: 8,
    marginBottom: Spacing.xs,
  },
  navItemActive: {
    backgroundColor: Colors.primary + '10', // Subtly highlighted
  },
  itemIcon: {
    fontSize: 20,
    width: 24,
    textAlign: 'center',
  },
  itemIconActive: {
    opacity: 1,
  },
  itemLabel: {
    ...Typography.navItem,
    color: Colors.text.secondary,
    marginLeft: Spacing.md,
  },
  itemLabelActive: {
    color: Colors.primary,
    fontWeight: '600',
  },
  footer: {
    paddingHorizontal: Spacing.md,
    borderTopWidth: 1,
    borderTopColor: Colors.border,
    paddingTop: Spacing.lg,
  },
  userProfile: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  avatarPlaceholder: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: Colors.background,
    marginRight: Spacing.sm,
    borderWidth: 1,
    borderColor: Colors.border,
  },
  userName: {
    fontSize: 14,
    fontWeight: '600',
    color: Colors.text.primary,
  },
  userRole: {
    ...Typography.caption,
    color: Colors.text.muted,
  },
});
