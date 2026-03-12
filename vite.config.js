import { defineConfig } from 'vite';

export default defineConfig({
  // For GitHub Pages: set base to '/<repo-name>/'
  // For Vercel: leave as '/'
  // Change this if deploying to GitHub Pages with a repo name
  base: '/',

  build: {
    outDir: 'dist',
    assetsDir: 'assets',
  },
});
