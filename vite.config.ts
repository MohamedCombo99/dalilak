import path from 'path';
import { defineConfig, loadEnv } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), 'VITE_');

  return {
    server: {
      port: parseInt(env.VITE_PORT || '3000'),
      host: '0.0.0.0',
    },
    preview: {
      port: parseInt(env.VITE_PORT || '3000'),
      host: '0.0.0.0',
      allowedHosts: 'all', // ✅ الحل هنا
    },
    plugins: [react()],
    resolve: {
      alias: {
        '@': path.resolve(__dirname, '.'),
      }
    },
    define: {
      'import.meta.env.VITE_API_KEY': JSON.stringify(env.VITE_API_KEY || ''),
    }
  };
});
