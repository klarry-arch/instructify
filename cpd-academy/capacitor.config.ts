import type { CapacitorConfig } from '@capacitor/cli';

const config: CapacitorConfig = {
  appId: 'ke.co.instructify.cpdacademy',
  appName: 'Instructify CPD Academy',
  webDir: 'dist',
  android: {
    backgroundColor: '#0D306F',
    allowMixedContent: false,
  },
  server: {
    androidScheme: 'https',
  },
};

export default config;
