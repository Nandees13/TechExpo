import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react()],
  optimizeDeps: {
    exclude: ['lucide-react'],
  },
  server: {
    host: true,   // or '0.0.0.0' → makes the dev server accessible in LAN
    port: 5173,   // default port (you can change if needed)
  },
});
