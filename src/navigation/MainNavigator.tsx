import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { AdminLayout } from '../components/layout/AdminLayout';
import { DashboardView } from '../views/DashboardView';
import { InventoryView } from '../views/InventoryView';
import { ScannerView } from '../views/ScannerView';
import { SettingsView } from '../views/SettingsView';

const Stack = createNativeStackNavigator();

export const MainNavigator = ({ activeRouteName }: { activeRouteName: string }) => {
  return (
    <AdminLayout activeRouteName={activeRouteName}>
      <Stack.Navigator 
        screenOptions={{ 
          headerShown: false,
          animation: 'fade', // Smooth transition for web-like feel
          contentStyle: { backgroundColor: 'transparent' }
        }}
      >
        <Stack.Screen name="Dashboard" component={DashboardView} />
        <Stack.Screen name="Inventory" component={InventoryView} />
        <Stack.Screen name="Scanner" component={ScannerView} />
        <Stack.Screen name="Settings" component={SettingsView} />
      </Stack.Navigator>
    </AdminLayout>
  );
};
