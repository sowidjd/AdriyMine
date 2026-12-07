import http from 'node:http'; import fs from 'node:fs'; import path from 'node:path'; import { chromium } from 'playwright';
const root = path.resolve(path.dirname(new URL(import.meta.url).pathname), '..'); const types = { '.html': 'text/html', '.js': 'text/javascript', '.glb': 'model/gltf-binary' };
const srv = http.createServer((q, r) => { const f = path.join(root, decodeURIComponent(q.url.split('?')[0])); if (!fs.existsSync(f)) { r.writeHead(404); return r.end(); } r.writeHead(200, { 'content-type': types[path.extname(f)] || 'application/octet-stream' }); fs.createReadStream(f).pipe(r); }).listen(0);
const b = await chromium.launch({ args: ['--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] });
const p = await b.newPage({ viewport: { width: 1080, height: 1920 } }); p.on('pageerror', (e) => console.log('[err]', e.message)); p.on('console', (m) => console.log('[page]', m.text()));
await p.goto(`http://localhost:${srv.address().port}/uji3d/uji.html${process.env.Q || ""}`); await p.waitForFunction(() => window.__ready, null, { timeout: 120000 });
for (const s of process.argv.slice(2)) { const url = await p.evaluate(([s]) => window.renderFrame(s, 1.0), [s]); fs.writeFileSync(`${process.env.OUT || 'hasil-'}${s}.jpg`, Buffer.from(url.split(',')[1], 'base64')); console.log('ok', s); }
await b.close(); srv.close();
