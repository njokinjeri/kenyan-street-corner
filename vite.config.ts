import { defineConfig } from 'vite';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig({
  base: '/kenyan-street-corner/',
  plugins: [tailwindcss()]
});
