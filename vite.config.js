import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// The site is served from the root of varunthefalcon.github.io. `npm run
// deploy` builds into build/ and publishes it to the gh-pages branch.
export default defineConfig({
  plugins: [react()],
  build: { outDir: 'build' },
});
