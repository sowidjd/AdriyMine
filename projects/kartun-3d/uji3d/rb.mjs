// node uji3d/rb.mjs <model> <keluar_dir> <jobs.json|info>
import http from 'node:http'; import fs from 'node:fs'; import path from 'node:path'; import { chromium } from 'playwright';
const root = path.resolve(path.dirname(new URL(import.meta.url).pathname), '..'); const types = { '.html': 'text/html', '.js': 'text/javascript', '.mjs': 'text/javascript', '.glb': 'model/gltf-binary' };
const srv = http.createServer((q, r) => { const f = path.join(root, decodeURIComponent(q.url.split('?')[0])); if (!fs.existsSync(f)) { r.writeHead(404); return r.end(); } r.writeHead(200, { 'content-type': types[path.extname(f)] || 'application/octet-stream' }); fs.createReadStream(f).pipe(r); }).listen(0);
const b = await chromium.launch({ args: ['--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] });
const p = await b.newPage({ viewport: { width: 1080, height: 1920 } }); p.on('pageerror', (e) => console.log('[err]', e.message));
const [m, out, jf] = process.argv.slice(2);
await p.goto(`http://localhost:${srv.address().port}/uji3d/rb.html?m=${m}`); await p.waitForFunction(() => window.__ready, null, { timeout: 180000 });
if (jf === 'info') { console.log(JSON.stringify(await p.evaluate(() => ({ ...window.info(), kepala: window.posisi('Bip01_Head'), leher: window.posisi('Bip01_Neck') })))); }
else { const jobs = JSON.parse(fs.readFileSync(jf, 'utf8')); for (const [nama, opsi] of Object.entries(jobs)) { const url = await p.evaluate((o) => window.foto(o), opsi); fs.writeFileSync(`${out}/${m}-${nama}.jpg`, Buffer.from(url.split(',')[1], 'base64')); console.log('ok', nama); } }
await b.close(); srv.close();
