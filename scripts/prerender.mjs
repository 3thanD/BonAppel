// Runs after `vite build`: writes the page's real HTML into dist/index.html, so search
// engines and link previews can read it without running JavaScript, and adds the sitemap.
import { readFileSync, rmSync, writeFileSync } from 'node:fs';
import { html } from '../dist-ssr/prerender.js';

const page = readFileSync('dist/index.html', 'utf8');
const empty = '<div id="root"></div>';
if (!page.includes(empty)) throw new Error('dist/index.html has no empty #root to fill');
writeFileSync('dist/index.html', page.replace(empty, () => `<div id="root">${html()}</div>`));

const today = new Date().toISOString().slice(0, 10);
writeFileSync('dist/sitemap.xml', `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  <url><loc>https://bonappel.com/</loc><lastmod>${today}</lastmod></url>
</urlset>
`);
rmSync('dist-ssr', { recursive: true });
