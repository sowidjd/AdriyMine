// node uji3d/jalankan.mjs <modul.js relatif root> [arg]  — buka halaman kosong (importmap three), jalankan modul, cetak window.__hasil; simpan window.__file {nama: dataURL|teks}
import http from 'node:http'; import fs from 'node:fs'; import path from 'node:path'; import { chromium } from 'playwright';
const root = path.resolve(path.dirname(new URL(import.meta.url).pathname), '..');
const types = { '.html': 'text/html', '.js': 'text/javascript', '.mjs': 'text/javascript', '.json': 'application/json', '.glb': 'model/gltf-binary', '.gltf': 'model/gltf+json' };
const [mod, arg = '', out = '.'] = process.argv.slice(2);
const srv = http.createServer((q, r) => { const u = decodeURIComponent(q.url.split('?')[0]);
  if (u === '/_jalan.html') { r.writeHead(200, { 'content-type': 'text/html' }); return r.end(`<!DOCTYPE html><html><head><meta charset="utf-8"><style>body{margin:0}</style><script type="importmap">{"imports":{"three":"/node_modules/three/build/three.module.js","three/addons/":"/node_modules/three/examples/jsm/"}}</script></head><body><script type="module">window.ARG=${JSON.stringify(arg)};import('/${mod}').catch(e=>{window.__hasil='ERR '+e.message+e.stack;window.__ready=true});</script></body></html>`); }
  const f = path.join(root, u); if (!fs.existsSync(f) || fs.statSync(f).isDirectory()) { r.writeHead(404); return r.end(); } r.writeHead(200, { 'content-type': types[path.extname(f)] || 'application/octet-stream' }); fs.createReadStream(f).pipe(r); }).listen(0);
const b = await chromium.launch({ args: ['--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] });
const p = await b.newPage({ viewport: { width: 1080, height: 1920 } }); p.on('pageerror', (e) => console.log('[err]', e.message)); p.on('console', (m) => console.log('[log]', m.text()));
await p.goto(`http://localhost:${srv.address().port}/_jalan.html`); await p.waitForFunction(() => window.__ready, null, { timeout: 1200000 });
const h = await p.evaluate(() => window.__hasil); if (h !== undefined) console.log(typeof h === 'string' ? h : JSON.stringify(h));
const files = await p.evaluate(() => window.__file || {});
for (const [n, d] of Object.entries(files)) { fs.mkdirSync(path.dirname(path.join(out, n)), { recursive: true }); fs.writeFileSync(path.join(out, n), d.startsWith('data:') ? Buffer.from(d.split(',')[1], 'base64') : d); console.log('tulis', n); }
await b.close(); srv.close();
