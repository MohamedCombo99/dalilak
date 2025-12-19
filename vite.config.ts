import path from 'path';
import { defineConfig, loadEnv } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig(({ mode }) => {
  // تحميل المتغيرات البيئية التي تبدأ بـ VITE_
  const env = loadEnv(mode, process.cwd(), 'VITE_');

  return {
    server: {
      port: parseInt(env.VITE_PORT || '3000'),
      host: '0.0.0.0', // مهم لـ Railway والنشر
    },
    preview: {
      port: parseInt(env.VITE_PORT || '3000'),
      host: '0.0.0.0', // مهم لـ Railway عند تشغيل preview
    },
    plugins: [react()],
    resolve: {
      alias: {
        '@': path.resolve(__dirname, '.'),
      }
    },
    // تأكد من أن المتغيرات البيئية متاحة في المتصفح
    define: {
      'import.meta.env.VITE_API_KEY': JSON.stringify(env.VITE_API_KEY || ''),
    }
  };
});
