import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  server: {
    watch: {
      // Büyük medya dosyalarını izleme — Vite çökmesini engeller
      ignored: ['**/*.mp4', '**/*.webm', '**/*.mov', '**/*.avi', '**/*.mkv'],
    },
  },
});
