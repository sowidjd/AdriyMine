// Perender bersama (paralel). Dari akar repo:
//   node projects/_bersama/render.mjs projects/<nama> --lembar            1 gambar berisi cuplikan tiap adegan (cek cepat, hemat token)
//   node projects/_bersama/render.mjs projects/<nama> --lembar=3,12,40    cuplikan di detik tertentu
//   node projects/_bersama/render.mjs projects/<nama> --still=12.5        1 frame penuh
//   node projects/_bersama/render.mjs projects/<nama>                     video-tanpa-suara.mp4 + cues.json (paralel, --kerja=3)
//   opsi: --gaya=manga / --tokoh=lab (coba gaya/outfit lain tanpa mengubah file) · --cepat (480p untuk uji, x264 ultrafast) · --dari=10 --sampai=30 (potongan) · --fps=24
//         --preset=fast (x264, bawaan veryfast) · --batch=6 (frame per panggilan; JPEG di-encode paralel)
import { createRequire } from 'node:module';
import { execSync, spawn } from 'node:child_process';
import { writeFileSync, existsSync, readFileSync, mkdirSync, rmSync } from 'node:fs';
import { resolve, join } from 'node:path';
import { pathToFileURL } from 'node:url';
import { cpus } from 'node:os';
const req = createRequire(import.meta.url);
let pw; try { pw = req('playwright'); } catch { pw = req(execSync('npm root -g').toString().trim() + '/playwright'); }
const pos = process.argv.slice(2).filter(a => !a.startsWith('--')), args = Object.fromEntries(process.argv.slice(2).filter(a => a.startsWith('--')).map(a => { const [k, v] = a.slice(2).split('='); return [k, v ?? true]; }));
const dir = resolve(pos[0] || '.'), fps = +(args.fps || 24), cepat = !!args.cepat;
if (!existsSync(join(dir, 'index.html'))) { console.error('tidak ada index.html di ' + dir); process.exit(1); }
const browser = await pw.chromium.launch({ args: ['--allow-file-access-from-files'] });   // gambar PNG lokal tidak "mencemari" canvas
async function buka() {
  const ctxB = await browser.newContext({ viewport: { width: 1080, height: 1920 } }), page = await ctxB.newPage();
  page.on('pageerror', e => console.log('page error:', e.stack)); page.on('console', m => { if (m.type() === 'error' || /tidak ada|tidak dikenal/.test(m.text())) console.log('page:', m.text()); });
  await page.goto(pathToFileURL(join(dir, 'index.html')).href + '?render' + (args.gaya ? '&gaya=' + args.gaya : '') + (args.tokoh ? '&tokoh=' + args.tokoh : '')); await page.evaluate(() => window.ready);
  if (existsSync(join(dir, 'timeline.json'))) await page.evaluate(tl => setTL(tl), JSON.parse(readFileSync(join(dir, 'timeline.json'))));
  return page;
}
const page = await buka(), dur = await page.evaluate(() => TL.duration);
if (args.lembar) {
  const ts = args.lembar === true ? await page.evaluate(() => SC.map(s => +(s.a + Math.min(2.2, (s.b - s.a) * .6)).toFixed(2))) : String(args.lembar).split(',').map(Number);
  const url = await page.evaluate(ts => { window.HF_MODE = true; const cw = 270, ch = 480, col = Math.min(6, ts.length), rows = Math.ceil(ts.length / col);
    const sh = document.createElement('canvas'); sh.width = cw * col; sh.height = ch * rows; const q = sh.getContext('2d'); q.fillStyle = '#111'; q.fillRect(0, 0, sh.width, sh.height);
    ts.forEach((t, i) => { renderAt(t); const x = (i % col) * cw, y = Math.floor(i / col) * ch; q.drawImage(document.getElementById('c'), x, y, cw - 4, ch - 4);
      q.fillStyle = 'rgba(0,0,0,.7)'; q.fillRect(x, y, 96, 26); q.fillStyle = '#fff'; q.font = '18px sans-serif'; q.fillText(t.toFixed(1) + ' s', x + 6, y + 19); });
    window.HF_MODE = false; return sh.toDataURL('image/jpeg', .82); }, ts);
  const out = resolve(dir, args.out || 'lembar.jpg'); writeFileSync(out, Buffer.from(url.split(',')[1], 'base64')); console.log('lembar:', out, `(${ts.length} cuplikan)`, 'durasi', dur.toFixed(1));
} else if (args.still) {
  const u = await page.evaluate(t => renderAt(t), +args.still); const out = join(dir, `still_${args.still}.jpg`); writeFileSync(out, Buffer.from(u.split(',')[1], 'base64')); console.log(out);
} else {
  writeFileSync(join(dir, 'cues.json'), JSON.stringify(await page.evaluate(() => CUES)));
  const f0 = Math.round(+(args.dari || 0) * fps), f1 = Math.round(+(args.sampai || dur) * fps), n = f1 - f0;
  const K = Math.max(1, Math.min(+(args.kerja || Math.max(1, cpus().length - 1)), Math.ceil(n / 48)));
  const tmp = join(dir, '.render'); rmSync(tmp, { recursive: true, force: true }); mkdirSync(tmp);
  const pages = [page, ...await Promise.all(Array.from({ length: K - 1 }, buka))], t0 = Date.now(); let selesai = 0;
  const vf = [], enc = cepat ? ['-preset', 'ultrafast', '-crf', '26'] : ['-preset', args.preset || 'veryfast', '-crf', '19'];
  await Promise.all(pages.map(async (p, w) => {
    const a = f0 + Math.floor(n * w / K), b = f0 + Math.floor(n * (w + 1) / K), out = join(tmp, `bagian${w}.mp4`);
    const ff = spawn('ffmpeg', ['-y', '-loglevel', 'error', '-f', 'image2pipe', '-framerate', String(fps), '-c:v', 'mjpeg', '-i', '-', ...vf, '-c:v', 'libx264', ...enc, '-pix_fmt', 'yuv420p', out], { stdio: ['pipe', 'inherit', 'inherit'] });
    const B = +(args.batch || 6);   // beberapa frame per panggilan: JPEG di-encode di thread lain (toBlob) sambil frame berikutnya digambar
    for (let i = a; i < b; i += B) { const ts = Array.from({ length: Math.min(B, b - i) }, (_, j) => (i + j) / fps);
      const us = await p.evaluate(async ([ts, kecil]) => { const c = document.getElementById('c'), k = window._kecil || (window._kecil = Object.assign(document.createElement('canvas'), { width: 540, height: 960 }));
        const janji = ts.map(t => { window.HF_MODE = true; renderAt(t); window.HF_MODE = false; const src = kecil ? (k.getContext('2d').drawImage(c, 0, 0, 540, 960), k) : c; return new Promise(r => src.toBlob(r, 'image/jpeg', .9)); });
        const bl = await Promise.all(janji); return Promise.all(bl.map(x => new Promise(r => { const f = new FileReader(); f.onload = () => r(f.result); f.readAsDataURL(x); }))); }, [ts, cepat]);
      for (const u of us) { ff.stdin.write(Buffer.from(u.split(',')[1], 'base64')); if (++selesai % 480 === 0) console.log(`frame ${selesai}/${n}  (${((Date.now() - t0) / 1000).toFixed(0)} s)`); } }
    ff.stdin.end(); await new Promise(r => ff.on('close', r)); }));
  writeFileSync(join(tmp, 'daftar.txt'), pages.map((_, w) => `file 'bagian${w}.mp4'`).join('\n'));
  const out = resolve(dir, args.out || (cepat || args.dari || args.sampai ? 'uji.mp4' : 'video-tanpa-suara.mp4'));
  execSync(`ffmpeg -y -loglevel error -f concat -safe 0 -i "${join(tmp, 'daftar.txt')}" -c copy "${out}"`); rmSync(tmp, { recursive: true, force: true });
  console.log(`${out}: ${(n / fps).toFixed(1)} s video, ${K} pekerja, ${((Date.now() - t0) / 1000).toFixed(0)} s`);
}
await browser.close();
