// ─────────────────────────────────────────────────────────────
//  server.mjs — a tiny dev server so `npm run dev` just works.
//
//  What it does (this is also a nice thing to show students):
//   1. Serves index.html and the files in /src and /vendor
//   2. Turns every .jsx file into plain JavaScript on the fly (Babel)
//   3. Reloads the browser tab whenever you save a file
//
//  React itself lives in /vendor/react.js, so there is NO npm install.
//  Needs Node 18 or newer.
// ─────────────────────────────────────────────────────────────
import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import { exec } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import { createRequire } from 'node:module';

const require = createRequire(import.meta.url);
const Babel = require('./vendor/babel.cjs');

const ROOT = path.dirname(fileURLToPath(import.meta.url));
const START_PORT = Number(process.env.PORT) || 5173;
const SERVED_FOLDERS = ['src', 'vendor', 'public'];
const OPEN_BROWSER = process.argv.includes('--open');

const MIME = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.jsx': 'text/javascript; charset=utf-8', // after Babel it IS JavaScript
  '.mjs': 'text/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.webp': 'image/webp',
  '.ico': 'image/x-icon',
  '.woff2': 'font/woff2',
};

// ── JSX → JS ────────────────────────────────────────────────
const jsxCache = new Map(); // file -> { mtime, code }

function compileJsx(file) {
  const mtime = fs.statSync(file).mtimeMs;
  const hit = jsxCache.get(file);
  if (hit && hit.mtime === mtime) return hit.code;

  const source = fs.readFileSync(file, 'utf8');
  const { code } = Babel.transform(source, {
    filename: file,
    sourceType: 'module',
    presets: [['react', { runtime: 'automatic' }]],
  });
  jsxCache.set(file, { mtime, code });
  return code;
}

// If a student makes a typo, show it big and clear in the browser.
function errorModule(file, error) {
  const message = `${path.relative(ROOT, file)}\n\n${error.message}`;
  console.error(`\n\x1b[31m✖ Error in ${path.relative(ROOT, file)}\x1b[0m\n${error.message}\n`);
  return `
    const box = document.createElement('div');
    box.style.cssText = 'position:fixed;inset:0;z-index:99999;overflow:auto;padding:32px;background:#1b0b0f;color:#ffd7dc;font:14px/1.6 ui-monospace,Menlo,Consolas,monospace';
    box.innerHTML = '<h2 style="margin:0 0 12px;color:#ff7b8b">Oops — there is an error in your code</h2><pre style="white-space:pre-wrap"></pre><p style="opacity:.7">Fix it and save — the page reloads by itself.</p>';
    box.querySelector('pre').textContent = ${JSON.stringify(message)};
    document.body.appendChild(box);
    throw new Error(${JSON.stringify(error.message.split('\n')[0])});
  `;
}

// ── Live reload (Server-Sent Events) ────────────────────────
const clients = new Set();
const RELOAD_SNIPPET = `
<script>
  // injected by server.mjs — reloads the page when a file changes
  new EventSource('/__reload').onmessage = () => location.reload();
</script>`;

let reloadTimer;
function scheduleReload() {
  clearTimeout(reloadTimer);
  reloadTimer = setTimeout(() => {
    for (const res of clients) res.write('data: reload\n\n');
  }, 60);
}

function watch() {
  const targets = [path.join(ROOT, 'src'), path.join(ROOT, 'public'), path.join(ROOT, 'index.html')];
  for (const target of targets) {
    if (!fs.existsSync(target)) continue;
    try {
      fs.watch(target, { recursive: true }, scheduleReload);
    } catch {
      fs.watch(target, scheduleReload); // older systems: no recursive watching
    }
  }
}

// ── The server ──────────────────────────────────────────────
function send(res, status, body, type = 'text/plain; charset=utf-8') {
  res.writeHead(status, { 'Content-Type': type, 'Cache-Control': 'no-store' });
  res.end(body);
}

const server = http.createServer((req, res) => {
  let pathname;
  try {
    pathname = decodeURIComponent(new URL(req.url, 'http://localhost').pathname);
  } catch {
    return send(res, 400, 'Bad request');
  }

  if (pathname === '/__reload') {
    res.writeHead(200, {
      'Content-Type': 'text/event-stream',
      'Cache-Control': 'no-store',
      Connection: 'keep-alive',
    });
    res.write('retry: 500\n\n');
    clients.add(res);
    req.on('close', () => clients.delete(res));
    return;
  }

  if (pathname === '/') pathname = '/index.html';

  const file = path.join(ROOT, pathname);
  const relative = path.relative(ROOT, file);
  const topFolder = relative.split(path.sep)[0];
  const allowed =
    !relative.startsWith('..') && (relative === 'index.html' || SERVED_FOLDERS.includes(topFolder));

  if (!allowed || !fs.existsSync(file) || !fs.statSync(file).isFile()) {
    return send(res, 404, `Not found: ${pathname}`);
  }

  const ext = path.extname(file).toLowerCase();

  try {
    if (ext === '.jsx') {
      return send(res, 200, compileJsx(file), MIME['.jsx']);
    }
    if (relative === 'index.html') {
      const html = fs.readFileSync(file, 'utf8').replace('</body>', `${RELOAD_SNIPPET}\n</body>`);
      return send(res, 200, html, MIME['.html']);
    }
    res.writeHead(200, {
      'Content-Type': MIME[ext] || 'application/octet-stream',
      'Cache-Control': 'no-store',
    });
    fs.createReadStream(file).pipe(res);
  } catch (error) {
    send(res, 200, errorModule(file, error), MIME['.js']);
  }
});

// ── Start (try the next port if 5173 is busy) ───────────────
function listen(port) {
  server.once('error', (error) => {
    if (error.code === 'EADDRINUSE') {
      console.log(`Port ${port} is busy, trying ${port + 1}…`);
      listen(port + 1);
    } else {
      throw error;
    }
  });
  server.listen(port, () => {
    const url = `http://localhost:${port}/`;
    console.log(`\n  \x1b[36m⚛  React Page Anatomy\x1b[0m is running\n`);
    console.log(`  ➜  Local:  \x1b[1m${url}\x1b[0m`);
    console.log(`  ➜  Edit any file in /src and save — the browser reloads itself.`);
    console.log(`  ➜  Press Ctrl + C to stop.\n`);
    watch();
    if (OPEN_BROWSER) {
      const cmd =
        process.platform === 'win32' ? `start "" "${url}"` : process.platform === 'darwin' ? `open "${url}"` : `xdg-open "${url}"`;
      exec(cmd, () => {}); // ignore failures (e.g. no browser available)
    }
  });
}

listen(START_PORT);
