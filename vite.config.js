import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// Served from https://alexpanmksg.github.io/PY-Cheatsheet/ (a GitHub Pages
// project site), so every asset URL is prefixed with /PY-Cheatsheet/.
// If the repo is renamed or moved to a custom domain, change `base` to match.
export default defineConfig({
  base: '/PY-Cheatsheet/',
  plugins: [react()],
  // CodeMirror is most of the bundle; one ~200 kB gzip chunk is fine for this site.
  build: { chunkSizeWarningLimit: 800 },
  test: {
    environment: 'node',
    include: ['src/**/*.test.js'],
  },
});
