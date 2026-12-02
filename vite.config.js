import { defineConfig } from 'vite';

// Local development uses '/'; GitHub Pages serves the app below its repository path.
export default defineConfig({
  base: process.env.GITHUB_PAGES === 'true' ? '/Project-correlation-regression-lab/' : '/',
});
