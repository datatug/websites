import { createServer } from 'node:http';
import { readFile, stat } from 'node:fs/promises';
import { resolve, sep } from 'node:path';
import { fileURLToPath } from 'node:url';

// Test-owned static server. Playwright starts it and tears it down; it never
// proxies production APIs or forwards a provider request.
const root = resolve(fileURLToPath(new URL('../dist/', import.meta.url)));
const port = Number(process.env.CHECKOUT_FIXTURE_PORT || 4473);
const types = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.css': 'text/css; charset=utf-8', '.svg': 'image/svg+xml', '.png': 'image/png', '.woff2': 'font/woff2' };
createServer(async (req, res) => {
  let pathname;
  try { pathname = new URL(req.url, `http://127.0.0.1:${port}`).pathname; } catch { res.writeHead(400).end(); return; }
  let path = resolve(root, `.${pathname}`);
  if (path !== root && !path.startsWith(root + sep)) { res.writeHead(403).end(); return; }
  try {
    if ((await stat(path)).isDirectory()) path = resolve(path, 'index.html');
    const extension = path.slice(path.lastIndexOf('.'));
    const body = await readFile(path);
    res.writeHead(200, { 'Content-Type': types[extension] || 'application/octet-stream', 'Cache-Control': 'no-store' }).end(body);
  } catch { res.writeHead(404).end(); }
}).listen(port, '127.0.0.1');
