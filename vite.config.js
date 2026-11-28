import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// base: './' makes the built site work from any folder,
// including https://sirlab1.github.io/SATKAR..LAB/Week12/shopping-cart/
export default defineConfig({
  plugins: [react()],
  base: './',
});
