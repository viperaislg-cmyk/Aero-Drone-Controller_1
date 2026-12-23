
import type { CapacitorConfig } from '@capacitor/cli';

const config: CapacitorConfig = {
  appId: 'com.aero.dronecontroller',
  appName: 'AERO Drone Controller',
  webDir: 'dist',
  bundledWebRuntime: false,

  android: {
    allowMixedContent: true
  }
};

export default config;
