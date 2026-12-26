import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  base: process.env.VITE_BASE || './',
  plugins: [react()],
  build: {
    outDir: 'dist',
    assetsDir: 'assets',
    sourcemap: false,
    rollupOptions: {
      output: {
        manualChunks: {
          vendor: ['react', 'react-dom', 'react-router-dom', 'lucide-react'],
          games: [
            './src/data/games/arcadeAndNintendo.ts',
            './src/data/games/japaneseActionRpg.ts',
            './src/data/games/westernAndRockstar.ts',
            './src/data/games/modernAndIndie.ts',
          ],
          academies: [
            './src/data/history.ts',
            './src/data/companies.ts',
            './src/data/creators.ts',
            './src/data/genres.ts',
            './src/data/designArt.ts',
            './src/data/hardware.ts',
            './src/data/industry.ts',
            './src/data/caseStudies.ts',
            './src/data/videos.ts',
          ],
        },
      },
    },
  },
});
