import { defineConfig } from 'astro/config';
import tailwind from '@astrojs/tailwind';

// https://astro.build/config
export default defineConfig({
  integrations: [tailwind()],
  // GitHub Pages configuration
  // Replace 'https://<username>.github.io' with your site's URL
  // Replace '/<repository-name>' with your repository name (e.g., '/science-conference-2025')
  site: 'https://A-TOZAK.github.io',
  base: '/test-science-1129',
});