export default {
  async checkDeviceCapability(): Promise<boolean> {
    // Web implementation always returns false as it lacks native LiDAR access
    return false;
  },
};
