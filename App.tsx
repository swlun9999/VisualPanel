import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { MainNavigator } from './src/navigation/MainNavigator';
import { LinkingConfiguration } from './src/navigation/LinkingConfiguration';
import { Colors } from './src/theme/DesignSystem';
import { StatusBar } from 'expo-status-bar';

export default function App() {
  const [activeRouteName, setActiveRouteName] = React.useState<string>('Dashboard');

  return (
    <NavigationContainer 
      linking={LinkingConfiguration}
      onStateChange={(state) => {
        if (state) {
          const route = state.routes[state.index];
          setActiveRouteName(route.name);
        }
      }}
    >
      <StatusBar style="dark" />
      <MainNavigator activeRouteName={activeRouteName} />
    </NavigationContainer>
  );
}
