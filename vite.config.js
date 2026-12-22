import { resolve } from 'node:path';
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  base: './',
  plugins: [react()],
  build: {
    outDir: 'dist',
    emptyOutDir: true,
    rollupOptions: {
      input: {
        main: resolve(__dirname, 'index.html'),
        laundry: resolve(__dirname, 'express-waschcenter/index.html'),
        restaurant: resolve(__dirname, 'rauher-mann/index.html'),
        cinema: resolve(__dirname, 'theatiner-film/index.html'),
        bar: resolve(__dirname, 'sonderbar/index.html'),
        print: resolve(__dirname, 'copy-now/index.html'),
        gym: resolve(__dirname, 'eisen-und-atem/index.html'),
        events: resolve(__dirname, 'atelier-anlass/index.html'),
        bakery: resolve(__dirname, 'baeckerei-kornwerk/index.html'),
        pizza: resolve(__dirname, 'forno-rosso/index.html'),
        kiosk: resolve(__dirname, 'kiosk-ecke-42/index.html'),
      },
    },
  },
});
