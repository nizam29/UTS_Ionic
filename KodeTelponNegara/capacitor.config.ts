import { CapacitorConfig } from '@capacitor/cli';

const config: CapacitorConfig = {
  appId: 'com.nizam.kode_negara', // PASTIKAN INI SAMA DENGAN DI CONSOLE
  appName: 'Kode Telepon',
  webDir: 'www',
  server: {
    androidScheme: 'https'
  }
};

export default config;