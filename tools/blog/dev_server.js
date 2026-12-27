// Runs the site with the blog admin on http://localhost:3000, following the
// rewrites in vercel.json. Posts are saved in .blog-local/, not in Vercel Blob.
//   npm run dev:blog      setup code: local-setup-code-1234
import { createServer } from 'node:http';
import { readFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

process.env.BLOG_LOCAL_DIR ||= '.blog-local';
process.env.BLOG_SETUP_CODE ||= 'local-setup-code-1234';

const TYPES = { html: 'text/html; charset=utf-8', css: 'text/css', js: 'text/javascript', json: 'application/json', png: 'image/png', jpg: 'image/jpeg', webp: 'image/webp', svg: 'image/svg+xml', ico: 'image/x-icon', xml: 'application/xml', txt: 'text/plain' };

const { headers, rewrites, redirects } = JSON.parse(await readFile('vercel.json', 'utf8'));
const handlers = {
  '/api/blog/public': (await import('../../api/blog/public.js')).default,
  '/api/blog/admin': (await import('../../api/blog/admin.js')).default,
};

/** Supports the pattern forms used in vercel.json: :name, :name(regex) and (regex). */
function match(source, pathname) {
  const names = [];
  const regex = source.replace(/\./g, '\\.').replace(/\\\.\*/g, '.*')
    .replace(/:(\w+)(\([^)]*\))?/g, (_, name, pattern) => { names.push(name); return pattern || '([^/]+)'; });
  const found = new RegExp(`^${regex}$`).exec(pathname);
  return found && Object.fromEntries(names.map((name, i) => [name, found[i + 1]]));
}

async function staticFile(pathname) {
  const file = path.normalize(path.join('.', pathname));
  if (file.startsWith('..') || file.startsWith('api') || file.startsWith('.')) {
    if (pathname !== '/') return null;
  }
  for (const name of [file, path.join(file, 'index.html')]) {
    try {
      return { data: await readFile(name), type: TYPES[path.extname(name).slice(1)] || 'application/octet-stream' };
    } catch { /* try the next name */ }
  }
  return null;
}

export const server = createServer(async (req, res) => {
  const url = new URL(req.url, 'http://localhost');
  for (const rule of headers) {
    if (match(rule.source, url.pathname)) rule.headers.forEach((h) => res.setHeader(h.key, h.value));
  }
  const redirect = redirects.find((r) => match(r.source, url.pathname));
  if (redirect) return res.writeHead(307, { Location: redirect.destination }).end();

  const file = await staticFile(url.pathname);
  if (file) return res.writeHead(200, { 'Content-Type': file.type }).end(file.data);

  let target = url;
  for (const rule of rewrites) {
    const params = match(rule.source, url.pathname);
    if (!params) continue;
    target = new URL(rule.destination.replace(/=:(\w+)/g, (_, name) => `=${params[name]}`), url);
    break;
  }
  const handler = handlers[target.pathname];
  if (!handler) return res.writeHead(404).end('Not found');

  const chunks = [];
  for await (const chunk of req) chunks.push(chunk);
  req.query = Object.fromEntries(target.searchParams);
  try {
    req.body = JSON.parse(Buffer.concat(chunks).toString());
  } catch {
    req.body = undefined;
  }
  res.status = (code) => { res.statusCode = code; return res; };
  res.json = (data) => { res.setHeader('Content-Type', 'application/json'); res.end(JSON.stringify(data)); return res; };
  res.send = (data) => { res.end(data); return res; };
  await handler(req, res);
});

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  server.listen(3000, () => console.log('http://localhost:3000/blog-admin'));
}
