import react from '@vitejs/plugin-react';
import {defineConfig} from 'vite';
import svgr from 'vite-plugin-svgr';

export default defineConfig({
  base: './',
  plugins: [react(), svgr()],
  resolve: {dedupe: ['react', 'react-dom']},
  build: {
    outDir: 'docs',
    sourcemap: false,
  },
});
