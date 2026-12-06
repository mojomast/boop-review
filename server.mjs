/**
 * THE BOOP REVIEW — static server (adapted from ussysite6's hardened server).
 * Zero runtime dependencies. Exports createAppServer() for node --test.
 *   GET /api/health  -> publication metadata
 *   GET/HEAD /*      -> allowlisted static files only
 */
import { createServer } from 'node:http';
import { existsSync, readFileSync } from 'node:fs';
import { readFile } from 'node:fs/promises';
import { extname, join, normalize, sep } from 'node:path';
import { fileURLToPath } from 'node:url';
import { PUBLICATION, SPREAD_INDEX } from './js/content.js';

const rootDir = fileURLToPath(new URL('.', import.meta.url));
const rootDirSafe = rootDir.endsWith(sep) ? rootDir : rootDir + sep;
const envPath = join(rootDir, '.env');
if (existsSync(envPath)) {
  for (const line of readFileSync(envPath, 'utf8').split(/\r?\n/)) {
    const t = line.trim();
    if (!t || t.startsWith('#') || !t.includes('=')) continue;
    const i = t.indexOf('=');
    const k = t.slice(0, i).trim();
    if (k && process.env[k] === undefined) process.env[k] = t.slice(i + 1).trim().replace(/^['"]|['"]$/g, '');
  }
}
const defaultPort = Number(process.env.PORT || 4173);
const defaultHost = process.env.HOST || '127.0.0.1';

const commonSecurityHeaders = {
  'X-Frame-Options': 'DENY',
  'X-Content-Type-Options': 'nosniff',
  'Referrer-Policy': 'strict-origin-when-cross-origin'
};
const htmlSecurityHeaders = {
  ...commonSecurityHeaders,
  'Content-Security-Policy':
    "default-src 'self'; script-src 'self'; style-src 'self' 'unsafe-inline' https://fonts.googleapis.com; font-src 'self' https://fonts.gstatic.com; connect-src 'self'; img-src 'self' data: blob:; frame-ancestors 'none'"
};
const CONTENT_TYPES = {
  '.css': 'text/css; charset=utf-8', '.html': 'text/html; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8', '.mjs': 'text/javascript; charset=utf-8',
  '.json': 'application/json; charset=utf-8', '.png': 'image/png', '.svg': 'image/svg+xml',
  '.webp': 'image/webp', '.ico': 'image/x-icon', '.woff2': 'font/woff2', '.txt': 'text/plain; charset=utf-8'
};
const DENIED_STATIC_FILES = new Set(['server.mjs', 'package.json', 'package-lock.json']);
const DENIED_STATIC_DIRS = new Set(['test', 'scripts', 'node_modules', 'deploy', 'docs', 'shots']);

export function isStaticPathAllowed(segs) {
  if (!Array.isArray(segs) || !segs.length) return false;
  for (const s of segs) if (!s || s.startsWith('.')) return false;
  const top = segs[0].toLowerCase();
  if (DENIED_STATIC_DIRS.has(top)) return false;
  if (segs.length === 1 && DENIED_STATIC_FILES.has(top)) return false;
  return extname(segs[segs.length - 1]).toLowerCase() in CONTENT_TYPES;
}

export function createAppServer() {
  return createServer(async (req, res) => {
    const method = req.method || 'GET';
    const { pathname } = new URL(req.url || '/', 'http://localhost');
    if (pathname === '/api/health') {
      const body = JSON.stringify({ ok: true, publication: PUBLICATION.title, issue: PUBLICATION.issue, folios: SPREAD_INDEX.length });
      res.writeHead(200, { ...commonSecurityHeaders, 'Content-Type': CONTENT_TYPES['.json'], 'Cache-Control': 'no-store' });
      res.end(body);
      return;
    }
    if (method !== 'GET' && method !== 'HEAD') {
      res.writeHead(405, commonSecurityHeaders);
      res.end('Method not allowed');
      return;
    }
    let decoded;
    try { decoded = decodeURIComponent(pathname === '/' ? '/index.html' : pathname); }
    catch { res.writeHead(400, commonSecurityHeaders); res.end('Bad Request'); return; }
    const abs = normalize(join(rootDir, '.' + decoded));
    if (decoded.includes('\0') || !abs.startsWith(rootDirSafe)) { res.writeHead(404, commonSecurityHeaders); res.end('Not Found'); return; }
    const segs = abs.slice(rootDirSafe.length).split(sep).filter(Boolean);
    if (!isStaticPathAllowed(segs)) { res.writeHead(404, commonSecurityHeaders); res.end('Not Found'); return; }
    try {
      const buf = await readFile(abs);
      const ext = extname(abs).toLowerCase();
      res.writeHead(200, {
        ...(ext === '.html' ? htmlSecurityHeaders : commonSecurityHeaders),
        'Cache-Control': 'no-cache', 'Content-Type': CONTENT_TYPES[ext], 'Content-Length': buf.length
      });
      res.end(method === 'HEAD' ? undefined : buf);
    } catch { res.writeHead(404, commonSecurityHeaders); res.end('Not Found'); }
  });
}

const isMain = process.argv[1] && fileURLToPath(import.meta.url) === normalize(process.argv[1]);
if (isMain) {
  createAppServer().listen(defaultPort, defaultHost, () =>
    console.log(`[boop-review] listening on http://${defaultHost}:${defaultPort}`));
}
