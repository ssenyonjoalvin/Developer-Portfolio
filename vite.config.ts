import { defineConfig, loadEnv, type Plugin } from 'vite';
import react from '@vitejs/plugin-react';

/**
 * SEO + hosting helpers that depend on env vars:
 * - SITE_URL set   -> canonical, og:url, absolute og:image, sitemap.xml, robots.txt with Sitemap line
 * - SITE_URL empty -> relative og:image, robots.txt without Sitemap line, no sitemap
 * - Always writes 404.html (copy of index.html) so deep links work on GitHub Pages.
 */
function siteMeta(siteUrl: string, base: string): Plugin {
  const url = siteUrl.replace(/\/$/, '');
  const routes = [
    '',
    'projects/ai-query-engine',
    'projects/tarto-cakes',
  ];
  return {
    name: 'site-meta',
    transformIndexHtml(html) {
      const ogImage = url ? `${url}${base}og-image.png` : `${base}og-image.png`;
      let tags = `<meta property="og:image" content="${ogImage}" />\n    <meta name="twitter:image" content="${ogImage}" />`;
      if (url) {
        tags += `\n    <link rel="canonical" href="${url}${base}" />\n    <meta property="og:url" content="${url}${base}" />`;
      }
      return html.replace('<!--site-meta-->', tags);
    },
    generateBundle: {
      // Run after Vite has emitted index.html so it can be copied to 404.html.
      order: 'post',
      handler(_, bundle) {
        const robots = ['User-agent: *', 'Allow: /'];
        if (url) {
          robots.push(`Sitemap: ${url}${base}sitemap.xml`);
          const entries = routes.map((r) => `  <url><loc>${url}${base}${r}</loc></url>`).join('\n');
          this.emitFile({
            type: 'asset',
            fileName: 'sitemap.xml',
            source: `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${entries}\n</urlset>\n`,
          });
        }
        this.emitFile({ type: 'asset', fileName: 'robots.txt', source: robots.join('\n') + '\n' });
        const index = bundle['index.html'];
        if (index && index.type === 'asset') {
          this.emitFile({ type: 'asset', fileName: '404.html', source: index.source });
        }
      },
    },
  };
}

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), '');
  const base = env.VITE_BASE || '/';
  return {
    base,
    plugins: [react(), siteMeta(env.SITE_URL || '', base)],
    build: {
      target: 'es2022',
      rollupOptions: {
        output: {
          manualChunks(id) {
            if (id.includes('node_modules/framer-motion') || id.includes('node_modules/motion-')) {
              return 'motion';
            }
            if (id.includes('node_modules/react') || id.includes('node_modules/scheduler')) {
              return 'react';
            }
          },
        },
      },
    },
  };
});
