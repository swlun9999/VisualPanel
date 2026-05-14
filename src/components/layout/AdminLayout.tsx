import React, { useState, useEffect } from 'react';
import { View, StyleSheet, useWindowDimensions, SafeAreaView, TouchableOpacity, Text } from 'react-native';
import { Sidebar } from './Sidebar';
import { Colors, Spacing } from '../../theme/DesignSystem';

interface AdminLayoutProps {
  children: React.ReactNode;
  activeRouteName: string;
}

export const AdminLayout: React.FC<AdminLayoutProps> = ({ children, activeRouteName }) => {
  const { width } = useWindowDimensions();
  const isMobile = width < 768;
  
  const [isCollapsed, setIsCollapsed] = useState(isMobile);

  // Auto-collapse on mobile when dimension changes
  useEffect(() => {
    if (isMobile) {
      setIsCollapsed(true);
    } else {
      setIsCollapsed(false);
    }
  }, [isMobile]);

  const toggleSidebar = () => {
    setIsCollapsed(!isCollapsed);
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <View style={styles.container}>
        <Sidebar 
          isCollapsed={isCollapsed} 
          onToggle={toggleSidebar} 
          activeRouteName={activeRouteName}
        />
        
        <View style={styles.contentContainer}>
          {isMobile && isCollapsed && (
            <TouchableOpacity style={styles.mobileMenuTrigger} onPress={toggleSidebar}>
              <Text style={styles.menuIcon}>☰</Text>
            </TouchableOpacity>
          )}
          
          <View style={styles.mainContent}>
            {children}
          </View>
        </View>
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: Colors.background,
  },
  container: {
    flex: 1,
    flexDirection: 'row',
  },
  contentContainer: {
    flex: 1,
    backgroundColor: Colors.background,
  },
  mainContent: {
    flex: 1,
    padding: Spacing.xl,
  },
  mobileMenuTrigger: {
    position: 'absolute',
    top: Spacing.md,
    left: Spacing.md,
    zIndex: 50,
    width: 40,
    height: 40,
    borderRadius: 8,
    backgroundColor: Colors.surface,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
    borderColor: Colors.border,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 4,
    elevation: 2,
  },
  menuIcon: {
    fontSize: 20,
    color: Colors.primary,
  },
});
