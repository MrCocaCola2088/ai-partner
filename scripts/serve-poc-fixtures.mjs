import {createReadStream, existsSync, statSync} from 'node:fs';
import {createServer} from 'node:http';
import {extname, join, normalize, relative, resolve} from 'node:path';
import {fileURLToPath} from 'node:url';

const root = resolve(fileURLToPath(new URL('../tests/pocs', import.meta.url)));
const port = Number(process.env.POC_FIXTURE_PORT ?? 4173);

const mimeTypes = {
  '.css': 'text/css; charset=utf-8',
  '.html': 'text/html; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.svg': 'image/svg+xml',
};

function safePath(urlPath) {
  const decoded = decodeURIComponent(urlPath.split('?')[0] ?? '/');
  const resolved = resolve(root, `.${normalize(decoded)}`);
  const relativePath = relative(root, resolved);
  if (relativePath.startsWith('..') || relativePath.includes('..')) {
    return null;
  }
  return resolved;
}

const server = createServer((request, response) => {
  const target = safePath(request.url ?? '/');
  if (!target) {
    response.writeHead(403).end('Forbidden');
    return;
  }

  let filePath = target;
  if (existsSync(filePath) && statSync(filePath).isDirectory()) {
    filePath = join(filePath, 'index.html');
  }

  if (!existsSync(filePath) || !statSync(filePath).isFile()) {
    response.writeHead(404, {'content-type': 'text/plain; charset=utf-8'}).end('Not found');
    return;
  }

  response.writeHead(200, {
    'content-type': mimeTypes[extname(filePath)] ?? 'application/octet-stream',
    'cache-control': 'no-store',
  });
  createReadStream(filePath).pipe(response);
});

server.listen(port, '127.0.0.1', () => {
  console.log(`PoC fixtures available at http://127.0.0.1:${port}`);
});
