import { requireNativeModule } from 'expo-modules-core';

// It will load the native module on native platforms and fall back to the web implementation on web.
export default requireNativeModule('LiDarScannerModule');
