import { defineConfig } from 'vite';
import { resolve } from 'node:path';

// Rewrites /price-guide and /guide-price to /price-guide.html in dev and preview,
// so Page 2 works in Bolt's preview the same way it does on Cloudflare.
function cleanUrls() {
  const rewrite = (req, _res, next) => {
    const [path, query] = req.url.split('?');
    const clean = path.replace(/\/+$/, '');
    if (clean === '/price-guide' || clean === '/guide-price') {
      req.url = '/price-guide.html' + (query ? `?${query}` : '');
    }
    next();
  };
  return {
    name: 'clean-urls',
    configureServer(server) {
      server.middlewares.use(rewrite);
    },
    configurePreviewServer(server) {
      server.middlewares.use(rewrite);
    },
  };
}

export default defineConfig({
  plugins: [cleanUrls()],
  publicDir: false,
  build: {
    outDir: 'dist',
    emptyOutDir: true,
    rollupOptions: {
      input: {
        index: resolve(__dirname, 'index.html'),
        'price-guide': resolve(__dirname, 'price-guide.html'),
        'guide-price': resolve(__dirname, 'guide-price.html'),
        404: resolve(__dirname, '404.html'),
      },
    },
  },
});
