import { defineConfig } from 'astro/config';

// Static output, no adapter needed — deployed as a static site (Netlify).
export default defineConfig({
  output: 'static',
  site: 'https://catalog-of-complexity.netlify.app',
  // Astro 7 changed the default to 'jsx', which strips whitespace between
  // inline elements; keep the v5/v6 behaviour so rendered text is unchanged.
  compressHTML: true,
});
