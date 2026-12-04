// @ts-check
import { defineConfig } from 'astro/config';

// Static single-page site. `astro build` writes everything to dist/,
// which is the only folder Cloudflare Workers serves (see wrangler.jsonc).
export default defineConfig({
  site: 'https://intunes.it',
  trailingSlash: 'ignore',
  build: {
    // One small page: inline the CSS so there is no render-blocking request.
    inlineStylesheets: 'always',
  },
});
