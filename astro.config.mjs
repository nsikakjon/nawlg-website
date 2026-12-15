import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// The canonical site URL. Set SITE_URL on Vercel when the mil.ng domain goes live.
const site = process.env.SITE_URL || 'https://nawlg.army.mil.ng';

export default defineConfig({
  site,
  trailingSlash: 'ignore',
  integrations: [sitemap()],
  build: { format: 'directory' },
});
