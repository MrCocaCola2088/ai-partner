import {readFileSync, writeFileSync} from 'node:fs';

const site = 'https://ai-partner.website';
const lastmod = '2026-12-27';

function slugs(file) {
  const text = readFileSync(new URL(file, import.meta.url), 'utf8');
  return [...text.matchAll(/slug: '([^']+)'/g)].map((match) => match[1]);
}

const blogSlugs = [
  ...slugs('../lib/blog-posts-a.ts'),
  ...slugs('../lib/blog-posts-b.ts'),
  ...slugs('../lib/blog-posts-c.ts'),
  ...slugs('../lib/blog-posts-d.ts'),
];
const landingSlugs = slugs('../lib/landings.ts');

const esPages = [
  ['/', '1.0'],
  ['/socio-de-ia-bolivia', '0.9'],
  ['/ai-partner-bolivia', '0.9'],
  ['/precios', '0.9'],
  ['/diagnostico', '0.9'],
  ...landingSlugs.map((slug) => [`/${slug}`, '0.8']),
  ['/blog', '0.7'],
  ['/tecnologias', '0.6'],
  ...blogSlugs.map((slug) => [`/blog/${slug}`, '0.6']),
  ['/privacidad', '0.3'],
];

function publicPath(path) {
  if (path === '/') return '/';
  return path.endsWith('/') ? path : `${path}/`;
}

function englishPath(path) {
  if (path === '/') return '/en/';
  if (path === '/privacidad') return '/en/privacy/';
  return `/en${publicPath(path)}`;
}

const urls = esPages.flatMap(([path, priority]) => [
  {loc: `${site}${publicPath(path)}`, priority},
  {loc: `${site}${englishPath(path)}`, priority: '0.4'},
]);

const body = urls
  .map(
    (url) =>
      `  <url><loc>${url.loc}</loc><lastmod>${lastmod}</lastmod><priority>${url.priority}</priority></url>`
  )
  .join('\n');

const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${body}
</urlset>
`;

writeFileSync(new URL('../public/sitemap.xml', import.meta.url), xml);

const known = {
  pages: esPages.map(([path]) => path).filter((path) => path !== '/' && !path.startsWith('/blog/')),
  blogSlugs,
};
writeFileSync(new URL('../lib/known-paths.json', import.meta.url), JSON.stringify(known, null, 2) + '\n');
console.log(`Wrote ${urls.length} sitemap URLs (${blogSlugs.length} articles, ${landingSlugs.length} landing pages).`);
