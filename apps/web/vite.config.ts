import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  // Relative asset URLs support both the root site and a GitHub Pages project site.
  base: process.env.VITE_BASE_PATH ?? './',
  plugins: [react()],
});
