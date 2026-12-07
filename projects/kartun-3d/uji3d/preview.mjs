// Render preview 3D: node preview.mjs <plan.json> <folder-frame>  (plan = array spesifikasi frame untuk window.frame)
import http from 'node:http'; import fs from 'node:fs'; import path from 'node:path'; import { chromium } from 'playwright';
const root = path.resolve(path.dirname(new URL(import.meta.url).pathname), '..'), types = { '.html': 'text/html', '.js': 'text/javascript' };
const srv = http.createServer((q, r) => { const f = path.join(root, decodeURIComponent(q.url.split('?')[0])); if (!fs.existsSync(f)) { r.writeHead(404); return r.end(); } r.writeHead(200, { 'content-type': types[path.extname(f)] || 'application/octet-stream' }); fs.createReadStream(f).pipe(r); }).listen(0);
const [planF, out] = process.argv.slice(2), plan = JSON.parse(fs.readFileSync(planF)); fs.mkdirSync(out, { recursive: true });
const b = await chromium.launch({ args: ['--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] });
const p = await b.newPage({ viewport: { width: 1080, height: 1920 } }); p.on('pageerror', (e) => console.log('[err]', e.message));
await p.goto(`http://localhost:${srv.address().port}/uji3d/uji.html`); await p.waitForFunction(() => window.__ready, null, { timeout: 120000 });
const t0 = Date.now();
for (let i = 0; i < plan.length; i++) { const f = path.join(out, `f${String(i).padStart(4, '0')}.jpg`); if (fs.existsSync(f)) continue; const url = await p.evaluate((s) => window.frame(s), plan[i]); fs.writeFileSync(f, Buffer.from(url.split(',')[1], 'base64')); if (i % 30 === 0) console.log(i, '/', plan.length, ((Date.now() - t0) / 1000).toFixed(0) + 's'); }
await b.close(); srv.close();
