import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// Ajuste `base` para o nome do seu repositório no GitHub Pages (ex: '/cloudxp/')
export default defineConfig({
  plugins: [react()],
  base: '/cloudxp/',
});
