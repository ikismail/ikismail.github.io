// @ts-check
import { defineConfig } from 'astro/config';
import mdx from '@astrojs/mdx';
import sitemap from '@astrojs/sitemap';

// Served from the user-site root, https://ikismail.github.io/.
export default defineConfig({
  site: 'https://ikismail.github.io',
  trailingSlash: 'ignore',
  integrations: [
    mdx(),
    sitemap({ filter: (page) => !page.includes('/admin') }),
  ],
  image: { responsiveStyles: true },
});
