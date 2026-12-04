// pakai: node render.mjs <folder> <output.png> [?query]
import http from 'node:http'; import fs from 'node:fs'; import path from 'node:path';
import { chromium } from 'playwright';
const root = path.resolve('.'); const [dir, out] = process.argv.slice(2);
const types = { '.html': 'text/html', '.js': 'text/javascript', '.png': 'image/png' };
const srv = http.createServer((q, r) => {
  const f = path.join(root, decodeURIComponent(q.url.split('?')[0]));
  if (!f.startsWith(root) || !fs.existsSync(f)) { r.writeHead(404); return r.end(); }
  r.writeHead(200, { 'content-type': types[path.extname(f)] || 'application/octet-stream' }); fs.createReadStream(f).pipe(r);
}).listen(0);
const port = srv.address().port;
const b = await chromium.launch({ args: ['--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] });
const p = await b.newPage({ viewport: { width: process.env.PAGE ? 2000 : 1080, height: 1920 } });
p.on('console', m => console.log('[page]', m.text())); p.on('pageerror', e => console.log('[err]', e.message));
const page = process.env.PAGE || 'index.html';
await p.goto(`http://localhost:${port}/${dir}/${page}${process.argv[4] || ''}`);
await p.waitForFunction(() => window.__done, null, { timeout: 120000 });
await p.locator('#wrap').screenshot({ path: out });
await b.close(); srv.close(); console.log('ok', out);
