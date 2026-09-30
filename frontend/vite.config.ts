import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig(({ mode }) => ({
  plugins: [react()],
  server: {
    port: mode === 'test' ? 45173 : 5173,
    strictPort: true,
    proxy: { '/api': `http://127.0.0.1:${mode === 'test' ? 43001 : 3001}` }
  }
}));
