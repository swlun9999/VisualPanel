import LiDarScannerModule from './src/LiDarScannerModule';

export async function checkDeviceCapability(): Promise<boolean> {
  return await LiDarScannerModule.checkDeviceCapability();
}
