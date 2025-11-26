import type { CapacitorConfig } from '@capacitor/cli';

const config: CapacitorConfig = {
  appId: 'com.example.helloworld',
  appName: 'CapacitorHelloWorld',
  webDir: 'dist',
  server: {
    url: 'http://10.0.2.2:3000', // Android 模拟器访问宿主机 localhost
    cleartext: true
  }
};

export default config;
