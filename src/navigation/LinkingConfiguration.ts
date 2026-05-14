import { LinkingOptions } from '@react-navigation/native';
import * as Linking from 'expo-linking';

export const LinkingConfiguration: LinkingOptions<any> = {
  prefixes: [Linking.createURL('/')],
  config: {
    screens: {
      Dashboard: 'dashboard',
      Inventory: 'inventory',
      Scanner: 'scanner',
      Settings: 'settings',
    },
  },
};
