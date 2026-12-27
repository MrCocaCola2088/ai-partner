import {cpSync, existsSync, mkdirSync, readdirSync, readFileSync, statSync, writeFileSync} from 'node:fs';
import {dirname, join, relative} from 'node:path';
import {fileURLToPath} from 'node:url';

const outDir = join(dirname(fileURLToPath(import.meta.url)), '..', 'out');
const esDir = join(outDir, 'es');
const enDir = join(outDir, 'en');

if (!existsSync(esDir)) {
  console.error('Static export is missing out/es. The default locale cannot be published at the site root.');
  process.exit(1);
}

for (const entry of readdirSync(esDir)) {
  cpSync(join(esDir, entry), join(outDir, entry), {recursive: true});
}

function redirectPage(target) {
  const absolute = `https://ai-partner.website${target}`;
  return `<!DOCTYPE html>
<html lang="es-BO">
<head>
  <meta charset="utf-8" />
  <meta http-equiv="refresh" content="0; url=${target}" />
  <link rel="canonical" href="${absolute}" />
  <meta name="robots" content="noindex,follow" />
  <title>Redirigiendo… | AI Partner</title>
  <script>location.replace(${JSON.stringify(target)})</script>
</head>
<body>
  <p><a href="${target}">Continuar</a></p>
</body>
</html>
`;
}

function writeRedirect(dir, target) {
  mkdirSync(dir, {recursive: true});
  writeFileSync(join(dir, 'index.html'), redirectPage(target));
}

function walkHtml(dir, visit) {
  if (!existsSync(dir)) return;
  for (const entry of readdirSync(dir)) {
    const full = join(dir, entry);
    if (statSync(full).isDirectory()) {
      walkHtml(full, visit);
    } else if (entry.endsWith('.html')) {
      visit(full);
    }
  }
}

function spanishPublicPath(filePath) {
  const rel = relative(esDir, filePath).replaceAll('\\', '/');
  if (rel === 'index.html') return '/';
  if (rel.endsWith('/index.html')) return `/${rel.slice(0, -'index.html'.length)}`;
  return `/${rel}`;
}

walkHtml(esDir, (filePath) => {
  writeFileSync(filePath, redirectPage(spanishPublicPath(filePath)));
});

writeRedirect(join(outDir, 'pricing'), '/precios/');
writeRedirect(join(outDir, 'es', 'pricing'), '/precios/');
writeRedirect(join(outDir, 'en', 'pricing'), '/en/precios/');
writeRedirect(join(outDir, 'privacy'), '/privacidad/');
writeRedirect(join(outDir, 'es', 'privacy'), '/privacidad/');
writeRedirect(join(outDir, 'en', 'privacidad'), '/en/privacy/');

walkHtml(enDir, (filePath) => {
  const html = readFileSync(filePath, 'utf8');
  const next = html
    .replace(/<html([^>]*)\slang="[^"]*"/, '<html$1 lang="en"')
    .replace(/<html(?![^>]*\slang=)/, '<html lang="en"');
  writeFileSync(filePath, next);
});

const home = readFileSync(join(outDir, 'index.html'), 'utf8');
if (!home.includes('tu socio de IA en Bolivia') || !home.includes('AI Partner Bolivia')) {
  console.error('out/index.html is not the Spanish SEO homepage.');
  process.exit(1);
}

const precios = readFileSync(join(outDir, 'precios', 'index.html'), 'utf8');
if (
  !precios.includes('Básico') ||
  !precios.includes('Crecimiento') ||
  !precios.includes('Pro') ||
  !precios.includes('250') ||
  !precios.includes('900')
) {
  console.error('out/precios/index.html is missing the published subscription prices.');
  process.exit(1);
}

const englishHome = readFileSync(join(outDir, 'en', 'index.html'), 'utf8');
if (!/<html[^>]*lang="en"/.test(englishHome)) {
  console.error('out/en/index.html is missing lang="en".');
  process.exit(1);
}

const spanishAlias = readFileSync(join(outDir, 'es', 'index.html'), 'utf8');
if (!spanishAlias.includes('noindex') || !spanishAlias.includes('https://ai-partner.website/')) {
  console.error('out/es/index.html is not a noindex redirect to the Spanish homepage.');
  process.exit(1);
}

const privacyEs = readFileSync(join(outDir, 'privacidad', 'index.html'), 'utf8');
if (!privacyEs.includes('Política de privacidad')) {
  console.error('out/privacidad/index.html is missing the Spanish privacy policy.');
  process.exit(1);
}

const privacyEn = readFileSync(join(outDir, 'en', 'privacy', 'index.html'), 'utf8');
if (!privacyEn.includes('Privacy policy')) {
  console.error('out/en/privacy/index.html is missing the English privacy policy.');
  process.exit(1);
}

for (const relative of [
  '404.html',
  'CNAME',
  '.nojekyll',
  join('en', 'index.html'),
  join('es', 'index.html'),
  join('socio-de-ia-bolivia', 'index.html'),
  join('ai-partner-bolivia', 'index.html'),
  join('privacidad', 'index.html'),
  join('en', 'privacy', 'index.html'),
  'sitemap.xml',
  'robots.txt',
]) {
  if (!existsSync(join(outDir, relative))) {
    console.error(`Static export is missing out/${relative}.`);
    process.exit(1);
  }
}

console.log('Published the Spanish pages at the site root, redirected /es, and set English lang.');
