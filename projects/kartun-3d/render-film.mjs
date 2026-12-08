// Render film per shot menjadi klip mp4 (tanpa suara): node render-film.mjs <ep> [id-shot,...]
// Membaca cerita/<ep>/timeline.json. Hasil: cerita/<ep>/hasil/klip/<urutan>-<id>.mp4 (dilewati kalau sudah ada).
import http from 'node:http'; import fs from 'node:fs'; import path from 'node:path'; import { spawn } from 'node:child_process';
import { chromium } from 'playwright';
const root = path.resolve('.'); const [ep, only] = process.argv.slice(2);
const FOTO = process.env.FOTO ? parseFloat(process.env.FOTO) : null;
const PERIKSA = !!process.env.PERIKSA;   // periksa tabrakan kamera/kepala tiap 0,2 dtk tanpa merender video   // uji: simpan satu gambar per shot pada detik ini
const TL = JSON.parse(fs.readFileSync(`cerita/${ep}/timeline.json`, 'utf8'));
const SRC = fs.readFileSync(`cerita/${ep}/shots.js`, 'utf8'), MODE3D = /mode:\s*'3d'/.test(SRC), MODE2D = MODE3D || /mode:\s*'2d'/.test(SRC);   // 2D ilustrasi (film2d.html) / 3D penuh (film3d.html): satu halaman
const outDir = `cerita/${ep}/hasil/klip`; fs.mkdirSync(outDir, { recursive: true });
const types = { '.html': 'text/html', '.js': 'text/javascript', '.json': 'application/json', '.woff2': 'font/woff2' };
const srv = http.createServer((q, r) => {
  const f = path.join(root, decodeURIComponent(q.url.split('?')[0]));
  if (!f.startsWith(root) || !fs.existsSync(f)) { r.writeHead(404); return r.end(); }
  r.writeHead(200, { 'content-type': types[path.extname(f)] || 'application/octet-stream' }); fs.createReadStream(f).pipe(r);
}).listen(0);
const port = srv.address().port;
const b = await chromium.launch({ args: ['--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] });
const want = only ? only.split(',') : null;
const grup = MODE2D ? ['semua|semua'] : [...new Set(TL.shots.map((s) => `${s.waktu}|${s.tempat || 'gang'}`))];   // satu halaman per suasana + tempat
for (const gk of grup) {
  const [waktu, tempat] = gk.split('|');
  const idxs = TL.shots.map((s, i) => i).filter((i) => (MODE2D || TL.shots[i].waktu === waktu && (TL.shots[i].tempat || 'gang') === tempat) && (!want || want.includes(TL.shots[i].id)));
  const todo = FOTO !== null || PERIKSA ? idxs : idxs.filter((i) => !fs.existsSync(`${outDir}/${String(i).padStart(2, '0')}-${TL.shots[i].id}.mp4`));
  if (!todo.length) continue;
  const p = await b.newPage({ viewport: { width: 1080, height: 1920 } });
  p.on('pageerror', (e) => console.log('[err]', e.message, (e.stack || '').split('\n').slice(0, 4).join(' | '))); p.on('console', (m) => m.type() === 'error' && console.log('[page]', m.text()));
  await p.goto(`http://localhost:${port}/film/${MODE3D ? 'film3d' : MODE2D ? 'film2d' : 'film'}.html?ep=${ep}&waktu=${waktu}&tempat=${tempat}`);
  await p.waitForFunction(() => window.__ready, null, { timeout: 600000 });
  await p.evaluate((tl) => window.setTimeline(tl), TL);
  for (const i of todo) {
    if (PERIKSA) { if (TL.shots[i].sisipan || SRC.includes(`id: '${TL.shots[i].id}', sisipan`)) continue; await p.evaluate(() => { window.__periksa = true; }); const masalah = {};
      for (let t = 0; t < TL.shots[i].dur; t += 0.2) { const r = await p.evaluate(([i, t]) => window.renderFrame(i, t), [i, t]); if (Array.isArray(r)) for (const m of r) (masalah[m.replace(/\d+\.\d+ m\b/, '')] ||= []).push(t.toFixed(1)); }
      for (const [m, ts] of Object.entries(masalah)) console.log(`MASALAH ${TL.shots[i].id}: ${m} @ ${ts[0]}–${ts.at(-1)} (${ts.length}x)`); continue; }
    if (FOTO !== null) { const t0 = Date.now(); const url = await p.evaluate(([i, t]) => window.renderFrame(i, t), [i, Math.min(FOTO, TL.shots[i].dur - 0.05)]); fs.writeFileSync(`${outDir}/../foto-${TL.shots[i].id}.jpg`, Buffer.from(url.split(',')[1], 'base64')); console.log('foto', TL.shots[i].id, Date.now() - t0, 'ms'); continue; }
    const s = TL.shots[i], n = Math.round(s.dur * TL.fps), file = `${outDir}/${String(i).padStart(2, '0')}-${s.id}.mp4`;
    const ff = spawn('ffmpeg', ['-v', 'error', '-y', '-f', 'image2pipe', '-framerate', String(TL.fps), '-c:v', 'mjpeg', '-i', '-', '-c:v', 'libx264', '-preset', 'medium', '-crf', '18', '-pix_fmt', 'yuv420p', '-frames:v', String(n), file + '.tmp.mp4']);
    const t0 = Date.now();
    for (let f = 0; f < n; f++) {
      const url = await p.evaluate(([i, t]) => window.renderFrame(i, t), [i, f / TL.fps]);
      if (!ff.stdin.write(Buffer.from(url.split(',')[1], 'base64'))) await new Promise((r) => ff.stdin.once('drain', r));
    }
    ff.stdin.end(); await new Promise((r) => ff.on('close', r)); fs.renameSync(file + '.tmp.mp4', file);
    console.log(`shot ${s.id} (${waktu}, ${tempat}) ${n} frame, ${((Date.now() - t0) / 1000 / n).toFixed(2)} dtk/frame`);
  }
  await p.close();
}
await b.close(); srv.close(); console.log('SELESAI');
