import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import { defineConfig } from 'vite';

// Served from the root of https://ponos-os.github.io/
export default defineConfig({
  base: '/',
  plugins: [react(), tailwindcss()],
});
