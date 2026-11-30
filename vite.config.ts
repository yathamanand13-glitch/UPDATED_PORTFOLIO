import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import fs from 'fs';
import path from 'path';
import {defineConfig} from 'vite';

export default defineConfig(() => {
  return {
    plugins: [
      react(),
      tailwindcss(),
      // Copies src/assets into dist/ so root-relative URLs like
      // "/src/assets/images/..." (e.g. generate_image output) still resolve
      // in production builds. Do not remove.
      {
        name: 'copy-unbundled-src-assets',
        apply: 'build',
        closeBundle(error?: Error): void {
          if (error) {
            return;
          }
          const distDir = path.resolve(__dirname, 'dist');
          const srcAssets = path.resolve(__dirname, 'src/assets');
          const distAssets = path.resolve(distDir, 'src/assets');
          if (fs.existsSync(distDir) && fs.existsSync(srcAssets)) {
            fs.cpSync(srcAssets, distAssets, {recursive: true, force: true});
          }

          const rawSiteUrl = (process.env.VITE_SITE_URL || '').trim();
          if (rawSiteUrl && fs.existsSync(distDir)) {
            try {
              const parsed = new URL(rawSiteUrl);
              if (parsed.protocol === 'http:' || parsed.protocol === 'https:') {
                const origin = parsed.origin;
                const sitemapXml = [
                  '<?xml version="1.0" encoding="UTF-8"?>',
                  '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
                  '  <url>',
                  `    <loc>${origin}/</loc>`,
                  '    <changefreq>monthly</changefreq>',
                  '    <priority>1.0</priority>',
                  '  </url>',
                  '</urlset>',
                  '',
                ].join('\n');
                fs.writeFileSync(path.join(distDir, 'sitemap.xml'), sitemapXml, 'utf8');

                const robotsPath = path.join(distDir, 'robots.txt');
                const existingRobots = fs.existsSync(robotsPath)
                  ? fs.readFileSync(robotsPath, 'utf8').trimEnd()
                  : 'User-agent: *\nAllow: /';
                if (!existingRobots.includes('Sitemap:')) {
                  fs.writeFileSync(
                    robotsPath,
                    `${existingRobots}\nSitemap: ${origin}/sitemap.xml\n`,
                    'utf8',
                  );
                }
              }
            } catch {
              // Ignore invalid VITE_SITE_URL values
            }
          }
        },
      },
    ],
    build: {
      rollupOptions: {
        output: {
          manualChunks(id) {
            if (id.includes('node_modules/react-dom') || id.includes('node_modules/react/')) {
              return 'react';
            }
            if (id.includes('node_modules/motion')) {
              return 'motion';
            }
            if (id.includes('node_modules/lucide-react')) {
              return 'icons';
            }
            return undefined;
          },
        },
      },
    },
    resolve: {
      alias: {
        '@': path.resolve(__dirname, '.'),
      },
    },
    server: {
      // HMR is disabled in AI Studio via DISABLE_HMR env var.
      // Do not modify—file watching is disabled to prevent flickering during agent edits.
      hmr: process.env.DISABLE_HMR !== 'true',
      // Disable file watching when DISABLE_HMR is true to save CPU during agent edits.
      watch: process.env.DISABLE_HMR === 'true' ? null : {},
    },
  };
});
