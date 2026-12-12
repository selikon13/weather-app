import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  build: {
    // public/ already has an assets/ folder, so keep build output separate.
    assetsDir: 'static',
  },
});
